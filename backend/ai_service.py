from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Dict, List, Optional

app = FastAPI(
    title="HomeSphere AI Backend",
    description="AI-powered property summaries and chat assistant for real estate inquiries.",
    version="1.0.0",
)


class LifestyleScore(BaseModel):
    nightlife: int
    schools: int
    parks: int
    transport: int
    restaurants: int


class Property(BaseModel):
    id: str
    title: str
    location: str
    price: int
    bedrooms: int
    bathrooms: int
    area: int
    type: str
    score: int
    lifestyle: LifestyleScore
    images: List[str]
    summary: Optional[str] = None


class PropertySummaryRequest(BaseModel):
    property: Property


class ChatRequest(BaseModel):
    message: str
    property_id: Optional[str] = None


class ChatResponse(BaseModel):
    answer: str
    topic: str


properties_db: List[Property] = [
    Property(
        id="p1",
        title="Luxury family home in Marina District",
        location="San Francisco, CA",
        price=1895000,
        bedrooms=4,
        bathrooms=3,
        area=2900,
        type="Single-family home",
        score=94,
        lifestyle=LifestyleScore(nightlife=78, schools=95, parks=88, transport=82, restaurants=90),
        images=[
            "https://images.unsplash.com/photo-1572120360610-d971b9beade5?auto=format&fit=crop&w=1200&q=80",
        ],
    ),
    Property(
        id="p2",
        title="Modern penthouse with city skyline views",
        location="Austin, TX",
        price=1420000,
        bedrooms=3,
        bathrooms=2,
        area=1890,
        type="Penthouse",
        score=89,
        lifestyle=LifestyleScore(nightlife=92, schools=84, parks=76, transport=90, restaurants=93),
        images=[
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        ],
    ),
    Property(
        id="p3",
        title="Charming suburban retreat with park access",
        location="Charlotte, NC",
        price=875000,
        bedrooms=5,
        bathrooms=4,
        area=3200,
        type="Single-family home",
        score=88,
        lifestyle=LifestyleScore(nightlife=65, schools=91, parks=95, transport=78, restaurants=80),
        images=[
            "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
        ],
    ),
]


def select_investment_adjective(score: int) -> str:
    if score >= 90:
        return "a standout long-term investment"
    if score >= 80:
        return "an excellent balanced investment"
    return "a smart, value-oriented choice"


def generate_property_summary(property: Property) -> str:
    phrases: List[str] = []

    if property.bedrooms >= 4 and property.lifestyle.schools >= 85:
        phrases.append("Perfect for a growing family, with spacious bedrooms and top-rated schools within easy reach.")
    elif property.bedrooms >= 3:
        phrases.append("Ideal for modern buyers seeking stylish comfort and room to grow.")

    if property.lifestyle.schools >= 90:
        phrases.append("Walking distance to excellent schools makes this location highly desirable for families.")
    elif property.lifestyle.schools >= 75:
        phrases.append("Strong nearby education options add real appeal for parent buyers.")

    if property.lifestyle.parks >= 85:
        phrases.append("Parks and outdoor spaces are right outside the door for weekend playdates and quiet strolls.")
    elif property.lifestyle.parks >= 70:
        phrases.append("Green spaces close by support an active and balanced lifestyle.")

    if property.lifestyle.transport >= 85:
        phrases.append("Easy transit access ensures a seamless commute and strong connectivity to the city.")
    elif property.lifestyle.transport >= 70:
        phrases.append("Convenient transport options keep the pulse of the neighborhood well connected.")

    investment = select_investment_adjective(property.score)
    phrases.append(f"This property represents {investment}, especially in a market like {property.location}.")

    summary = " ".join(phrases[:4])
    if not summary:
        summary = (
            f"A compelling home in {property.location} with strong lifestyle amenities and thoughtful living spaces. "
            "It offers a solid blend of comfort, neighborhood convenience, and investment appeal."
        )

    return summary


def find_property(property_id: str) -> Property:
    for item in properties_db:
        if item.id == property_id:
            return item
    raise HTTPException(status_code=404, detail="Property not found")


def classify_chat_topic(message: str) -> str:
    text = message.lower()
    if any(keyword in text for keyword in ["loan", "mortgage", "rate", "interest", "finance"]):
        return "loan"
    if any(keyword in text for keyword in ["buy", "purchase", "process", "steps", "closing", "offer", "contract"]):
        return "buying_process"
    if any(keyword in text for keyword in ["visit", "tour", "showing", "schedule", "open house"]):
        return "schedule_visit"
    if any(keyword in text for keyword in ["summary", "overview", "tell me about", "property", "details"]):
        return "property_info"
    return "general"


def build_chat_answer(message: str, property: Optional[Property] = None) -> ChatResponse:
    topic = classify_chat_topic(message)
    if topic == "loan":
        answer = (
            "Mortgage basics typically begin with a down payment and a credit-driven interest rate. "
            "Most buyers choose between fixed-rate and adjustable-rate loans, and you should compare lenders to find the best monthly payment. "
            "I can also help estimate affordability based on your budget and the home you love."
        )
    elif topic == "buying_process":
        answer = (
            "The home buying process usually starts with pre-approval, followed by a property search and making an offer. "
            "After the offer is accepted, inspections, appraisal, and final loan approval move you toward closing day. "
            "A local agent can guide you through each step and make sure your purchase is stress-free."
        )
    elif topic == "schedule_visit":
        answer = (
            "To schedule a visit, choose a time that works for you and contact the listing agent or our team. "
            "We can arrange a walkthrough, confirm open house dates, and provide a private tour if you prefer. "
            "Let me know which property interests you and I can recommend the next available viewing windows."
        )
    elif topic == "property_info" and property is not None:
        summary = generate_property_summary(property)
        answer = (
            f"Here is a tailored summary for {property.title}: {summary} "
            f"The home has {property.bedrooms} bedrooms, {property.bathrooms} bathrooms, and {property.area} sq ft of living space in {property.location}."
        )
    elif topic == "property_info":
        answer = (
            "Send me the property ID or describe the listing you are interested in, and I'll provide a custom summary and details."
        )
    else:
        answer = (
            "I can answer questions about individual properties, the buying process, loan options, and scheduling viewings. "
            "Ask me anything about a property or tell me what stage of buying you are in so I can help."
        )

    if property and topic not in {"property_info", "general"}:
        answer = (
            f"For {property.title}, {answer[0].lower() + answer[1:]}"
        )

    return ChatResponse(answer=answer, topic=topic)


@app.get("/ai/properties", response_model=List[Property])
def get_ai_properties():
    return properties_db


@app.get("/ai/properties/{property_id}", response_model=Property)
def get_ai_property(property_id: str):
    property_item = find_property(property_id)
    property_item.summary = generate_property_summary(property_item)
    return property_item


@app.post("/ai/property-summary")
def ai_property_summary(request: PropertySummaryRequest) -> Dict[str, str]:
    summary_text = generate_property_summary(request.property)
    return {"summary": summary_text}


@app.post("/ai/chat", response_model=ChatResponse)
def ai_chat(request: ChatRequest):
    property_item = None
    if request.property_id:
        property_item = find_property(request.property_id)
    return build_chat_answer(request.message, property_item)


@app.get("/ai/health")
def health_check():
    return {"status": "ai-backend online"}

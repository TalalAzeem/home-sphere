import SectionHeading from '../components/ui/SectionHeading';
import ChatWidget from '../components/chat/ChatWidget';

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-8">
      <SectionHeading
        title="AI Chat Assistant"
        subtitle="Get instant answers on properties, financing, and visits"
      />
      <div className="mt-8 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft shadow-cyan-500/10">
        <p className="max-w-3xl text-sm leading-7 text-slate-400">
          Use the chatbot to ask property questions, learn about the buying process, compare loan options, or schedule a viewing. The assistant is available anytime from the floating chat button, too.
        </p>
      </div>
      <div className="mt-10">
        <ChatWidget floating={false} />
      </div>
    </div>
  );
}

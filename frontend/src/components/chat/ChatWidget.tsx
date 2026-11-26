import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import aiApi from '../../utils/aiApi';

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
};

type ChatWidgetProps = {
  propertyId?: string;
  floating?: boolean;
};

const defaultMessages: ChatMessage[] = [
  {
    role: 'assistant',
    text: 'Hi there! Ask me about properties, the home buying process, loan options, or scheduling a visit.',
  },
];

export default function ChatWidget({ propertyId, floating = true }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(!floating);
  const [messages, setMessages] = useState<ChatMessage[]>(defaultMessages);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = { role: 'user', text: trimmed };
    setMessages((current) => [...current, userMessage]);
    setInput('');
    setIsSending(true);
    setError('');

    try {
      const response = await aiApi.post('/ai/chat', {
        message: trimmed,
        property_id: propertyId,
      });
      const assistantText = response.data?.answer || 'I could not generate a response. Please try again.';
      setMessages((current) => [...current, { role: 'assistant', text: assistantText }] as ChatMessage[]);
    } catch (caught) {
      setError('Unable to reach the AI assistant. Please make sure the AI backend is running.');
    } finally {
      setIsSending(false);
    }
  }

  const panel = (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      className="w-[360px] max-w-full rounded-[2rem] border border-white/10 bg-slate-950/95 p-4 shadow-soft shadow-cyan-500/20 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">AI Assistant</p>
          <p className="text-sm text-slate-400">Ask about properties, loans, or visits.</p>
        </div>
        {floating ? (
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="rounded-full bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
          >
            Close
          </button>
        ) : null}
      </div>

      <div className="max-h-[310px] space-y-3 overflow-y-auto rounded-3xl border border-white/10 bg-slate-950/90 p-4 text-sm text-slate-200">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={
              message.role === 'assistant'
                ? 'rounded-3xl bg-slate-900/90 px-4 py-3 text-slate-200'
                : 'ml-auto rounded-3xl bg-cyan-500/10 px-4 py-3 text-slate-100'
            }
          >
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{message.role === 'assistant' ? 'Assistant' : 'You'}</p>
            <p className="mt-1 whitespace-pre-line text-sm leading-6">{message.text}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div>
          <label htmlFor="chat-input" className="sr-only">
            Chat message
          </label>
          <input
            id="chat-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type your question..."
            className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
          />
        </div>
        {error ? <p className="text-xs text-rose-400">{error}</p> : null}
        <button
          type="submit"
          disabled={isSending}
          className="w-full rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-soft shadow-cyan-500/20 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? 'Sending...' : 'Send message'}
        </button>
      </form>
    </motion.div>
  );

  if (!floating) {
    return <div className="mx-auto max-w-4xl px-6 pb-24 pt-12 sm:px-8">{panel}</div>;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>{isOpen && panel}</AnimatePresence>
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="mt-3 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-soft shadow-cyan-500/20 transition hover:bg-cyan-300"
      >
        {isOpen ? 'Hide Chat' : 'Chat with AI'}
      </button>
    </div>
  );
}

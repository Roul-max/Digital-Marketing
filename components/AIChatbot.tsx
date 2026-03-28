'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Loader2 } from 'lucide-react';

type Message = {
  role: 'user' | 'model';
  text: string;
};

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi! I'm the US Digital Marketing AI assistant. How can I help you grow your business today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (message: string) => {
    if (!message.trim() || isLoading) return;
    setMessages(prev => [...prev, { role: 'user', text: message }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'model', text: data.reply || "I'm sorry, I couldn't process that request." }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try emailing us directly!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    await sendMessage(userMsg);
  };

  const predefinedPrompts = [
    "Which plan is best for me?",
    "How much ROI can I expect?"
  ];

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open AI assistant"
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-brand-blue via-brand-green to-brand-red text-white flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.55)] group ${isOpen ? 'hidden' : 'flex'}`}
      >
        <span className="absolute -inset-2 rounded-full border border-white/20 animate-pulse" />
        <span className="absolute -left-2 -top-2 w-3 h-3 rounded-full bg-brand-green shadow-[0_0_12px_rgba(0,200,83,0.8)]" />
        <Bot size={26} />
        <span className="absolute -top-11 right-0 glass px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.2em] text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
          AI Assistant
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] sm:w-[420px] h-[560px] bg-[#0b0b0b] rounded-[28px] flex flex-col overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-[#0f0f0f] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-green text-white flex items-center justify-center shadow-[0_10px_24px_rgba(0,71,255,0.35)]">
                  <Bot size={18} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-white/50">US DIGITAL MARKETING</div>
                  <div className="text-base font-semibold text-white">AI Growth Assistant</div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close AI assistant" className="text-white/60 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#0b0b0b] no-scrollbar">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-brand-blue text-white rounded-tr-sm shadow-[0_8px_20px_rgba(0,71,255,0.35)]' 
                      : 'bg-white/8 text-white/90 rounded-tl-sm border border-white/10'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/8 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-2 border border-white/10">
                    <Loader2 size={16} className="animate-spin text-brand-blue" />
                    <span className="text-xs text-white/60">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Predefined Prompts */}
            {messages.length === 1 && (
              <div className="px-5 pb-4 flex gap-2 overflow-x-auto bg-[#0b0b0b] no-scrollbar">
                {predefinedPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessage(prompt)}
                    className="whitespace-nowrap px-3 py-2 rounded-full bg-white/10 text-xs text-white/80 hover:bg-white/20 transition-colors border border-white/10"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-[#0f0f0f]">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl px-3 py-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about ROI, leads, or pricing..."
                  className="flex-1 bg-transparent text-sm text-white focus:outline-none"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-10 h-10 rounded-xl bg-brand-blue flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed shrink-0 shadow-[0_8px_20px_rgba(0,71,255,0.35)]"
                >
                  <Send size={16} className="ml-1" />
                </button>
              </div>
              <div className="mt-2 text-[11px] text-white/40">
                We respond within minutes. Prefer email? Use the contact form.
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

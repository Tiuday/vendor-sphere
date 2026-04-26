import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, Minimize2 } from 'lucide-react';
import { useChatStore } from '../../store/useChatStore';
import { useAuthStore } from '../../store/useAuthStore';
import { slideInFromRight } from '../../animations/variants';
import type { Message, Vendor } from '../../types';

const MOCK_INITIAL = [
  { id: 'm0', conversationId: 'c1', senderId: 'vendor', content: 'Hi! How can I help you today?', isRead: true, createdAt: new Date(Date.now() - 60000).toISOString() },
];

const FALLBACK_REPLIES = [
  'Thanks for reaching out! Let me check that for you.',
  'Sure, I can help with that!',
  'Great question! Our products are available for immediate dispatch.',
  'We offer free shipping on orders above ₹999.',
];

async function getVendorReply(userMessage: string, vendor: Vendor, history: Message[]): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  if (!apiKey) {
    return FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
  }

  const messages = [
    {
      role: 'system',
      content: `You are a helpful vendor assistant for ${vendor.name}, a verified ${vendor.category} vendor on VendorSphere. Keep replies brief (1–2 sentences), friendly, and professional. Help with product queries, pricing, availability, shipping, and orders. City: ${vendor.city || 'India'}.`,
    },
    ...history.slice(-6).map((m) => ({
      role: m.senderId === 'vendor' ? 'assistant' : 'user',
      content: m.content,
    })),
    { role: 'user', content: userMessage },
  ];

  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'VendorSphere',
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-8b-instruct:free',
        messages,
        max_tokens: 120,
        temperature: 0.7,
      }),
    });
    const data = await res.json();
    return data.choices?.[0]?.message?.content?.trim() || FALLBACK_REPLIES[0];
  } catch {
    return FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
  }
}

export default function ChatWidget() {
  const { isOpen, vendor, messages, isTyping, closeChat, addMessage, setMessages, setTyping } = useChatStore();
  const { user } = useAuthStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages(MOCK_INITIAL as Message[]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = async () => {
    if (!input.trim() || !user || !vendor) return;

    const userMsg: Message = {
      id: `m${Date.now()}`,
      conversationId: 'c1',
      senderId: user.id,
      content: input.trim(),
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    addMessage(userMsg);
    const captured = input.trim();
    setInput('');
    setTyping(true);

    const reply = await getVendorReply(captured, vendor, [...messages, userMsg]);

    setTyping(false);
    addMessage({
      id: `m${Date.now() + 1}`,
      conversationId: 'c1',
      senderId: 'vendor',
      content: reply,
      isRead: true,
      createdAt: new Date().toISOString(),
    });
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop (mobile) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeChat}
            className="fixed inset-0 bg-black/20 z-40 sm:hidden"
          />

          <motion.div
            variants={slideInFromRight}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 z-50 w-full sm:w-96 h-[85vh] sm:h-[560px] flex flex-col bg-white sm:rounded-3xl shadow-orange-lg border border-[rgba(255,107,0,0.15)] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#FF6B00] px-5 py-4 flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg">
                  {vendor && (({ Electronics: '⚡', 'Food & Drinks': '🍕', Fashion: '👗', Beauty: '💄', 'Home & Living': '🏡' } as Record<string, string>)[vendor.category] || '🏪')}
                </div>
                {vendor?.isOnline && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-400 border-2 border-[#FF6B00] animate-online" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-syne font-700 text-white text-sm truncate">{vendor?.name}</p>
                <p className="text-white/70 text-xs font-outfit">
                  {vendor?.isOnline ? 'Online now' : `Responds ${vendor?.responseTime}`}
                </p>
              </div>
              <div className="flex gap-1">
                <button onClick={closeChat} className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                  <Minimize2 size={15} />
                </button>
                <button onClick={closeChat} className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2" style={{ background: '#FFF9F5' }}>
              {messages.map((msg) => {
                const isOwn = msg.senderId === (user?.id || 'demo');
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: isOwn ? 20 : -20, y: 8 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                    className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm font-outfit ${
                      isOwn
                        ? 'bg-[#FF6B00] text-white rounded-br-md'
                        : 'bg-white text-[#1A0A00] shadow-sm rounded-bl-md border border-[rgba(255,107,0,0.08)]'
                    }`}>
                      {msg.content}
                      <p className={`text-[10px] mt-1 ${isOwn ? 'text-white/60' : 'text-[#6B5C52]'}`}>
                        {new Date(msg.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-[rgba(255,107,0,0.08)] flex gap-1 items-center">
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#6B5C52]" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#6B5C52]" />
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-[#6B5C52]" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            {user ? (
              <div className="p-4 border-t border-[rgba(255,107,0,0.1)] bg-white flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-[rgba(255,107,0,0.15)] text-sm font-outfit text-[#1A0A00] placeholder-[#6B5C52]/50 focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.1)] transition"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={sendMessage}
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center hover:bg-[#FF8C38] transition-colors disabled:opacity-40"
                >
                  <Send size={16} />
                </motion.button>
              </div>
            ) : (
              <div className="p-4 border-t border-[rgba(255,107,0,0.1)] bg-white text-center">
                <p className="text-sm font-outfit text-[#6B5C52] mb-2">Sign in to send messages</p>
                <button
                  onClick={() => { closeChat(); useAuthStore.getState().openLogin(); }}
                  className="text-sm font-outfit text-[#FF6B00] font-medium hover:underline"
                >
                  Log in
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}

      {/* FAB when closed */}
      {!isOpen && vendor && (
        <motion.button
          key="fab"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => useChatStore.getState().openChat(vendor)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#FF6B00] text-white shadow-orange-lg flex items-center justify-center"
        >
          <MessageCircle size={22} />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
            1
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

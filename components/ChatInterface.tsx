'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User as UserIcon, Bot } from 'lucide-react';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    score?: number;
}

interface ChatInterfaceProps {
    philosopherName: string;
    philosopherId: string;
    initialMessages?: Message[];
    onSendMessage: (message: string) => Promise<void>;
    isLoading?: boolean;
    score: number;
}

export default function ChatInterface({
    philosopherName,
    philosopherId,
    initialMessages = [],
    onSendMessage,
    isLoading = false,
    score
}: ChatInterfaceProps) {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [initialMessages, isLoading]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const message = input;
        setInput('');
        await onSendMessage(message);
    };

    return (
        <div className="flex flex-col h-[80vh] bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            {/* Header with Amphora Progress */}
            <div className="bg-mediterranean-blue/10 p-4 flex items-center justify-between border-b border-gray-200">
                <h2 className="text-xl font-serif font-bold text-mediterranean-blue flex items-center gap-2">
                    <span>Agora: {philosopherName}</span>
                </h2>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-terracotta">{score} pts</span>
                    <AmphoraProgress score={score} />
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {initialMessages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-mediterranean-blue text-white' : 'bg-terracotta text-white'
                                }`}>
                                {msg.role === 'user' ? <UserIcon size={16} /> : <Bot size={16} />}
                            </div>

                            <div className={`p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed ${msg.role === 'user'
                                    ? 'bg-mediterranean-blue text-white rounded-tr-none'
                                    : 'bg-white border border-gray-100 rounded-tl-none font-serif'
                                }`}>
                                {msg.content}
                            </div>
                        </div>
                    </motion.div>
                ))}

                {isLoading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                        <div className="flex gap-3 max-w-[80%]">
                            <div className="w-8 h-8 rounded-full bg-terracotta text-white flex items-center justify-center flex-shrink-0">
                                <Bot size={16} />
                            </div>
                            <div className="p-4 bg-white border border-gray-100 rounded-2xl rounded-tl-none flex space-x-1 items-center h-12">
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-100">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Challenge the philosopher..."
                        className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-mediterranean-blue/20 focus:border-mediterranean-blue transition-all"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || isLoading}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-mediterranean-blue text-white rounded-lg hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </form>
        </div>
    );
}

function AmphoraProgress({ score }: { score: number }) {
    // Visual representation of amphoras based on score
    // Each amphora represents 10 points
    const amphoraCount = Math.floor(score / 10);
    const maxVisualAmphoras = 5;
    // We can show up to 5 icons, and maybe a number if more.

    return (
        <div className="flex gap-1 h-6">
            {Array.from({ length: Math.min(amphoraCount, maxVisualAmphoras) }).map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-terracotta w-4"
                >
                    {/* Simple SVG Amphora Icon */}
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                        <path d="M7 2h10v2h-2v2h2a2 2 0 012 2v3a4 4 0 01-4 4v4h2v2H7v-2h2v-4a4 4 0 01-4-4V8a2 2 0 012-2h2V4H7V2z" />
                    </svg>
                </motion.div>
            ))}
            <div className="w-24 bg-gray-200 rounded-full h-2 self-center ml-2 overflow-hidden relative">
                <motion.div
                    className="h-full bg-mediterranean-blue"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((score % 50) * 2, 100)}%` }}
                />
            </div>
        </div>
    );
}

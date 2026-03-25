import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function AIChecker() {
    const { t, i18n } = useTranslation();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const bottomRef = useRef(null);

    // Update welcome message whenever language changes
    useEffect(() => {
        setMessages([{ role: 'ai', text: t('aiChecker.welcome') }]);
    }, [i18n.language]);

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input.trim();
        const newMessages = [...messages, { role: 'user', text: userMsg }];
        setMessages(newMessages);
        setInput("");
        setIsTyping(true);

        try {
            const response = await fetch("http://localhost:5000/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMsg })
            });
            const data = await response.json();
            setMessages([...newMessages, { role: 'ai', text: data.reply }]);
        } catch (e) {
            setMessages([...newMessages, { role: 'ai', text: t('aiChecker.errorMsg') }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8 h-[calc(100vh-120px)] flex flex-col">
            <div className="mb-6 text-center">
                <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{t('aiChecker.title')}</h1>
                <p className="text-slate-500 flex items-center justify-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" /> {t('aiChecker.poweredBy')}
                </p>
            </div>

            <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                {/* Chat History */}
                <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 bg-slate-50/50">
                    {messages.map((msg, idx) => (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={idx}
                            className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto justify-end' : 'mr-auto justify-start'}`}
                        >
                            {msg.role === 'ai' && (
                                <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-1 shadow-sm border border-blue-200">
                                    <Bot className="h-5 w-5 text-blue-600" />
                                </div>
                            )}
                            <div className={`p-4 rounded-2xl text-base ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none shadow-md' : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'}`}>
                                <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }} />
                            </div>
                            {msg.role === 'user' && (
                                <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center shrink-0 mt-1 shadow-sm border border-slate-300">
                                    <User className="h-5 w-5 text-slate-500" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                    {isTyping && (
                        <div className="flex gap-4 max-w-[85%] mr-auto justify-start">
                            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0 shadow-sm border border-blue-200">
                                <Bot className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-slate-500 rounded-tl-none shadow-sm flex items-center gap-1">
                                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></span>
                                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 bg-white border-t border-slate-100">
                    <div className="flex items-center gap-3 max-w-4xl mx-auto relative">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder={t('aiChecker.placeholder')}
                            className="w-full bg-slate-50 border border-slate-200 rounded-full pl-6 pr-16 py-4 outline-none text-slate-700 focus:ring-2 focus:ring-blue-500 transition-all shadow-inner"
                            disabled={isTyping}
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isTyping}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white h-10 w-10 rounded-full flex items-center justify-center transition-all shadow-md"
                        >
                            <Send className="h-4 w-4 ml-0.5" />
                        </button>
                    </div>
                    <p className="text-center text-xs text-slate-400 mt-3">{t('aiChecker.disclaimer')}</p>
                </div>
            </div>
        </div>
    );
}

export default AIChecker;

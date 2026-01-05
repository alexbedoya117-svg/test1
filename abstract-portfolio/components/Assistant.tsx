import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';

export const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '嘿！需要导游带你参观这个色彩斑斓的世界吗？' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    // Create a placeholder for the model response
    setMessages(prev => [...prev, { role: 'model', text: '' }]);

    try {
      const stream = sendMessageToGemini(userMsg);
      let fullResponse = '';

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newHistory = [...prev];
          const lastMsg = newHistory[newHistory.length - 1];
          if (lastMsg.role === 'model') {
            lastMsg.text = fullResponse;
          }
          return newHistory;
        });
      }
    } catch (error) {
       setMessages(prev => [...prev, { role: 'model', text: '哎呀！潜水艇撞到礁石了。', isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 bg-white rounded-3xl border-4 border-black shadow-hard-lg overflow-hidden flex flex-col animate-fade-in-up">
          <div className="p-4 bg-[#FFD600] border-b-4 border-black flex justify-between items-center">
            <h3 className="font-black text-black flex items-center gap-2 text-xl">
              <span className="text-2xl">🤖</span>
              AI 小助手
            </h3>
            <button onClick={() => setIsOpen(false)} className="text-black font-bold text-xl hover:scale-110 transition-transform">✕</button>
          </div>

          <div className="h-80 overflow-y-auto p-4 space-y-4 bg-[#E0F7FA]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] px-4 py-3 text-sm font-bold border-2 border-black shadow-hard ${
                    msg.role === 'user' 
                      ? 'bg-[#FF4081] text-white rounded-[20px_20px_0_20px]' 
                      : 'bg-white text-black rounded-[20px_20px_20px_0]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1].text === '' && (
              <div className="flex justify-start">
                 <div className="bg-white px-4 py-3 rounded-[20px_20px_20px_0] border-2 border-black shadow-hard">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-black rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-black rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
                      <span className="w-2 h-2 bg-black rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                    </div>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-4 border-t-4 border-black bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="问我点什么..."
                className="flex-1 bg-slate-100 border-2 border-black rounded-lg px-3 py-2 text-sm text-black font-medium focus:bg-[#FFF9C4] outline-none transition-colors"
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="bg-[#00E5FF] hover:bg-[#00B8D4] border-2 border-black text-black p-2 rounded-lg disabled:opacity-50 transition-colors shadow-hard active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <span className="font-bold">发送</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-[#FFD600] border-4 border-black flex items-center justify-center shadow-hard-lg hover:scale-110 transition-transform duration-300 group z-50 hover:bg-[#FFEA00]"
      >
        {isOpen ? (
          <span className="text-3xl font-black text-black">✕</span>
        ) : (
          <span className="text-3xl animate-wiggle">🎸</span>
        )}
      </button>
    </div>
  );
};
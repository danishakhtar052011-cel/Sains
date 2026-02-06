
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { getScienceExplanation } from '../services/geminiService';

const AILab: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      role: 'user',
      text: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const explanation = await getScienceExplanation(input);

    const modelMessage: ChatMessage = {
      role: 'model',
      text: explanation,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, modelMessage]);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col h-[80vh]">
      <div className="mb-6 flex items-center space-x-4">
        <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
          <i className="fas fa-robot text-2xl"></i>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lab AI SainsKita</h1>
          <p className="text-gray-500 text-sm">Tanyakan apa saja tentang fenomena alam!</p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto mb-6 space-y-4 p-6 bg-gray-50 rounded-3xl border border-gray-100"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm">
              <i className="fas fa-comments text-3xl text-gray-300"></i>
            </div>
            <div className="max-w-sm">
              <h3 className="text-lg font-bold text-gray-800">Mulai Percakapan</h3>
              <p className="text-gray-500">Coba tanya: "Mengapa pelangi berbentuk busur?" atau "Bagaimana cara kerja lubang hitam?"</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {["Fotosintesis", "Teori Big Bang", "Siklus Air", "Atom"].map(tag => (
                <button 
                  key={tag}
                  onClick={() => setInput(tag)}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium border border-gray-200 hover:border-emerald-500 hover:text-emerald-600 transition-all shadow-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none' 
                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
            }`}>
              <div className="text-sm font-medium mb-1 opacity-70">
                {msg.role === 'user' ? 'Anda' : 'Asisten Sains'}
              </div>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              <div className="text-[10px] mt-2 text-right opacity-50">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex space-x-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      <div className="relative group">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ketik pertanyaan sainsmu di sini..."
          className="w-full pl-6 pr-24 py-5 bg-white border-2 border-gray-100 rounded-2xl focus:border-emerald-500 focus:outline-none transition-all shadow-lg text-lg"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className={`absolute right-3 top-3 px-6 py-2.5 rounded-xl font-bold flex items-center space-x-2 transition-all ${
            input.trim() ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-gray-200 text-gray-400'
          }`}
        >
          <span>Kirim</span>
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
};

export default AILab;

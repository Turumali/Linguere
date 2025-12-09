import React, { useState } from 'react';
import { Send, Image, Mic, Lock } from 'lucide-react';
import { ChatMessage } from '../types';

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', senderId: 'support', text: 'Bonjour, vous êtes en sécurité ici. Comment pouvons-nous vous aider ?', timestamp: '10:00', isMe: false },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'me',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
    };
    setMessages([...messages, newMsg]);
    setInput('');

    // Mock auto-reply
    setTimeout(() => {
        const reply: ChatMessage = {
            id: (Date.now() + 1).toString(),
            senderId: 'support',
            text: 'Nous avons bien reçu votre message. Un travailleur social analyse votre situation.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMe: false,
        };
        setMessages(prev => [...prev, reply]);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Disclaimer */}
      <div className="bg-yellow-50 p-2 text-center border-b border-yellow-100">
        <p className="text-xs text-yellow-800 flex items-center justify-center">
            <Lock size={12} className="mr-1" />
            Chat crypté de bout en bout. Anonymat garanti.
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
            <div 
                className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm shadow-sm ${
                    msg.isMe 
                    ? 'bg-indigo-600 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                }`}
            >
              <p>{msg.text}</p>
              <span className={`text-[10px] mt-1 block opacity-70 ${msg.isMe ? 'text-indigo-100' : 'text-gray-400'}`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-gray-200 flex items-center space-x-2">
        <button className="text-gray-400 hover:text-indigo-600 p-2">
            <Image size={24} />
        </button>
        <button className="text-gray-400 hover:text-indigo-600 p-2">
            <Mic size={24} />
        </button>
        <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Écrivez votre message..." 
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button 
            onClick={handleSend}
            className="bg-indigo-600 text-white p-2.5 rounded-full shadow-lg hover:bg-indigo-700 transition"
        >
            <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Paperclip, Image as ImageIcon, Smile, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import ChatBubble from '../components/ChatBubble';
import { chats, messages } from '../data/dummyData';
import { Input } from '@/components/ui/input';

export default function ChatRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState(messages.filter((m) => m.chatId === Number(id)));
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chat = chats.find((c) => c.id === Number(id));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: chatMessages.length + 1,
        chatId: Number(id),
        from: 'Me',
        message: message,
        type: 'text' as const,
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
      };
      setChatMessages([...chatMessages, newMessage]);
      setMessage('');
    }
  };

  if (!chat) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-lg">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate('/chat')} className="p-2 hover:bg-white/20 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover" />
          <div className="flex-1">
            <h2 className="font-semibold">{chat.name}</h2>
            <p className="text-xs opacity-90">{chat.country}</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full pt-20 pb-24 px-4 overflow-y-auto">
        {chatMessages.map((msg) => (
          <ChatBubble key={msg.id} message={msg.message} timestamp={msg.timestamp} isMe={msg.isMe} />
        ))}
        <div ref={messagesEndRef} />
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <Paperclip className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <ImageIcon className="w-5 h-5 text-gray-500" />
            </button>
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t('chat.typeMessage')}
              className="flex-1"
            />
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <Smile className="w-5 h-5 text-gray-500" />
            </button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleSend}
              className="p-2 bg-gradient-to-r from-orange-400 to-yellow-400 hover:from-orange-500 hover:to-yellow-500 rounded-lg transition-colors"
            >
              <Send className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

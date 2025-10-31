import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Header from '../components/Header';
import { chats } from '../data/dummyData';
import { useNavigate } from 'react-router-dom';

export default function Chat() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header title={t('chat.title')} showSearch />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        {chats.map((chat, index) => (
          <motion.div
            key={chat.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(`/chat/${chat.id}`)}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 mb-3 flex items-center gap-3 hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="relative">
              <img
                src={chat.avatar}
                alt={chat.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                  {chat.name}
                </h3>
                <span className="text-xs text-gray-500 dark:text-gray-400">{chat.timestamp}</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                  {chat.lastMessage}
                </p>
                {chat.unread > 0 && (
                  <span className="ml-2 min-w-[20px] h-5 px-2 bg-gradient-to-r from-orange-400 to-yellow-400 text-white text-xs rounded-full flex items-center justify-center">
                    {chat.unread}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{chat.country}</p>
            </div>
          </motion.div>
        ))}

        {chats.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <MessageCircle className="w-16 h-16 mb-4" />
            <p>{t('chat.noChats')}</p>
          </div>
        )}
      </main>
    </div>
  );
}

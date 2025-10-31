import { motion } from 'framer-motion';

interface ChatBubbleProps {
  message: string;
  timestamp: string;
  isMe: boolean;
}

export default function ChatBubble({ message, timestamp, isMe }: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isMe ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-3`}
    >
      <div className={`max-w-[75%] ${isMe ? 'order-2' : 'order-1'}`}>
        <div
          className={`rounded-2xl px-4 py-2 ${
            isMe
              ? 'bg-gradient-to-r from-orange-400 to-yellow-400 text-white rounded-br-none'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none'
          }`}
        >
          <p className="text-sm">{message}</p>
        </div>
        <p className={`text-xs text-gray-500 mt-1 px-2 ${isMe ? 'text-right' : 'text-left'}`}>
          {timestamp}
        </p>
      </div>
    </motion.div>
  );
}

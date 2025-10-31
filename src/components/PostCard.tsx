import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface PostCardProps {
  author: string;
  avatar: string;
  country: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export default function PostCard({
  author,
  avatar,
  country,
  content,
  image,
  likes,
  comments,
  timestamp,
}: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden mb-4"
    >
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <img src={avatar} alt={author} className="w-12 h-12 rounded-full object-cover" />
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white">{author}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {country} • {timestamp}
            </p>
          </div>
        </div>

        <p className="text-gray-800 dark:text-gray-200 mb-3">{content}</p>

        {image && (
          <img src={image} alt="Post" className="w-full rounded-xl object-cover mb-3" />
        )}

        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={handleLike}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-500'}`}
            />
            <span className={`text-sm ${isLiked ? 'text-red-500' : 'text-gray-600 dark:text-gray-400'}`}>
              {likeCount}
            </span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <MessageCircle className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">{comments}</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Share2 className="w-5 h-5 text-gray-500" />
          </button>

          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Bookmark className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

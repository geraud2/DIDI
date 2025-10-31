import { useState } from 'react';
import { Plus, Image, Video } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import { posts } from '../data/dummyData';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export default function Home() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [newPost, setNewPost] = useState('');

  const handlePost = () => {
    setNewPost('');
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header showSearch />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 mb-6 flex items-center gap-3 hover:shadow-lg transition-shadow"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full flex items-center justify-center">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-500 dark:text-gray-400">{t('home.whatsOnMind')}</span>
            </motion.button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{t('home.createPost')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea
                placeholder={t('home.whatsOnMind')}
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                className="min-h-[120px] resize-none"
              />

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Image className="w-4 h-4 mr-2" />
                  Image
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Video className="w-4 h-4 mr-2" />
                  Vidéo
                </Button>
              </div>

              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                  {t('home.cancel')}
                </Button>
                <Button
                  onClick={handlePost}
                  className="bg-gradient-to-r from-orange-400 to-yellow-400 hover:from-orange-500 hover:to-yellow-500"
                >
                  {t('home.post')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <AnimatePresence>
          {posts.map((post) => (
            <PostCard key={post.id} {...post} />
          ))}
        </AnimatePresence>
      </main>
    </div>
  );
}

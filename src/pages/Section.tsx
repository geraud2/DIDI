import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import { posts } from '../data/dummyData';

export default function Section() {
  const { t } = useTranslation();
  const { category } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header title={t(`sections.${category}`)} showSearch />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white rounded-2xl p-6 mb-6 shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-2">{t(`sections.${category}`)}</h2>
          <p className="text-sm opacity-90">
            Découvrez et partagez du contenu sur {t(`sections.${category}`).toLowerCase()}
          </p>
        </motion.div>

        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </main>
    </div>
  );
}

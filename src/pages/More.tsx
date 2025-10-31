import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Heart,
  Music,
  ChefHat,
  Shirt,
  BookOpen,
  Plane,
  Quote,
  HandHeart,
  Baby,
  Church,
  Cpu,
  Newspaper,
  Trophy,
  Settings,
} from 'lucide-react';
import Header from '../components/Header';

const sections = [
  { key: 'health', icon: Heart, path: '/section/health', color: 'from-red-400 to-pink-400' },
  { key: 'music', icon: Music, path: '/section/music', color: 'from-purple-400 to-pink-400' },
  {
    key: 'cooking',
    icon: ChefHat,
    path: '/section/cooking',
    color: 'from-orange-400 to-red-400',
  },
  { key: 'fashion', icon: Shirt, path: '/section/fashion', color: 'from-pink-400 to-purple-400' },
  {
    key: 'history',
    icon: BookOpen,
    path: '/section/history',
    color: 'from-yellow-400 to-orange-400',
  },
  { key: 'tourism', icon: Plane, path: '/section/tourism', color: 'from-blue-400 to-cyan-400' },
  { key: 'quotes', icon: Quote, path: '/section/quotes', color: 'from-teal-400 to-green-400' },
  {
    key: 'help',
    icon: HandHeart,
    path: '/section/help',
    color: 'from-green-400 to-emerald-400',
  },
  { key: 'children', icon: Baby, path: '/section/children', color: 'from-yellow-400 to-pink-400' },
  {
    key: 'religion',
    icon: Church,
    path: '/section/religion',
    color: 'from-indigo-400 to-purple-400',
  },
  { key: 'tech', icon: Cpu, path: '/section/tech', color: 'from-blue-400 to-indigo-400' },
  { key: 'news', icon: Newspaper, path: '/section/news', color: 'from-red-400 to-orange-400' },
  { key: 'sports', icon: Trophy, path: '/section/sports', color: 'from-green-400 to-teal-400' },
  { key: 'settings', icon: Settings, path: '/settings', color: 'from-gray-400 to-gray-500' },
];

export default function More() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header title={t('nav.more')} />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        <div className="grid grid-cols-3 gap-4">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.button
                key={section.key}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(section.path)}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 flex flex-col items-center gap-2 hover:shadow-lg transition-shadow"
              >
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center shadow-md`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
                  {t(`sections.${section.key}`)}
                </span>
              </motion.button>
            );
          })}
        </div>
      </main>
    </div>
  );
}

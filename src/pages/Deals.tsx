import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Tag, Star } from 'lucide-react';
import Header from '../components/Header';
import { deals } from '../data/dummyData';
import { Badge } from '@/components/ui/badge';

export default function Deals() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header title={t('deals.title')} showSearch />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        <div className="grid grid-cols-1 gap-4">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="relative">
                <img src={deal.image} alt={deal.title} className="w-full h-48 object-cover" />
                <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {deal.discount}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {deal.category}
                  </Badge>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{deal.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{deal.description}</p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-orange-500">{deal.price}</div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">{deal.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}

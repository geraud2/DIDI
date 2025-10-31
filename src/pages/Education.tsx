import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Plus, BookOpen, Video, FileText } from 'lucide-react';
import Header from '../components/Header';
import { education } from '../data/dummyData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Education() {
  const { t } = useTranslation();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Vidéo':
        return <Video className="w-4 h-4" />;
      case 'PDF':
        return <FileText className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header title={t('education.title')} showSearch />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        <Button className="w-full mb-6 bg-gradient-to-r from-orange-400 to-yellow-400 hover:from-orange-500 hover:to-yellow-500">
          <Plus className="w-5 h-5 mr-2" />
          {t('education.addResource')}
        </Button>

        {education.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden mb-4 hover:shadow-lg transition-shadow cursor-pointer"
          >
            <img src={item.image} alt={item.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="flex items-center gap-1">
                  {getTypeIcon(item.type)}
                  {item.type}
                </Badge>
                <Badge variant="outline">{item.category}</Badge>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>
                  {t('education.author')}: {item.author}
                </span>
                <Button size="sm" variant="ghost" className="text-orange-500 hover:text-orange-600">
                  {t('common.save')}
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </main>
    </div>
  );
}

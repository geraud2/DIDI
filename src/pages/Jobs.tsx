import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Plus, Phone, Briefcase } from 'lucide-react';
import Header from '../components/Header';
import { jobs } from '../data/dummyData';
import { Button } from '@/components/ui/button';

export default function Jobs() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header title={t('jobs.title')} />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        <Button className="w-full mb-6 bg-gradient-to-r from-orange-400 to-yellow-400 hover:from-orange-500 hover:to-yellow-500">
          <Plus className="w-5 h-5 mr-2" />
          {t('jobs.addActivity')}
        </Button>

        {jobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 mb-4"
          >
            <div className="flex items-start gap-4">
              <img
                src={job.avatar}
                alt={job.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{job.name}</h3>
                <div className="flex items-center gap-2 text-orange-500 mb-2">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-sm font-medium">{job.profession}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{job.country}</p>
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-2">{job.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {t('jobs.experience')}: {job.experience}
                  </span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-orange-400 text-orange-500 hover:bg-orange-50"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {t('jobs.contact')}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </main>
    </div>
  );
}

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Globe, Moon, Sun, HelpCircle, Mail, Info, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Settings() {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const languages = [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'English' },
    { code: 'fon', name: 'Fon' },
    { code: 'yo', name: 'Yorùbá' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header title={t('settings.title')} />

      <main className="max-w-md mx-auto pt-20 pb-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden mb-4"
        >
          <div className="p-4 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-orange-500" />
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {t('settings.language')}
                  </div>
                  <div className="text-sm text-gray-500">
                    {languages.find((l) => l.code === i18n.language)?.name}
                  </div>
                </div>
              </div>
              <Select value={i18n.language} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-4 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-orange-500" />
                ) : (
                  <Sun className="w-5 h-5 text-orange-500" />
                )}
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {t('settings.theme')}
                  </div>
                  <div className="text-sm text-gray-500">
                    {theme === 'dark' ? t('settings.dark') : t('settings.light')}
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="border-orange-400 text-orange-500 hover:bg-orange-50"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden"
        >
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-orange-500" />
              <span className="font-semibold text-gray-900 dark:text-white">
                {t('settings.help')}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-orange-500" />
              <span className="font-semibold text-gray-900 dark:text-white">
                {t('settings.contact')}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <div className="flex items-center gap-3">
              <Info className="w-5 h-5 text-orange-500" />
              <span className="font-semibold text-gray-900 dark:text-white">
                {t('settings.about')}
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-sm text-gray-500 mt-8"
        >
          Version 1.0.0 • Made with ❤️
        </motion.div>
      </main>
    </div>
  );
}

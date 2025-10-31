import { Home, MessageCircle, Globe, GraduationCap, MoreHorizontal } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/home', icon: Home, label: 'nav.home' }, // ← CHANGÉ ICI : /home au lieu de /
  { path: '/chat', icon: MessageCircle, label: 'nav.chat' },
  { path: '/community', icon: Globe, label: 'nav.community' },
  { path: '/education', icon: GraduationCap, label: 'nav.education' },
  { path: '/more', icon: MoreHorizontal, label: 'nav.more' },
];

export default function BottomNav() {
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-lg">
      <div className="max-w-md mx-auto px-2 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className="relative flex flex-col items-center gap-1 p-2 rounded-xl transition-all"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-orange-100 to-yellow-100 dark:from-orange-900/30 dark:to-yellow-900/30 rounded-xl"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon
                  className={`w-6 h-6 relative z-10 transition-colors ${
                    isActive
                      ? 'text-orange-500 dark:text-orange-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                />
                <span
                  className={`text-xs relative z-10 transition-colors ${
                    isActive
                      ? 'text-orange-500 dark:text-orange-400 font-semibold'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {t(item.label)}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
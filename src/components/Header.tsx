import { Menu, Search, Bell } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  title?: string;
  showSearch?: boolean;
  onMenuClick?: () => void;
}

export default function Header({ title, showSearch = false, onMenuClick }: HeaderProps) {
  const { t } = useTranslation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow-lg">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onMenuClick && (
            <button onClick={onMenuClick} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
              <Menu className="w-6 h-6" />
            </button>
          )}
          <h1 className="text-xl font-bold">{title || t('app.title')}</h1>
        </div>

        <div className="flex items-center gap-2">
          {showSearch && (
            <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
              <Search className="w-5 h-5" />
            </button>
          )}
          <button className="p-2 hover:bg-white/20 rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
}

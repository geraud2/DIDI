import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Edit, MapPin, Calendar, Mail, Globe, Users } from 'lucide-react';
import Header from '../components/Header';
import { userProfile } from '../data/dummyData';
import { Button } from '@/components/ui/button';

export default function Profile() {
  const { t } = useTranslation();

  // Assurer que userProfile existe et a des valeurs par défaut
  const profile = userProfile || {
    name: 'Utilisateur',
    avatar: '',
    country: 'Non spécifié',
    joinedDate: '2024',
    bio: 'Aucune bio disponible',
    posts: 0,
    followers: 0,
    following: 0,
    language: 'Français'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-blue-900 dark:to-cyan-900">
      <Header title={t('profile.title') || 'Profil'} />

      <main className="max-w-md mx-auto pt-16 pb-24 px-4">
        {/* Carte de profil principale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-white/20"
        >
          {/* Bannière */}
          <div className="h-28 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 relative">
            <div className="absolute bottom-4 right-4">
              <Button
                size="sm"
                className="bg-white/20 backdrop-blur-lg text-white hover:bg-white/30 border border-white/30"
              >
                <Edit className="w-4 h-4 mr-2" />
                {t('profile.edit') || 'Modifier'}
              </Button>
            </div>
          </div>

          {/* Photo de profil et infos */}
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-16 mb-4">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-2xl border-4 border-white dark:border-gray-800 flex items-center justify-center text-white text-4xl shadow-lg">
                  {profile.avatar || '👤'}
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Nom et localisation */}
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {profile.name}
              </h2>
              
              <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 flex-wrap">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{profile.country}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    {t('profile.joined') || 'Membre depuis'} {profile.joinedDate}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <span className="text-sm">{profile.language}</span>
                </div>
              </div>
            </div>

            {/* Bio */}
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              {profile.bio}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100 dark:border-gray-700">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profile.posts}
                </div>
                <div className="text-sm text-gray-500">{t('profile.posts') || 'Posts'}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profile.followers}
                </div>
                <div className="text-sm text-gray-500">{t('profile.followers') || 'Abonnés'}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {profile.following}
                </div>
                <div className="text-sm text-gray-500">{t('profile.following') || 'Abonnements'}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions rapides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-3 my-6"
        >
          <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl py-3 hover:shadow-lg transition-all">
            <Users className="w-4 h-4 mr-2" />
            Mes amis
          </Button>
          <Button variant="outline" className="rounded-xl py-3 border-gray-300 dark:border-gray-600">
            <Mail className="w-4 h-4 mr-2" />
            Messages
          </Button>
        </motion.div>

        {/* Informations personnelles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
        >
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">
            Informations personnelles
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <span className="text-gray-600 dark:text-gray-400">Langue préférée</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {profile.language}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <span className="text-gray-600 dark:text-gray-400">Pays</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {profile.country}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <span className="text-gray-600 dark:text-gray-400">Membre depuis</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {profile.joinedDate}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Badges ou réalisations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl p-6 mt-6 border border-white/20"
        >
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">
            Mes badges
          </h3>
          <div className="flex gap-3">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center text-white text-2xl">
              🏆
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center text-white text-2xl">
              💬
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center text-white text-2xl">
              🌍
            </div>
            <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center text-white text-2xl">
              ⭐
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
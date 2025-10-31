# 🌍 Communauté Internationale - PWA

Application communautaire internationale multilingue conçue pour connecter les personnes de 6 à 80 ans à travers le monde.

## ✨ Fonctionnalités

- **🏠 Fil d'actualités** - Publications, réactions et commentaires
- **💬 Chat international** - Messages privés avec images et vidéos
- **💼 Emploi & Activités** - Annonces de services et compétences
- **🎓 Éducation** - Ressources éducatives partagées
- **🎁 Bons plans** - Offres et opportunités
- **🌐 Sections thématiques** - Santé, Musique, Cuisine, Mode, Sport, etc.
- **👤 Profil utilisateur** - Gestion de profil personnalisé
- **⚙️ Paramètres** - Mode clair/sombre, multilingue

## 🌐 Langues supportées

- Français 🇫🇷
- English 🇬🇧
- Fon (Bénin/Togo) 🇧🇯🇹🇬
- Yorùbá (Nigeria) 🇳🇬

## 🛠️ Technologies

- **React 18** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Shadcn/ui** - Components
- **Framer Motion** - Animations
- **React Router** - Navigation
- **i18next** - Internationalisation
- **Lucide React** - Icons
- **PWA** - Progressive Web App

## 🚀 Installation

```bash
npm install
```

## 💻 Développement

```bash
npm run dev
```

L'application sera accessible sur http://localhost:5173

## 📦 Build Production

```bash
npm run build
```

## 🎨 Design

- Police : **Poppins**
- Couleurs : Dégradé chaud (Orange #F59E0B → Jaune #FACC15)
- Interface responsive mobile-first (max 500px)
- Mode clair/sombre
- Animations fluides

## 📱 PWA

L'application est installable en tant que PWA :
- Manifest configuré
- Service Worker pour le cache offline
- Icônes optimisées

## 📁 Structure

```
src/
├── components/        # Composants réutilisables
│   ├── Header.tsx
│   ├── BottomNav.tsx
│   ├── PostCard.tsx
│   └── ChatBubble.tsx
├── pages/            # Pages de l'application
│   ├── Home.tsx
│   ├── Chat.tsx
│   ├── ChatRoom.tsx
│   ├── Jobs.tsx
│   ├── Education.tsx
│   ├── Deals.tsx
│   ├── Community.tsx
│   ├── Profile.tsx
│   ├── Settings.tsx
│   ├── More.tsx
│   └── Section.tsx
├── data/             # Données simulées
│   └── dummyData.ts
├── locales/          # Traductions
│   ├── fr.json
│   ├── en.json
│   ├── fon.json
│   └── yo.json
└── i18n.ts           # Configuration i18n
```

## 🎯 Utilisation

### Navigation

L'application utilise une barre de navigation inférieure avec 5 onglets principaux :
- 🏠 Accueil
- 💬 Messages
- 🌍 Communauté
- 🎓 Éducation
- ⋯ Plus (accès aux autres sections)

### Changer de langue

1. Aller dans **Paramètres**
2. Sélectionner **Langue**
3. Choisir la langue souhaitée

### Mode sombre

1. Aller dans **Paramètres**
2. Cliquer sur le bouton **Thème**

## 📄 Licence

MIT

## 👥 Contribution

Ce projet est ouvert aux contributions. N'hésitez pas à proposer des améliorations !

## 📞 Support

Pour toute question ou assistance, utilisez la section **Contact** dans les paramètres de l'application.

---

Fait avec ❤️ pour connecter le monde

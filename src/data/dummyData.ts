export const posts = [
  {
    id: 1,
    author: "Amina Diallo",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100",
    country: "🇸🇳 Sénégal",
    content: "Bonjour la communauté ! Je cherche des conseils pour démarrer une petite activité de couture. Qui peut m'aider ? 🧵",
    image: "https://images.pexels.com/photos/3738388/pexels-photo-3738388.jpeg?auto=compress&cs=tinysrgb&w=600",
    likes: 24,
    comments: 8,
    timestamp: "Il y a 2h"
  },
  {
    id: 2,
    author: "Kwame Mensah",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100",
    country: "🇬🇭 Ghana",
    content: "Superbe coucher de soleil à Accra aujourd'hui ! 🌅",
    image: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=600",
    likes: 89,
    comments: 15,
    timestamp: "Il y a 4h"
  },
  {
    id: 3,
    author: "Marie Kouassi",
    avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100",
    country: "🇨🇮 Côte d'Ivoire",
    content: "Nouvelle recette d'attiéké que j'ai essayée ce weekend ! Un délice 😋",
    likes: 56,
    comments: 12,
    timestamp: "Il y a 6h"
  }
];

export const chats = [
  {
    id: 1,
    name: "Anna Doe",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100",
    country: "🇹🇬 Togo",
    lastMessage: "Salut du Togo ! Comment vas-tu ?",
    timestamp: "10:30",
    unread: 2
  },
  {
    id: 2,
    name: "Mike Johnson",
    avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100",
    country: "🇬🇭 Ghana",
    lastMessage: "Hello from Ghana!",
    timestamp: "09:15",
    unread: 0
  },
  {
    id: 3,
    name: "Fatou Sow",
    avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100",
    country: "🇸🇳 Sénégal",
    lastMessage: "Merci pour ton aide !",
    timestamp: "Hier",
    unread: 0
  },
  {
    id: 4,
    name: "Emmanuel Nkrumah",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100",
    country: "🇬🇭 Ghana",
    lastMessage: "On se voit demain ?",
    timestamp: "Hier",
    unread: 1
  }
];

export const messages = [
  {
    id: 1,
    chatId: 1,
    from: "Anna Doe",
    message: "Salut du Togo ! 🇹🇬",
    type: "text" as const,
    timestamp: "10:25",
    isMe: false
  },
  {
    id: 2,
    chatId: 1,
    from: "Me",
    message: "Salut Anna ! Comment vas-tu ?",
    type: "text" as const,
    timestamp: "10:26",
    isMe: true
  },
  {
    id: 3,
    chatId: 1,
    from: "Anna Doe",
    message: "Très bien merci ! J'ai une question sur l'éducation...",
    type: "text" as const,
    timestamp: "10:30",
    isMe: false
  }
];

export const jobs = [
  {
    id: 1,
    name: "Abdoulaye Traoré",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100",
    profession: "Mécanicien automobile",
    country: "🇲🇱 Mali",
    experience: "15 ans d'expérience",
    contact: "+223 XX XX XX XX",
    description: "Réparation et entretien de tous types de véhicules"
  },
  {
    id: 2,
    name: "Grace Okonkwo",
    avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100",
    profession: "Coiffeuse professionnelle",
    country: "��🇬 Nigeria",
    experience: "8 ans d'expérience",
    contact: "+234 XX XX XX XX",
    description: "Coiffure afro, tresses, tissage"
  },
  {
    id: 3,
    name: "Jean-Pierre Kouadio",
    avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100",
    profession: "Électricien",
    country: "🇨🇮 Côte d'Ivoire",
    experience: "12 ans d'expérience",
    contact: "+225 XX XX XX XX",
    description: "Installation électrique, dépannage 24/7"
  }
];

export const education = [
  {
    id: 1,
    title: "Apprendre le français",
    category: "Langues",
    description: "Cours gratuits de français pour débutants",
    image: "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=600",
    type: "Vidéo",
    author: "Prof. Marie"
  },
  {
    id: 2,
    title: "Mathématiques niveau primaire",
    category: "Éducation",
    description: "Exercices et leçons pour les enfants",
    image: "https://images.pexels.com/photos/714699/pexels-photo-714699.jpeg?auto=compress&cs=tinysrgb&w=600",
    type: "PDF",
    author: "École Communautaire"
  },
  {
    id: 3,
    title: "Informatique de base",
    category: "Technologie",
    description: "Apprendre à utiliser un ordinateur",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600",
    type: "Vidéo",
    author: "Tech Academy"
  }
];

export const deals = [
  {
    id: 1,
    title: "Voyage Dakar-Abidjan",
    description: "Bus confortable, prix réduit pour groupe",
    price: "25,000 FCFA",
    image: "https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Transport",
    author: "Transport Express",
    discount: "-20%"
  },
  {
    id: 2,
    title: "Téléphone Android neuf",
    description: "Smartphone 4G à petit prix",
    price: "45,000 FCFA",
    image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Technologie",
    author: "Mobile Shop",
    discount: "-30%"
  },
  {
    id: 3,
    title: "Cours de couture gratuit",
    description: "Formation complète en 3 mois",
    price: "Gratuit",
    image: "https://images.pexels.com/photos/3738388/pexels-photo-3738388.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "Formation",
    author: "Centre Artisanal",
    discount: "Offre limitée"
  }
];

export const userProfile = {
  name: "Jean Doe",
  avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200",
  country: "🇨🇮 Côte d'Ivoire",
  bio: "Passionné de technologie et d'éducation. J'aime partager et apprendre avec la communauté.",
  language: "Français",
  joinedDate: "Janvier 2024",
  posts: 24,
  followers: 156,
  following: 89
};

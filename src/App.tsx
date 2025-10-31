import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Chat from './pages/Chat';
import ChatRoom from './pages/ChatRoom';
import Jobs from './pages/Jobs';
import Education from './pages/Education';
import Deals from './pages/Deals';
import Community from './pages/Community';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import More from './pages/More';
import Section from './pages/Section';
import SplashScreen from './components/SplashScreen';
import Login from './pages/Login';
import Register from './pages/Register';
import './i18n';

function App() {
  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Routes>
          {/* Page de démarrage */}
          <Route path="/" element={<SplashScreen />} />
          
          {/* Pages d'authentification */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Pages principales - HOME doit être sur /home */}
          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/chat/:id" element={<ChatRoom />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/education" element={<Education />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/more" element={<More />} />
          <Route path="/section/:category" element={<Section />} />
          
          {/* Redirection par défaut vers home si route inconnue */}
          <Route path="*" element={<Home />} />
        </Routes>
        
        {/* BottomNav visible seulement sur les pages principales */}
        <Routes>
          <Route path="/" element={null} />
          <Route path="/login" element={null} />
          <Route path="/register" element={null} />
          <Route path="*" element={<BottomNav />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
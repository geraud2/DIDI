import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 to-yellow-300 flex items-center justify-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 bg-white rounded-full mx-auto mb-6 flex items-center justify-center"
        >
          <span className="text-2xl">🌍</span>
        </motion.div>
        <h1 className="text-4xl font-bold text-white font-poppins">
          DIDI
        </h1>
        <p className="text-white/80 mt-2">Connectons le monde</p>
      </motion.div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import './styles/globals.css';

// Components
import Navigation from './components/Navigation';
import StarField from './components/StarField';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import Events from './pages/Events';
import Reservation from './pages/Reservation';
import Contact from './pages/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Effet de chargement initial
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Suivi du scroll pour la barre de progression
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight * 100}`;
      setScrollProgress(scroll);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effet de smooth scroll vers les sections
  useEffect(() => {
    if (activeSection === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  // Rendu de la page active
  const renderActivePage = () => {
    switch (activeSection) {
      case 'home':
        return <Home setActiveSection={setActiveSection} />;
      case 'about':
        return <About />;
      case 'menu':
        return <Menu />;
      case 'gallery':
        return <Gallery />;
      case 'events':
        return <Events />;
      case 'reservation':
        return <Reservation />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActiveSection={setActiveSection} />;
    }
  };

  // Écran de chargement
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 flex items-center justify-center z-50">
        <div className="text-center">
          {/* Logo de chargement animé */}
          <div className="relative mb-8">
            <div className="w-32 h-32 border-4 border-blue-500/30 rounded-full animate-spin">
              <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-t-yellow-400 rounded-full animate-spin" style={{ animationDuration: '1s', animationDirection: 'reverse' }}></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-4xl animate-pulse">🌙</div>
            </div>
          </div>
          
          {/* Texte de chargement */}
          <div className="space-y-2">
            <h1 className="font-playfair text-3xl font-bold gold-text animate-pulse">
              Blue Moon
            </h1>
            <p className="text-blue-200">Chargement de votre expérience magique...</p>
            
            {/* Barre de progression */}
            <div className="w-64 h-2 bg-slate-700 rounded-full overflow-hidden mx-auto mt-4">
              <div className="h-full bg-gradient-to-r from-blue-500 to-yellow-500 rounded-full animate-pulse" style={{ width: '100%', animation: 'loading 2s ease-in-out' }}></div>
            </div>
          </div>
          
          {/* Particules de chargement */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400/60 rounded-full animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white relative overflow-x-hidden">
      {/* Barre de progression du scroll */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-yellow-500 transition-all duration-300 shadow-lg"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Champ d'étoiles en arrière-plan */}
      <StarField />

      {/* Navigation principale */}
      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
      />

      {/* Contenu principal */}
      <main className="relative z-10">
        {renderActivePage()}
      </main>

      {/* Footer global */}
      <footer className="relative bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 border-t border-blue-500/20 py-12 z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo et description */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-yellow-400 rounded-full flex items-center justify-center shadow-lg moon-glow">
                    🌙
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse flex items-center justify-center text-xs">
                    👑
                  </div>
                </div>
                <div>
                  <h3 className="font-playfair text-2xl font-bold gold-text">Blue Moon</h3>
                  <p className="text-sm text-gray-400">Restaurant • Karaoke • Pizzeria • Hookah</p>
                </div>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                Blue Moon vous offre une expérience culinaire et de divertissement unique au cœur de Dakar. 
                Chaque visite est un voyage sensoriel entre tradition sénégalaise et modernité.
              </p>
              
              {/* Réseaux sociaux */}
              <div className="flex gap-4">
                {[
                  { icon: '📘', name: 'Facebook', color: 'hover:bg-blue-600' },
                  { icon: '📷', name: 'Instagram', color: 'hover:bg-pink-600' },
                  { icon: '🎬', name: 'YouTube', color: 'hover:bg-red-600' },
                  { icon: '🐦', name: 'Twitter', color: 'hover:bg-cyan-600' }
                ].map((social, i) => (
                  <button
                    key={social.name}
                    className={`w-10 h-10 bg-slate-800/50 rounded-full flex items-center justify-center text-gray-400 ${social.color} hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                    title={social.name}
                  >
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation rapide */}
            <div>
              <h4 className="font-bold text-blue-300 mb-4 text-lg">Navigation</h4>
              <ul className="space-y-2">
                {[
                  { id: 'home', name: 'Accueil', icon: '🏠' },
                  { id: 'about', name: 'À Propos', icon: '💖' },
                  { id: 'menu', name: 'Menu', icon: '🍽️' },
                  { id: 'events', name: 'Événements', icon: '🎉' }
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveSection(item.id)}
                      className="flex items-center gap-2 text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 group"
                    >
                      <span className="group-hover:animate-bounce">{item.icon}</span>
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <h4 className="font-bold text-yellow-300 mb-4 text-lg">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-blue-400 mt-1">📍</span>
                  <div className="text-gray-400">
                    <p className="font-medium text-white">Rue Wagane Diouf</p>
                    <p>Plateau, Dakar, Sénégal</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-green-400">📞</span>
                  <div className="text-gray-400">
                    <p>+221 XX XXX XXXX</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">✉️</span>
                  <div className="text-gray-400">
                    <p>contact@bluemoondakar.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-yellow-400">🕒</span>
                  <div className="text-gray-400">
                    <p className="font-medium text-blue-400">7j/7 • 9h - 3h</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Séparateur décoratif */}
          <div className="my-8 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

          {/* Bottom footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              <p>© 2024 Blue Moon Restaurant. Tous droits réservés.</p>
              <p className="text-xs mt-1">
                🌟 Tenue correcte exigée • 👑 Réservation recommandée
              </p>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <button 
                onClick={() => setActiveSection('reservation')}
                className="text-yellow-400 hover:text-yellow-300 transition-colors font-medium flex items-center gap-1 hover:scale-105 transform duration-200"
              >
                🎫 Réserver
              </button>
              <button 
                onClick={() => setActiveSection('contact')}
                className="text-blue-400 hover:text-blue-300 transition-colors font-medium flex items-center gap-1 hover:scale-105 transform duration-200"
              >
                📞 Contact
              </button>
              <button 
                onClick={() => setActiveSection('events')}
                className="text-purple-400 hover:text-purple-300 transition-colors font-medium flex items-center gap-1 hover:scale-105 transform duration-200"
              >
                🎉 Événements
              </button>
            </div>
          </div>

          {/* Signature créative */}
          <div className="text-center mt-8 pt-4 border-t border-slate-700">
            <p className="text-xs text-gray-500">
              ✨ Créé avec passion pour Blue Moon Dakar ✨
            </p>
            <div className="flex justify-center mt-2 space-x-1">
              {[...Array(5)].map((_, i) => (
                <span 
                  key={i}
                  className="text-yellow-400/60 animate-pulse" 
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  ⭐
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Particules décoratives dans le footer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </footer>

      {/* Bouton de retour en haut */}
      {scrollProgress > 20 && (
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveSection('home');
          }}
          className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-yellow-500 hover:to-orange-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 z-40 group"
          title="Retour en haut"
        >
          <div className="relative">
            🚀
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </button>
      )}

      {/* Styles CSS supplémentaires intégrés */}
      <style jsx>{`
        @keyframes loading {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        /* Smooth scroll pour toute l'application */
        html {
          scroll-behavior: smooth;
        }

        /* Style pour les barres de défilement */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #1e293b;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #3b82f6, #fbbf24);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #2563eb, #f59e0b);
        }

        /* Amélioration des performances pour les animations */
        * {
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
}

export default App;
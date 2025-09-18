import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Moon, Star, Home, Heart, ChefHat, 
  Camera, Calendar, Users, MapPin, Crown, Sparkles
} from 'lucide-react';

const Navigation = ({ activeSection, setActiveSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Accueil', icon: Home, color: 'text-blue-400' },
    { id: 'about', label: 'À Propos', icon: Heart, color: 'text-yellow-400' },
    { id: 'menu', label: 'Menu', icon: ChefHat, color: 'text-blue-400' },
    { id: 'gallery', label: 'Galerie', icon: Camera, color: 'text-yellow-400' },
    { id: 'events', label: 'Événements', icon: Calendar, color: 'text-blue-400' },
    { id: 'reservation', label: 'Réservation', icon: Users, color: 'text-yellow-400' },
    { id: 'contact', label: 'Contact', icon: MapPin, color: 'text-blue-400' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-gradient-to-r from-slate-900/95 via-blue-900/95 to-slate-900/95 backdrop-blur-md shadow-2xl border-b border-blue-500/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo avec effets magiques */}
          <div 
            onClick={() => setActiveSection('home')}
            className="flex items-center gap-3 cursor-pointer group relative"
          >
            {/* Particules autour du logo */}
            <div className="absolute -inset-4">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-pulse"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>

            {/* Aura autour du logo */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-yellow-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10">
              <div className="moon-glow rounded-full p-2">
                <Moon className="w-10 h-10 text-blue-400 group-hover:text-yellow-400 transition-colors duration-300" />
              </div>
              <div className="absolute -top-1 -right-1">
                <Crown className="w-4 h-4 text-yellow-400 animate-pulse" />
              </div>
            </div>
            
            <div className="relative">
              <span className="font-playfair text-2xl font-bold bg-gradient-to-r from-blue-400 via-yellow-400 to-blue-400 bg-clip-text text-transparent group-hover:from-yellow-400 group-hover:via-blue-400 group-hover:to-yellow-400 transition-all duration-300">
                Blue Moon
              </span>
              <Sparkles className="absolute -top-2 -right-6 w-4 h-4 text-yellow-400 animate-spin opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600/80 to-yellow-600/80 text-white shadow-lg scale-105'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Effet magique au survol */}
                  <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                    index % 2 === 0 
                      ? 'bg-gradient-to-r from-blue-500/20 to-transparent' 
                      : 'bg-gradient-to-r from-yellow-500/20 to-transparent'
                  }`} />
                  
                  {/* Particule scintillante */}
                  <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                    index % 2 === 0 ? 'bg-blue-400' : 'bg-yellow-400'
                  } animate-ping`} />
                  
                  <Icon className={`w-4 h-4 relative z-10 ${item.color} group-hover:animate-pulse`} />
                  <span className="relative z-10">{item.label}</span>

                  {/* Étoile pour la section active */}
                  {isActive && (
                    <Star className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-3 h-3 text-yellow-400 animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bouton Menu Mobile avec effet magique */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative p-3 rounded-full bg-gradient-to-r from-blue-600/20 to-yellow-600/20 border border-blue-500/30 hover:border-yellow-500/50 transition-all duration-300 group"
          >
            {/* Effet de pulsation */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-yellow-400/20 animate-pulse opacity-0 group-hover:opacity-100" />
            
            {isMenuOpen ? (
              <X className="w-6 h-6 text-yellow-400 relative z-10 group-hover:rotate-180 transition-transform duration-300" />
            ) : (
              <Menu className="w-6 h-6 text-blue-400 relative z-10 group-hover:rotate-90 transition-transform duration-300" />
            )}

            {/* Particules autour du bouton */}
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  top: `${20 + Math.sin(i * Math.PI / 2) * 15}px`,
                  left: `${20 + Math.cos(i * Math.PI / 2) * 15}px`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </button>
        </div>

        {/* Menu Mobile avec animation magique */}
        <div className={`lg:hidden transition-all duration-500 ease-out ${
          isMenuOpen 
            ? 'max-h-screen opacity-100 pb-6' 
            : 'max-h-0 opacity-0 pb-0 overflow-hidden'
        }`}>
          <div className="bg-gradient-to-r from-slate-800/95 to-blue-900/95 rounded-2xl backdrop-blur-sm border border-blue-500/20 shadow-2xl mt-4">
            <div className="p-6 space-y-3">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center gap-4 w-full px-4 py-3 rounded-xl font-medium transition-all duration-300 group transform ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/80 to-yellow-600/80 text-white shadow-lg scale-105 translate-x-2'
                        : 'text-gray-300 hover:text-white hover:bg-slate-700/50 hover:translate-x-1'
                    }`}
                    style={{ 
                      animationDelay: `${index * 0.1}s`,
                      transform: isMenuOpen ? 'translateY(0)' : `translateY(-${20 * (index + 1)}px)`,
                      transition: `all 0.3s ease-out ${index * 0.1}s`
                    }}
                  >
                    {/* Effet lumineux */}
                    <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                      index % 2 === 0 
                        ? 'bg-gradient-to-r from-blue-500/10 to-transparent' 
                        : 'bg-gradient-to-r from-yellow-500/10 to-transparent'
                    }`} />

                    <div className="relative">
                      <Icon className={`w-5 h-5 ${item.color} group-hover:animate-bounce`} />
                      {isActive && (
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping" />
                      )}
                    </div>
                    
                    <span className="relative z-10 flex-1 text-left">{item.label}</span>

                    {/* Flèche magique pour l'élément actif */}
                    {isActive && (
                      <div className="relative">
                        <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                      </div>
                    )}

                    {/* Effet de particules au survol */}
                    <div className="absolute right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Sparkles className="w-3 h-3 text-yellow-400 animate-pulse" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer du menu mobile */}
            <div className="border-t border-blue-500/20 px-6 py-4">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                <Moon className="w-4 h-4 text-blue-400" />
                <span>Blue Moon Restaurant</span>
                <Star className="w-4 h-4 text-yellow-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ligne décorative magique en bas */}
      <div className="absolute bottom-0 left-0 right-0 h-px">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30" />
        <div className="absolute top-0 left-0 right-0 h-full bg-gradient-to-r from-transparent via-yellow-500 to-transparent opacity-20 animate-pulse" />
      </div>
    </nav>
  );
};

export default Navigation;
import React, { useState, useEffect } from 'react';
import { 
  Moon, Star, Clock, MapPin, Phone, Music, Utensils, 
  Crown, Sparkles, ChefHat, Calendar, Camera, Users
} from 'lucide-react';
import TheatreScene from '../components/TheatreScene';

const Home = ({ setActiveSection }) => {
  const [showTheatre, setShowTheatre] = useState(true);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [floatingElements, setFloatingElements] = useState([]);

  useEffect(() => {
    // Créer des éléments flottants aléatoires
    const elements = [];
    for (let i = 0; i < 15; i++) {
      elements.push({
        id: i,
        icon: i % 3 === 0 ? Star : i % 3 === 1 ? Sparkles : Moon,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 20 + 15,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5,
      });
    }
    setFloatingElements(elements);
  }, []);

  const handleTheatreComplete = () => {
    setShowTheatre(false);
    setTimeout(() => setHeroLoaded(true), 500);
  };

  const features = [
    {
      icon: ChefHat,
      title: "Cuisine Raffinée",
      description: "Spécialités sénégalaises et cuisine internationale",
      color: "from-blue-500 to-blue-700",
      hoverColor: "from-blue-400 to-blue-600"
    },
    {
      icon: Music,
      title: "Karaoke & Ambiance",
      description: "Soirées musicales et animations live",
      color: "from-yellow-500 to-yellow-700",
      hoverColor: "from-yellow-400 to-yellow-600"
    },
    {
      icon: Utensils,
      title: "Pizzeria Artisanale",
      description: "Pizzas fraîches préparées selon tradition",
      color: "from-blue-500 to-blue-700",
      hoverColor: "from-blue-400 to-blue-600"
    },
    {
      icon: Crown,
      title: "Hookah Lounge",
      description: "Espace détente premium avec service VIP",
      color: "from-yellow-500 to-yellow-700",
      hoverColor: "from-yellow-400 to-yellow-600"
    }
  ];

  const quickActions = [
    {
      icon: Calendar,
      title: "Événements",
      description: "Découvrez nos soirées spéciales",
      action: () => setActiveSection('events'),
      gradient: "from-purple-500 to-blue-600"
    },
    {
      icon: Users,
      title: "Réserver",
      description: "Réservez votre table maintenant",
      action: () => setActiveSection('reservation'),
      gradient: "from-blue-500 to-teal-600"
    },
    {
      icon: Camera,
      title: "Galerie",
      description: "Explorez notre univers",
      action: () => setActiveSection('gallery'),
      gradient: "from-yellow-500 to-orange-600"
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Scène de théâtre d'introduction */}
      <TheatreScene 
        isVisible={showTheatre} 
        onAnimationComplete={handleTheatreComplete}
      />

      {/* Éléments flottants magiques */}
      {!showTheatre && floatingElements.map((element) => {
        const IconComponent = element.icon;
        return (
          <div
            key={element.id}
            className="fixed pointer-events-none z-10"
            style={{
              left: `${element.left}%`,
              top: `${element.top}%`,
              animation: `floatAnimation ${element.duration}s ease-in-out infinite ${element.delay}s`,
            }}
          >
            <IconComponent
              className={`text-yellow-400/30 animate-pulse`}
              style={{
                width: `${element.size}px`,
                height: `${element.size}px`,
                filter: 'blur(1px)',
              }}
            />
          </div>
        );
      })}

      {/* Hero Section Principal */}
      <section className={`relative min-h-screen flex items-center justify-center transition-all duration-1000 ${
        heroLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}>
        {/* Fond vidéo avec overlay magique */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-yellow-900/90 z-10" />
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop')`,
            }}
          />
          {/* Effet de particules lumineuses */}
          <div className="absolute inset-0 z-20">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-yellow-400/60 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>
        </div>
        
        <div className="relative z-30 text-center max-w-6xl mx-auto px-4">
          {/* Logo principal avec aura magique */}
          <div className="relative mb-8 group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-yellow-500/30 rounded-full blur-3xl scale-150 group-hover:scale-200 transition-transform duration-700" />
            
            {/* Cercle de couronne autour du logo */}
            <div className="relative">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-80px)`,
                  }}
                >
                  <Crown 
                    className={`w-6 h-6 ${i % 2 === 0 ? 'text-yellow-400' : 'text-blue-400'} animate-pulse`}
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                </div>
              ))}
              
              <div className="moon-glow relative z-10">
                <Moon className="w-32 h-32 mx-auto text-blue-400 group-hover:text-yellow-400 transition-colors duration-500" />
              </div>
            </div>
          </div>

          {/* Titre principal avec effet magique */}
          <div className="relative mb-8">
            <h1 className="font-playfair text-7xl md:text-9xl font-bold mb-4 relative">
              <span className="gold-text relative z-10">Blue Moon</span>
              {/* Reflet du texte */}
              <span className="absolute top-0 left-0 gold-text opacity-20 blur-sm scale-110">Blue Moon</span>
            </h1>
            
            {/* Étoiles décorative autour du titre */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="flex space-x-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i}
                    className="w-6 h-6 text-yellow-400 animate-pulse"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sous-titre avec animation */}
          <div className="relative mb-8">
            <p className="text-2xl md:text-3xl text-blue-200 mb-4 relative z-10">
              ✨ Restaurant • Karaoke • Pizzeria • Hookah Lounge ✨
            </p>
            <p className="text-lg md:text-xl text-yellow-300">
              🌟 Plateau, Rue Wagane Diouf - Dakar, Sénégal 🌟
            </p>
          </div>

          {/* Informations importantes avec effets */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center bg-gradient-to-r from-blue-600/30 to-blue-800/30 backdrop-blur-sm px-6 py-3 rounded-full border border-blue-400/30 hover:border-yellow-400/50 transition-all duration-300 group">
              <Clock className="w-5 h-5 mr-3 text-blue-400 group-hover:text-yellow-400 transition-colors" />
              <span className="text-blue-100">7j/7 • 9h - 3h</span>
              <Sparkles className="w-4 h-4 ml-2 text-yellow-400 animate-spin opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <div className="flex items-center bg-gradient-to-r from-yellow-600/30 to-yellow-800/30 backdrop-blur-sm px-6 py-3 rounded-full border border-yellow-400/30 hover:border-blue-400/50 transition-all duration-300 group">
              <Crown className="w-5 h-5 mr-3 text-yellow-400 group-hover:text-blue-400 transition-colors" />
              <span className="text-yellow-100">Tenue correcte exigée</span>
              <Star className="w-4 h-4 ml-2 text-blue-400 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Bouton principal magique */}
          <button 
            onClick={() => setActiveSection('reservation')}
            className="relative group bg-gradient-to-r from-blue-600 via-purple-600 to-yellow-600 hover:from-yellow-600 hover:via-purple-600 hover:to-blue-600 text-white px-12 py-4 rounded-full text-xl font-bold shadow-2xl transform hover:scale-110 transition-all duration-500 overflow-hidden"
          >
            {/* Effet de brillance */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-1000" />
            
            <span className="relative z-10 flex items-center">
              <Users className="w-6 h-6 mr-3 group-hover:animate-bounce" />
              Réserver une Table
              <Crown className="w-6 h-6 ml-3 group-hover:animate-spin" />
            </span>

            {/* Particules autour du bouton */}
            <div className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-pulse"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </button>
        </div>

        {/* Indicateur de scroll animé */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-blue-400 to-yellow-400 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Section Features avec cartes magiques */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
              <span className="gold-text">Notre Univers</span>
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Découvrez un monde où cuisine d'exception, divertissement et détente se rencontrent 
              pour créer des moments inoubliables
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20 hover:border-yellow-500/40 transition-all duration-500 hover:scale-105 hover-lift"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Effet de brillance au survol */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-yellow-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Icône avec effet magique */}
                  <div className={`relative w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br ${feature.color} group-hover:bg-gradient-to-br group-hover:${feature.hoverColor} flex items-center justify-center transition-all duration-300 group-hover:rotate-12 group-hover:scale-110`}>
                    <IconComponent className="w-8 h-8 text-white group-hover:animate-pulse" />
                    
                    {/* Particules autour de l'icône */}
                    <div className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
                          style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.3}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center mb-4 text-white group-hover:text-yellow-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-center group-hover:text-gray-200 transition-colors">
                    {feature.description}
                  </p>

                  {/* Étoile décorative */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section Actions Rapides */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-slate-900 to-blue-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 gold-text">
              Explorez Blue Moon
            </h2>
            <p className="text-xl text-blue-200">
              Découvrez tout ce que nous avons à vous offrir
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {quickActions.map((action, index) => {
              const IconComponent = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className={`group relative bg-gradient-to-br ${action.gradient} p-8 rounded-2xl text-white text-left transform hover:scale-105 hover:rotate-1 transition-all duration-500 shadow-2xl hover:shadow-3xl`}
                >
                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <IconComponent className="w-12 h-12 mb-4 group-hover:animate-bounce" />
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-yellow-200 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-lg opacity-90 group-hover:opacity-100 transition-opacity">
                      {action.description}
                    </p>

                    {/* Flèche magique */}
                    <div className="absolute bottom-4 right-4 transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                      <Sparkles className="w-6 h-6 animate-pulse" />
                    </div>
                  </div>

                  {/* Particules flottantes */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-white/60 rounded-full animate-float"
                        style={{
                          top: `${20 + Math.random() * 60}%`,
                          left: `${10 + Math.random() * 80}%`,
                          animationDelay: `${i * 0.4}s`,
                        }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
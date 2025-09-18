import React, { useState, useEffect } from 'react';
import { Moon, Star, Sparkles } from 'lucide-react';

const TheatreScene = ({ isVisible, onAnimationComplete }) => {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [showScene, setShowScene] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    if (isVisible) {
      // Séquence d'animation
      setTimeout(() => setCurtainOpen(true), 500);
      setTimeout(() => setShowScene(true), 1500);
      setTimeout(() => setShowText(true), 2500);
      setTimeout(() => {
        if (onAnimationComplete) onAnimationComplete();
      }, 5000);
    }
  }, [isVisible, onAnimationComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
      {/* Rideaux de théâtre */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Rideau gauche */}
        <div
          className={`absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-red-800 to-red-600 transform transition-transform duration-2000 ease-out ${
            curtainOpen ? '-translate-x-full' : 'translate-x-0'
          }`}
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              #dc2626 0%,
              #b91c1c 10px,
              #991b1b 20px,
              #dc2626 30px
            )`,
          }}
        >
          {/* Ornements dorés sur le rideau */}
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="w-8 h-32 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full opacity-80"></div>
          </div>
        </div>

        {/* Rideau droit */}
        <div
          className={`absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-red-800 to-red-600 transform transition-transform duration-2000 ease-out ${
            curtainOpen ? 'translate-x-full' : 'translate-x-0'
          }`}
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              #dc2626 0%,
              #b91c1c 10px,
              #991b1b 20px,
              #dc2626 30px
            )`,
          }}
        >
          {/* Ornements dorés sur le rideau */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <div className="w-8 h-32 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full opacity-80"></div>
          </div>
        </div>

        {/* Haut du théâtre avec ornements */}
        <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-yellow-600 to-yellow-500">
          <div className="flex justify-center items-center h-full">
            <div className="flex space-x-8">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-yellow-400 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scène principale */}
      <div
        className={`relative z-10 text-center transform transition-all duration-1500 ${
          showScene ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      >
        {/* Projecteurs */}
        <div className="absolute -top-32 left-1/2 transform -translate-x-1/2">
          <div className="relative">
            {/* Faisceau lumineux */}
            <div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 h-96 opacity-30"
              style={{
                background: `conic-gradient(from 0deg, 
                  transparent 0deg, 
                  rgba(251, 191, 36, 0.4) 45deg, 
                  rgba(59, 130, 246, 0.4) 90deg, 
                  rgba(251, 191, 36, 0.4) 135deg, 
                  transparent 180deg
                )`,
                clipPath: 'polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)',
              }}
            ></div>

            {/* Projecteurs */}
            {[-60, 0, 60].map((angle, i) => (
              <div
                key={i}
                className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                style={{ transform: `translateX(-50%) rotate(${angle}deg) translateY(-20px)` }}
              >
                <div className="w-6 h-6 bg-gradient-to-b from-gray-600 to-gray-800 rounded-full">
                  <div className="w-full h-full bg-gradient-to-b from-yellow-400 to-yellow-200 rounded-full animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Logo principal avec effet magique */}
        <div className="relative mb-8">
          {/* Aura magique */}
          <div className="absolute inset-0 transform scale-150">
            <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-500 to-yellow-400 rounded-full opacity-20 animate-pulse"></div>
          </div>

          {/* Cercle de particules autour du logo */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-60px)`,
              }}
            >
              <Sparkles 
                className="w-4 h-4 text-yellow-400 animate-spin"
                style={{ animationDuration: '3s', animationDelay: `${i * 0.2}s` }}
              />
            </div>
          ))}

          {/* Logo central */}
          <div className="relative z-10 moon-glow">
            <Moon className="w-24 h-24 mx-auto text-blue-400 mb-4" />
          </div>
        </div>

        {/* Texte animé */}
        <div
          className={`transform transition-all duration-1000 ${
            showText ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h1 className="font-playfair text-6xl md:text-8xl font-bold mb-6 gold-text">
            Blue Moon
          </h1>
          
          <div className="relative">
            {/* Étoiles décoratives */}
            <Star className="absolute -left-8 top-0 w-6 h-6 text-yellow-400 animate-spin" />
            <Star className="absolute -right-8 top-0 w-6 h-6 text-blue-400 animate-spin" style={{ animationDirection: 'reverse' }} />
            
            <p className="text-xl md:text-2xl text-blue-200 mb-4">
              ✨ Restaurant • Karaoke • Pizzeria • Hookah Lounge ✨
            </p>
          </div>

          <p className="text-lg text-yellow-300 mb-8">
            🌟 Une expérience magique vous attend... 🌟
          </p>
        </div>

        {/* Étoiles tombantes en bas de scène */}
        <div className="absolute -bottom-16 left-0 right-0">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${20 + i * 15}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: '2s',
              }}
            >
              <Star className="w-6 h-6 text-yellow-400" />
            </div>
          ))}
        </div>
      </div>

      {/* Paillettes magiques */}
      {showScene && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              <div
                className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-blue-400 rounded-full"
                style={{
                  boxShadow: '0 0 6px currentColor',
                }}
              ></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TheatreScene;
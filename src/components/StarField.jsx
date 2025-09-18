import React, { useEffect, useState } from 'react';

const StarField = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Générer des étoiles aléatoires
    const generateStars = () => {
      const starArray = [];
      const numberOfStars = window.innerWidth < 768 ? 50 : 150;
      
      for (let i = 0; i < numberOfStars; i++) {
        starArray.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          size: Math.random() * 3 + 1,
          animationDelay: Math.random() * 3,
          animationDuration: Math.random() * 3 + 2,
        });
      }
      setStars(starArray);
    };

    generateStars();

    // Regénérer les étoiles lors du redimensionnement
    const handleResize = () => {
      generateStars();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Créer des particules d'étoiles tombantes
  const createStarParticles = () => {
    const particles = [];
    for (let i = 0; i < 10; i++) {
      particles.push(
        <div
          key={`particle-${i}`}
          className="star-particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      );
    }
    return particles;
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Étoiles statiques scintillantes */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.animationDelay}s`,
            animationDuration: `${star.animationDuration}s`,
            background: star.size > 2 
              ? 'radial-gradient(circle, #fbbf24 0%, #f59e0b 50%, #3b82f6 100%)'
              : 'radial-gradient(circle, #3b82f6 0%, #fbbf24 100%)',
          }}
        />
      ))}

      {/* Particules d'étoiles tombantes */}
      {createStarParticles()}

      {/* Étoiles spéciales avec effet de pulsation */}
      <div
        className="absolute"
        style={{
          left: '10%',
          top: '20%',
          width: '6px',
          height: '6px',
          background: 'radial-gradient(circle, #fbbf24 0%, #f59e0b 100%)',
          borderRadius: '50%',
          animation: 'starTwinkle 2s ease-in-out infinite',
          boxShadow: '0 0 10px #fbbf24',
        }}
      />
      
      <div
        className="absolute"
        style={{
          right: '15%',
          top: '30%',
          width: '8px',
          height: '8px',
          background: 'radial-gradient(circle, #3b82f6 0%, #1e40af 100%)',
          borderRadius: '50%',
          animation: 'starTwinkle 3s ease-in-out infinite 1s',
          boxShadow: '0 0 15px #3b82f6',
        }}
      />

      <div
        className="absolute"
        style={{
          left: '70%',
          top: '60%',
          width: '5px',
          height: '5px',
          background: 'radial-gradient(circle, #fbbf24 0%, #3b82f6 100%)',
          borderRadius: '50%',
          animation: 'starTwinkle 4s ease-in-out infinite 2s',
          boxShadow: '0 0 12px rgba(251, 191, 36, 0.8)',
        }}
      />

      {/* Constellation spéciale */}
      <div className="absolute" style={{ left: '80%', top: '15%' }}>
        {[...Array(5)].map((_, i) => (
          <div
            key={`constellation-${i}`}
            className="absolute"
            style={{
              left: `${i * 15}px`,
              top: `${i * 10}px`,
              width: '3px',
              height: '3px',
              background: '#fbbf24',
              borderRadius: '50%',
              animation: `starTwinkle ${2 + i * 0.5}s ease-in-out infinite ${i * 0.3}s`,
              boxShadow: '0 0 8px #fbbf24',
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default StarField;
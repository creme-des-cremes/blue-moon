import React, { useState, useEffect } from 'react';
import { 
  Camera, Star, Crown, Sparkles, Heart, Music, 
  ChefHat, Utensils, Wine, Users, Award, Moon
} from 'lucide-react';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filters = [
    { id: 'all', name: 'Tout Voir', icon: Camera, color: 'from-blue-500 to-purple-500' },
    { id: 'restaurant', name: 'Restaurant', icon: Utensils, color: 'from-yellow-500 to-orange-500' },
    { id: 'cuisine', name: 'Cuisine', icon: ChefHat, color: 'from-green-500 to-emerald-500' },
    { id: 'ambiance', name: 'Ambiance', icon: Heart, color: 'from-red-500 to-pink-500' },
    { id: 'events', name: 'Événements', icon: Music, color: 'from-purple-500 to-indigo-500' },
    { id: 'cocktails', name: 'Cocktails', icon: Wine, color: 'from-cyan-500 to-blue-500' }
  ];

  const galleryImages = [
    // Restaurant
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      alt: "Salle principale du restaurant",
      category: "restaurant",
      title: "Salle Principale",
      description: "Notre élégante salle principale avec vue panoramique"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
      alt: "Tables VIP",
      category: "restaurant",
      title: "Espace VIP",
      description: "Zone privilégiée pour une expérience exclusive"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=600&fit=crop",
      alt: "Terrasse Blue Moon",
      category: "restaurant",
      title: "Terrasse Étoilée",
      description: "Notre magnifique terrasse sous les étoiles"
    },

    // Cuisine
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop",
      alt: "Thiéboudienne Royal",
      category: "cuisine",
      title: "Thiéboudienne Royal",
      description: "Notre spécialité signature revisitée",
      featured: true
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop",
      alt: "Pizza Blue Moon",
      category: "cuisine",
      title: "Pizza Blue Moon",
      description: "Pizza artisanale aux fruits de mer frais"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&h=600&fit=crop",
      alt: "Mafé d'agneau",
      category: "cuisine",
      title: "Mafé d'Agneau",
      description: "Agneau mijoté dans notre sauce signature"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&h=600&fit=crop",
      alt: "Poisson grillé",
      category: "cuisine",
      title: "Poisson du Jour",
      description: "Poisson frais grillé à la perfection"
    },

    // Ambiance
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop",
      alt: "Ambiance nocturne",
      category: "ambiance",
      title: "Magie Nocturne",
      description: "L'atmosphère unique de nos soirées"
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop",
      alt: "Décoration intérieure",
      category: "ambiance",
      title: "Décoration Raffinée",
      description: "Chaque détail soigneusement pensé"
    },
    
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800&h=600&fit=crop",
      alt: "Éclairage d'ambiance",
      category: "ambiance",
      title: "Jeux de Lumières",
      description: "Éclairage chaleureux pour vos soirées"
    },
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      alt: "Lounge hookah",
      category: "ambiance",
      title: "Espace Hookah",
      description: "Zone détente avec service premium"
    },

    // Événements
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
      alt: "Soirée karaoke",
      category: "events",
      title: "Soirée Karaoke",
      description: "Nos légendaires soirées musicales",
      featured: true
    },
    {
      id: 13,
      src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop",
      alt: "Concert live",
      category: "events",
      title: "Concert Live",
      description: "Artistes locaux et internationaux"
    },
    {
      id: 14,
      src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=600&fit=crop",
      alt: "Anniversaire VIP",
      category: "events",
      title: "Célébration VIP",
      description: "Événements privés sur mesure"
    },
    {
      id: 15,
      src: "https://images.unsplash.com/photo-1566737236500-c8ac43014a8a?w=800&h=600&fit=crop",
      alt: "Soirée dansante",
      category: "events",
      title: "Soirée Dansante",
      description: "Piste de danse et DJ sets"
    },

    // Cocktails
    {
      id: 16,
      src: "https://images.unsplash.com/photo-1571104508999-893933ded431?w=800&h=600&fit=crop",
      alt: "Cocktail Blue Moon",
      category: "cocktails",
      title: "Blue Moon Signature",
      description: "Notre cocktail emblématique"
    },
    {
      id: 17,
      src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&h=600&fit=crop",
      alt: "Cocktails tropicaux",
      category: "cocktails",
      title: "Cocktails Tropicaux",
      description: "Saveurs exotiques de nos barmen"
    },
    {
      id: 18,
      src: "https://images.unsplash.com/photo-1563379091339-03246963d338?w=800&h=600&fit=crop",
      alt: "Bar premium",
      category: "cocktails",
      title: "Bar Premium",
      description: "Sélection de spiritueux d'exception"
    },
    {
      id: 19,
      src: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=800&h=600&fit=crop",
      alt: "Mocktails créatifs",
      category: "cocktails",
      title: "Créations Sans Alcool",
      description: "Mocktails signatures et jus frais"
    }
  ];

  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  return (
    <div className="relative min-h-screen pt-20">
      {/* Hero Section Galerie */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 overflow-hidden">
        {/* Particules photo flottantes */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            >
              <Camera className="w-2 h-2 text-yellow-400/20" />
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div 
            id="gallery-hero"
            className={`text-center transform transition-all duration-1000 ${
              isVisible['gallery-hero'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            {/* Icône principale avec effet magique */}
            <div className="relative mb-8">
              <div className="relative">
                <Camera className="w-24 h-24 mx-auto text-blue-400 mb-6 animate-pulse" />
                {/* Flash d'appareil photo */}
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/30 to-transparent rounded-full animate-ping" />
                
                {/* Étoiles de flash */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-40px)`,
                    }}
                  >
                    <Sparkles 
                      className="w-4 h-4 text-yellow-400 animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  </div>
                ))}
              </div>
              
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Crown className="w-8 h-8 text-yellow-400 animate-bounce" />
              </div>
            </div>

            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
              <span className="gold-text">Galerie</span><br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Blue Moon
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed mb-8">
              Plongez dans l'univers visuel de Blue Moon et découvrez l'atmosphère magique 
              qui fait notre réputation à travers ces images authentiques
            </p>

            {/* Statistiques visuelles */}
            <div className="flex justify-center space-x-12 mb-8">
              <div className="text-center group">
                <div className="text-3xl font-bold gold-text group-hover:scale-110 transition-transform">500+</div>
                <div className="text-gray-300">Photos</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-blue-400 group-hover:scale-110 transition-transform">1000+</div>
                <div className="text-gray-300">Moments</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-purple-400 group-hover:scale-110 transition-transform">∞</div>
                <div className="text-gray-300">Souvenirs</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres de catégories */}
      <section className="sticky top-20 z-30 bg-gradient-to-r from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur-md border-b border-purple-500/20 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => {
              const IconComponent = filter.icon;
              const isActive = activeFilter === filter.id;
              
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`group relative flex items-center gap-3 px-6 py-3 rounded-full font-medium transition-all duration-500 ${
                    isActive
                      ? `bg-gradient-to-r ${filter.color} text-white shadow-xl scale-110`
                      : 'text-gray-300 hover:text-white hover:bg-slate-800/50 hover:scale-105'
                  }`}
                >
                  {/* Effet d'aura magique */}
                  <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 bg-gradient-to-r ${filter.color} blur-lg`} />
                  
                  <IconComponent className="w-5 h-5 relative z-10 group-hover:animate-pulse" />
                  <span className="relative z-10 text-sm md:text-base">{filter.name}</span>

                  {/* Effet pour filtre actif */}
                  {isActive && (
                    <>
                      <Star className="absolute -top-2 -right-2 w-4 h-4 text-yellow-400 animate-spin" />
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full animate-ping" />
                    </>
                  )}

                  {/* Nombre d'images par catégorie */}
                  <div className="absolute -top-2 -left-2 bg-blue-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    {filter.id === 'all' ? galleryImages.length : galleryImages.filter(img => img.category === filter.id).length}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compteur d'images filtrées */}
          <div className="text-center mt-4">
            <span className="text-gray-400">
              {filteredImages.length} {filteredImages.length > 1 ? 'images' : 'image'} 
              {activeFilter !== 'all' && ` dans la catégorie "${filters.find(f => f.id === activeFilter)?.name}"`}
            </span>
          </div>
        </div>
      </section>

      {/* Grille de photos avec effet Masonry */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                id={`image-${image.id}`}
                className={`group relative break-inside-avoid cursor-pointer transform transition-all duration-700 hover:scale-105 ${
                  isVisible[`image-${image.id}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  height: `${250 + (index % 3) * 100}px`
                }}
                onClick={() => setSelectedImage(image)}
              >
                {/* Container d'image avec effets */}
                <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-purple-500/20 hover:border-yellow-500/40 transition-all duration-300">
                  <img 
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    style={{ height: `${250 + (index % 3) * 100}px` }}
                  />

                  {/* Overlay avec informations */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {/* Particules magiques */}
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-pulse"
                        style={{
                          top: `${Math.random() * 100}%`,
                          left: `${Math.random() * 100}%`,
                          animationDelay: `${i * 0.2}s`,
                        }}
                      />
                    ))}
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-lg mb-1">{image.title}</h3>
                      <p className="text-gray-200 text-sm">{image.description}</p>
                    </div>

                    {/* Icône de zoom */}
                    <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Badge pour images en vedette */}
                  {image.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 group-hover:scale-110 transition-transform duration-300">
                      <Crown className="w-3 h-3" />
                      Vedette
                    </div>
                  )}

                  {/* Badge de catégorie */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className={`bg-gradient-to-r ${filters.find(f => f.id === image.category)?.color || 'from-gray-500 to-gray-700'} text-white px-2 py-1 rounded text-xs font-semibold`}>
                      {filters.find(f => f.id === image.category)?.name}
                    </div>
                  </div>

                  {/* Effet de brillance au survol */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Étoiles de qualité */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className="w-3 h-3 text-yellow-400"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Message si pas d'images */}
          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <Camera className="w-16 h-16 mx-auto text-gray-400 mb-4 animate-pulse" />
              <p className="text-xl text-gray-400 mb-2">
                Aucune image dans cette catégorie
              </p>
              <p className="text-gray-500">
                Essayez un autre filtre ou consultez toutes nos photos
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Modal Image Plein Écran */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative max-w-6xl w-full max-h-full">
            {/* Bouton fermer */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-yellow-400 transition-colors z-10"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors">
                ✕
              </div>
            </button>

            {/* Image principale */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />

              {/* Informations superposées */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="flex items-center gap-3 mb-3">
                  {selectedImage.featured && (
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      <Crown className="w-4 h-4" />
                      En Vedette
                    </div>
                  )}
                  <div className={`bg-gradient-to-r ${filters.find(f => f.id === selectedImage.category)?.color || 'from-gray-500 to-gray-700'} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {filters.find(f => f.id === selectedImage.category)?.name}
                  </div>
                </div>
                
                <h2 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h2>
                <p className="text-gray-200 text-lg">{selectedImage.description}</p>

                {/* Étoiles de qualité */}
                <div className="flex items-center mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 mr-1" />
                  ))}
                  <span className="text-gray-300 ml-2">Image certifiée Blue Moon</span>
                </div>
              </div>

              {/* Particules magiques sur l'image en plein écran */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-400/60 rounded-full animate-pulse"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.3}s`,
                      animationDuration: `${2 + Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
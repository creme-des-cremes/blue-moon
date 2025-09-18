import React, { useState, useEffect } from 'react';
import { 
  Calendar, Star, Crown, Sparkles, Music, Users, Clock, 
  MapPin, Settings, Plus, Edit3, Trash2, Eye, EyeOff,
  Award, Heart, Camera, Wine, ChefHat
} from 'lucide-react';

const Events = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isVisible, setIsVisible] = useState({});
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    description: '',
    image: '',
    category: 'general'
  });

  // États pour les événements (simulé avec localStorage en production réelle)
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Soirée Karaoke Live avec DJ Malick",
      date: "2025-09-25",
      time: "20:00",
      description: "Rejoignez-nous pour une soirée karaoke exceptionnelle avec le DJ Malick. Chantez vos tubes préférés et gagnez des prix incroyables !",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop",
      category: "music",
      featured: true,
      price: "Gratuit"
    },
    {
      id: 2,
      title: "Menu Dégustation Spécial Sénégal",
      date: "2025-09-28",
      time: "19:30",
      description: "Découvrez un voyage culinaire à travers les saveurs authentiques du Sénégal avec notre chef étoilé Mamadou Diallo.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop",
      category: "cuisine",
      price: "8500 FCFA"
    },
    {
      id: 3,
      title: "Tournoi de Belote Blue Moon",
      date: "2025-10-02",
      time: "18:00",
      description: "Grand tournoi de belote avec des prix exceptionnels. Inscription gratuite, ambiance conviviale garantie !",
      image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=600&h=400&fit=crop",
      category: "games",
      price: "Gratuit"
    },
    {
      id: 4,
      title: "Soirée Salsa & Bachata",
      date: "2025-10-05",
      time: "21:00",
      description: "Cours de danse gratuits suivis d'une soirée dansante enflammée avec orchestre live !",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop",
      category: "dance",
      price: "2000 FCFA"
    }
  ]);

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

  const categories = [
    { id: 'all', name: 'Tous', icon: Calendar, color: 'from-blue-500 to-purple-500' },
    { id: 'music', name: 'Musique', icon: Music, color: 'from-pink-500 to-red-500' },
    { id: 'cuisine', name: 'Gastronomie', icon: ChefHat, color: 'from-green-500 to-emerald-500' },
    { id: 'dance', name: 'Danse', icon: Users, color: 'from-yellow-500 to-orange-500' },
    { id: 'games', name: 'Jeux', icon: Award, color: 'from-purple-500 to-indigo-500' }
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  // Fonctions Admin
  const handleAdminLogin = () => {
    if (adminPassword === 'bluemoon2024') {
      setIsAdminMode(true);
      setAdminPassword('');
      setShowPasswordModal(false);
    } else {
      alert('Mot de passe incorrect');
      setAdminPassword('');
    }
  };

  const addEvent = () => {
    if (newEvent.title && newEvent.date && newEvent.time) {
      const event = {
        ...newEvent,
        id: Date.now(),
        image: newEvent.image || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop"
      };
      setEvents([...events, event]);
      setNewEvent({
        title: '',
        date: '',
        time: '',
        description: '',
        image: '',
        category: 'general'
      });
    }
  };

  const deleteEvent = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      setEvents(events.filter(event => event.id !== id));
    }
  };

  const filteredEvents = activeCategory === 'all' 
    ? events 
    : events.filter(event => event.category === activeCategory);

  return (
    <div className="relative min-h-screen pt-20">
      {/* Hero Section Événements */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 overflow-hidden">
        {/* Particules événementielles */}
        <div className="absolute inset-0">
          {[...Array(60)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            >
              {i % 5 === 0 ? (
                <Calendar className="w-2 h-2 text-yellow-400/30" />
              ) : i % 5 === 1 ? (
                <Music className="w-2 h-2 text-pink-400/30" />
              ) : i % 5 === 2 ? (
                <Star className="w-2 h-2 text-blue-400/30" />
              ) : i % 5 === 3 ? (
                <Crown className="w-2 h-2 text-orange-400/30" />
              ) : (
                <Sparkles className="w-2 h-2 text-purple-400/30" />
              )}
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div 
            id="events-hero"
            className={`text-center transform transition-all duration-1000 ${
              isVisible['events-hero'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            {/* Logo événements avec animations */}
            <div className="relative mb-8">
              <div className="relative">
                <Calendar className="w-24 h-24 mx-auto text-purple-400 mb-6 animate-pulse" />
                
                {/* Cercle d'icônes tournantes */}
                {[Music, Users, ChefHat, Award, Heart, Camera].map((IconComp, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-60px)`,
                    }}
                  >
                    <IconComp 
                      className="w-6 h-6 text-yellow-400 animate-spin"
                      style={{ 
                        animationDelay: `${i * 0.5}s`,
                        animationDuration: '8s',
                        animationDirection: i % 2 === 0 ? 'normal' : 'reverse'
                      }}
                    />
                  </div>
                ))}
              </div>
              
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Crown className="w-8 h-8 text-yellow-400 animate-bounce" />
              </div>
            </div>

            <div className="flex justify-between items-center mb-8">
              <div className="flex-1">
                <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
                  <span className="gold-text">Événements</span><br />
                  <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Blue Moon
                  </span>
                </h1>
              </div>
              
              {/* Bouton Admin */}
              {!isAdminMode ? (
                <button 
                  onClick={() => setShowPasswordModal(true)}
                  className="bg-gradient-to-r from-slate-700 to-slate-800 hover:from-blue-600 hover:to-purple-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                  title="Mode Administrateur"
                >
                  <Settings className="w-6 h-6" />
                </button>
              ) : (
                <button 
                  onClick={() => setIsAdminMode(false)}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                  title="Quitter le mode Admin"
                >
                  <EyeOff className="w-6 h-6" />
                </button>
              )}
            </div>

            <p className="text-xl md:text-2xl text-purple-200 max-w-4xl mx-auto leading-relaxed mb-8">
              Découvrez nos événements exceptionnels : soirées musicales, dégustations gastronomiques, 
              tournois et animations qui font vibrer Blue Moon chaque semaine
            </p>

            {/* Statistiques événements */}
            <div className="flex justify-center space-x-12 mb-8">
              <div className="text-center group">
                <div className="text-3xl font-bold gold-text group-hover:scale-110 transition-transform">50+</div>
                <div className="text-gray-300">Événements/An</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-purple-400 group-hover:scale-110 transition-transform">5000+</div>
                <div className="text-gray-300">Participants</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-blue-400 group-hover:scale-110 transition-transform">★★★★★</div>
                <div className="text-gray-300">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres de catégories */}
      <section className="sticky top-20 z-30 bg-gradient-to-r from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur-md border-b border-purple-500/20 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const isActive = activeCategory === category.id;
              const eventCount = category.id === 'all' ? events.length : events.filter(e => e.category === category.id).length;
              
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`group relative flex items-center gap-3 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                      : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-gradient-to-r ${category.color}`} />
                  
                  <IconComponent className="w-5 h-5 relative z-10 group-hover:animate-pulse" />
                  <span className="relative z-10">{category.name}</span>
                  <span className="relative z-10 bg-white/20 text-xs px-2 py-1 rounded-full">{eventCount}</span>

                  {isActive && (
                    <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-yellow-400 animate-spin" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Panel Admin pour ajouter des événements */}
      {isAdminMode && (
        <section className="bg-gradient-to-r from-slate-800 to-blue-900 border-b border-blue-500/30 py-6">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-gradient-to-r from-slate-700/50 to-slate-800/50 rounded-2xl p-6 border border-blue-500/20">
              <div className="flex items-center gap-3 mb-6">
                <Crown className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl font-bold text-white">Panel Administrateur - Ajouter un Événement</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Titre de l'événement"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-400 focus:outline-none"
                />
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  className="bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-400 focus:outline-none"
                />
                <input
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                  className="bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-400 focus:outline-none"
                />
                <select
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({...newEvent, category: e.target.value})}
                  className="bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-400 focus:outline-none"
                >
                  <option value="general">Général</option>
                  <option value="music">Musique</option>
                  <option value="cuisine">Gastronomie</option>
                  <option value="dance">Danse</option>
                  <option value="games">Jeux</option>
                </select>
                <input
                  type="url"
                  placeholder="URL de l'image"
                  value={newEvent.image}
                  onChange={(e) => setNewEvent({...newEvent, image: e.target.value})}
                  className="bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-400 focus:outline-none md:col-span-2"
                />
                <textarea
                  placeholder="Description de l'événement"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  rows="3"
                  className="bg-slate-600 text-white px-4 py-3 rounded-lg border border-slate-500 focus:border-blue-400 focus:outline-none md:col-span-2"
                />
              </div>
              
              <button 
                onClick={addEvent}
                className="mt-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                Ajouter l'Événement
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Liste des événements */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event, index) => (
              <div
                key={event.id}
                id={`event-${event.id}`}
                className={`group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-500/20 hover:border-yellow-500/40 transform transition-all duration-700 hover:scale-105 hover:-rotate-1 shadow-2xl hover:shadow-3xl ${
                  isVisible[`event-${event.id}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image de l'événement */}
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay avec particules */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {[...Array(10)].map((_, i) => (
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
                  </div>

                  {/* Badge en vedette */}
                  {event.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                      <Crown className="w-3 h-3" />
                      En Vedette
                    </div>
                  )}

                  {/* Prix */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {event.price}
                  </div>

                  {/* Date & Heure */}
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-2 rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4" />
                      {new Date(event.date).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="flex items-center gap-2 text-sm mt-1">
                      <Clock className="w-4 h-4" />
                      {event.time}
                    </div>
                  </div>

                  {/* Boutons Admin */}
                  {isAdminMode && (
                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteEvent(event.id)}
                        className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Contenu de l'événement */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow-300 transition-colors">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Informations pratiques */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>Blue Moon Restaurant</span>
                    </div>
                    
                    <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-yellow-500 hover:to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold transform hover:scale-105 transition-all duration-300">
                      Réserver
                    </button>
                  </div>

                  {/* Étoiles de qualité */}
                  <div className="flex justify-center mt-4 space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className="w-4 h-4 text-yellow-400"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Particules magiques au survol */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
                      style={{
                        top: `${20 + Math.random() * 60}%`,
                        left: `${10 + Math.random() * 80}%`,
                        animationDelay: `${i * 0.2}s`,
                        animationDuration: `${1 + Math.random()}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Message si pas d'événements */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-16">
              <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4 animate-pulse" />
              <p className="text-xl text-gray-400 mb-2">
                Aucun événement dans cette catégorie
              </p>
              <p className="text-gray-500">
                Consultez les autres catégories ou revenez bientôt !
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Modal Mot de passe Admin */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-md w-full border border-blue-500/20 shadow-2xl">
            <div className="text-center mb-6">
              <Crown className="w-12 h-12 mx-auto text-yellow-400 mb-4 animate-pulse" />
              <h3 className="text-2xl font-bold text-white mb-2">Mode Administrateur</h3>
              <p className="text-gray-300">Entrez le mot de passe pour accéder aux fonctions admin</p>
            </div>
            
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Mot de passe administrateur"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-400 focus:outline-none"
                autoFocus
              />
              
              <div className="flex gap-3">
                <button 
                  onClick={handleAdminLogin}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  Connexion
                </button>
                <button 
                  onClick={() => {
                    setShowPasswordModal(false);
                    setAdminPassword('');
                  }}
                  className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-400">
                💡 Mot de passe par défaut : <code className="bg-slate-700 px-2 py-1 rounded">bluemoon2024</code>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
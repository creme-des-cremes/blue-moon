import React, { useState, useEffect } from 'react';
import { 
  Heart, Star, Crown, ChefHat, Music, Award, Users, 
  Clock, MapPin, Sparkles, Moon, Utensils, Camera
} from 'lucide-react';

const About = () => {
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
      { threshold: 0.2 }
    );

    document.querySelectorAll('[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "Chaque plat est préparé avec amour et dédication",
      color: "from-red-500 to-pink-600",
      delay: "0s"
    },
    {
      icon: Crown,
      title: "Excellence",
      description: "Un service premium dans un cadre d'exception",
      color: "from-yellow-500 to-orange-600",
      delay: "0.2s"
    },
    {
      icon: Users,
      title: "Convivialité",
      description: "Un lieu de partage et de moments privilégiés",
      color: "from-blue-500 to-indigo-600",
      delay: "0.4s"
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Tradition culinaire revisitée avec créativité",
      color: "from-purple-500 to-pink-600",
      delay: "0.6s"
    }
  ];

  const achievements = [
    {
      number: "5+",
      label: "Années d'Excellence",
      icon: Award,
      color: "text-yellow-400"
    },
    {
      number: "10k+",
      label: "Clients Satisfaits",
      icon: Heart,
      color: "text-red-400"
    },
    {
      number: "50+",
      label: "Spécialités au Menu",
      icon: ChefHat,
      color: "text-blue-400"
    },
    {
      number: "365",
      label: "Jours par An",
      icon: Clock,
      color: "text-green-400"
    }
  ];

  const team = [
    {
      name: "Chef Mamadou Diallo",
      role: "Chef Exécutif",
      specialty: "Spécialiste cuisine sénégalaise moderne",
      image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=300&h=300&fit=crop",
      experience: "15 ans d'expérience"
    },
    {
      name: "Fatou Sarr",
      role: "Responsable Service",
      specialty: "Excellence en hospitalité",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop",
      experience: "8 ans d'expérience"
    },
    {
      name: "Omar Ba",
      role: "Pizzaiolo",
      specialty: "Maître des pâtes artisanales",
      image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91b?w=300&h=300&fit=crop",
      experience: "12 ans d'expérience"
    }
  ];

  return (
    <div className="relative min-h-screen pt-20">
      {/* Hero Section À Propos */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden">
        {/* Particules flottantes */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            >
              <Star className="w-2 h-2 text-yellow-400/30" />
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div 
            id="hero-about"
            className={`text-center transform transition-all duration-1000 ${
              isVisible['hero-about'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="relative mb-8">
              <Moon className="w-20 h-20 mx-auto text-blue-400 mb-6 moon-glow animate-pulse" />
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
                <Crown className="w-8 h-8 text-yellow-400 animate-bounce" />
              </div>
            </div>

            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
              <span className="gold-text">À Propos de</span><br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Blue Moon
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
              Découvrez l'histoire passionnante d'un restaurant qui a révolutionné 
              l'art de vivre à Dakar, où chaque repas devient une expérience magique
            </p>

            {/* Étoiles décoratives */}
            <div className="flex justify-center mt-8 space-x-4">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i}
                  className="w-6 h-6 text-yellow-400 animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-blue-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div 
              id="story-text"
              className={`transform transition-all duration-1000 ${
                isVisible['story-text'] ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
              }`}
            >
              <div className="relative mb-8">
                <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
                  <span className="gold-text">Notre Histoire</span>
                </h2>
                <div className="absolute -top-4 -left-4">
                  <Sparkles className="w-8 h-8 text-blue-400 animate-spin" />
                </div>
              </div>

              <div className="space-y-6 text-lg text-gray-300">
                <p className="leading-relaxed">
                  <strong className="text-yellow-400">Blue Moon</strong> est né en 2019 d'une vision audacieuse : 
                  créer un espace unique au cœur du Plateau de Dakar où se mélangent harmonieusement 
                  gastronomie d'exception, divertissement raffiné et art de vivre sénégalais.
                </p>

                <p className="leading-relaxed">
                  Notre concept révolutionnaire combine quatre univers en un : 
                  <span className="text-blue-400 font-semibold"> restaurant gastronomique</span>, 
                  <span className="text-yellow-400 font-semibold"> pizzeria artisanale</span>, 
                  <span className="text-purple-400 font-semibold"> espace karaoke</span> et 
                  <span className="text-green-400 font-semibold"> lounge hookah premium</span>.
                </p>

                <p className="leading-relaxed">
                  Depuis notre ouverture rue Wagane Diouf, nous avons accueilli des milliers de convives, 
                  créé des milliers de sourires et établi notre réputation comme 
                  <strong className="text-yellow-400"> l'adresse incontournable</strong> 
                  pour une expérience culinaire et de divertissement d'exception à Dakar.
                </p>
              </div>

              {/* Citation inspirante */}
              <div className="mt-12 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl border border-yellow-400/20">
                <blockquote className="text-xl font-medium text-center text-yellow-200 italic relative">
                  <div className="absolute -top-4 -left-4">
                    <Heart className="w-8 h-8 text-red-400 animate-pulse" />
                  </div>
                  "Blue Moon, c'est plus qu'un restaurant : c'est un art de vivre, 
                  une célébration quotidienne de la joie de partager."
                  <div className="absolute -bottom-4 -right-4">
                    <Crown className="w-8 h-8 text-yellow-400 animate-pulse" />
                  </div>
                </blockquote>
              </div>
            </div>

            <div 
              id="story-image"
              className={`relative transform transition-all duration-1000 delay-300 ${
                isVisible['story-image'] ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
              }`}
            >
              {/* Collage d'images avec effets */}
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <img 
                      src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop"
                      alt="Restaurant ambiance"
                      className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=200&fit=crop"
                      alt="Cuisine"
                      className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="space-y-4 mt-8">
                    <img 
                      src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=200&fit=crop"
                      alt="Divertissement"
                      className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop"
                      alt="Gastronomie"
                      className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                {/* Effets décoratifs */}
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-70 animate-pulse" />
                <div className="absolute -bottom-6 -right-6 w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-70 animate-pulse" />
                
                {/* Étoiles flottantes */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute animate-pulse"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  >
                    <Star className="w-4 h-4 text-yellow-400/60" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div 
            id="values-header"
            className={`text-center mb-16 transform transition-all duration-1000 ${
              isVisible['values-header'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6 gold-text">
              Nos Valeurs
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Les principes qui guident chaque geste, chaque plat, chaque moment passé chez Blue Moon
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  id={`value-${index}`}
                  className={`group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20 hover:border-yellow-500/40 transform transition-all duration-700 hover:scale-105 hover:-rotate-1 ${
                    isVisible[`value-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                  }`}
                  style={{ animationDelay: value.delay }}
                >
                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Icône avec aura magique */}
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${value.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-2xl`}>
                      <IconComponent className="w-8 h-8 text-white group-hover:animate-pulse" />
                    </div>
                    
                    {/* Particules autour de l'icône */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(8)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
                          style={{
                            top: `${30 + Math.sin(i * Math.PI / 4) * 30}px`,
                            left: `${30 + Math.cos(i * Math.PI / 4) * 30}px`,
                            animationDelay: `${i * 0.2}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-center mb-4 text-white group-hover:text-yellow-300 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 text-center group-hover:text-gray-200 transition-colors leading-relaxed">
                    {value.description}
                  </p>

                  {/* Étoile décorative */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:rotate-12">
                    <Star className="w-5 h-5 text-yellow-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-blue-900">
        <div className="max-w-6xl mx-auto px-4">
          <div 
            id="stats-section"
            className={`transform transition-all duration-1000 ${
              isVisible['stats-section'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="text-center mb-16">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 gold-text">
                Blue Moon en Chiffres
              </h2>
              <p className="text-xl text-blue-200">
                Des nombres qui témoignent de notre passion et de votre confiance
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={index}
                    className="text-center group hover:scale-110 transition-transform duration-300"
                  >
                    <div className="relative mb-4">
                      <IconComponent className={`w-12 h-12 mx-auto ${achievement.color} mb-4 group-hover:animate-bounce`} />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-yellow-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    
                    <div className="text-4xl md:text-5xl font-bold mb-2 gold-text group-hover:scale-110 transition-transform duration-300">
                      {achievement.number}
                    </div>
                    <div className="text-gray-300 group-hover:text-white transition-colors">
                      {achievement.label}
                    </div>

                    {/* Effet de particules */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-pulse"
                          style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.3}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div 
            id="team-header"
            className={`text-center mb-16 transform transition-all duration-1000 ${
              isVisible['team-header'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
              <span className="gold-text">Notre Équipe</span>
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Rencontrez les artistes culinaires et les ambassadeurs du sourire qui font la magie de Blue Moon
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div
                key={index}
                id={`team-${index}`}
                className={`group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20 hover:border-yellow-500/40 transform transition-all duration-700 hover:scale-105 hover:rotate-1 ${
                  isVisible[`team-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Photo avec effet magique */}
                <div className="relative mb-6 overflow-hidden rounded-2xl group-hover:scale-105 transition-transform duration-300">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay avec particules */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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

                  {/* Badge d'expérience */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {member.experience}
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-yellow-300 transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-blue-400 font-semibold mb-3 group-hover:text-yellow-400 transition-colors">
                    {member.role}
                  </div>
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
                    {member.specialty}
                  </p>

                  {/* Étoiles de compétence */}
                  <div className="flex justify-center mt-4 space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className="w-4 h-4 text-yellow-400 opacity-0 group-hover:opacity-100 transition-all duration-300"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Couronne pour le chef */}
                {index === 0 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Crown className="w-8 h-8 text-yellow-400 animate-bounce" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
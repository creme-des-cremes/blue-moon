import React, { useState, useEffect } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Crown, Star, Sparkles,
  Facebook, Instagram, Youtube, Twitter, Send,
  Navigation, Globe, Wifi, Car, CreditCard, Users
} from 'lucide-react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState({});
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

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

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Simuler l'envoi du message
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/bluemoondakar',
      color: 'from-blue-600 to-blue-700',
      followers: '12.5K'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/bluemoondakar',
      color: 'from-pink-500 to-purple-600',
      followers: '25.8K'
    },
    {
      name: 'Youtube',
      icon: Youtube,
      url: 'https://youtube.com/bluemoondakar',
      color: 'from-red-600 to-red-700',
      followers: '8.2K'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/bluemoondakar',
      color: 'from-cyan-500 to-blue-600',
      followers: '5.1K'
    }
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      details: ['Rue Wagane Diouf', 'Plateau, Dakar', 'Sénégal'],
      color: 'text-blue-400'
    },
    {
      icon: Phone,
      title: 'Téléphone',
      details: ['+221 33 XXX XXXX', '+221 77 XXX XXXX', 'WhatsApp disponible'],
      color: 'text-green-400'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['contact@bluemoondakar.com', 'reservation@bluemoondakar.com', 'events@bluemoondakar.com'],
      color: 'text-purple-400'
    },
    {
      icon: Clock,
      title: 'Horaires',
      details: ['Lun-Dim: 9h00 - 3h00', 'Service continu', 'Cuisine non-stop'],
      color: 'text-yellow-400'
    }
  ];

  const services = [
    { icon: Wifi, name: 'WiFi Gratuit', description: 'Internet haut débit' },
    { icon: Car, name: 'Parking', description: 'Places sécurisées' },
    { icon: CreditCard, name: 'Paiement', description: 'CB, Mobile Money' },
    { icon: Users, name: 'Groupes', description: 'Espaces privatisés' }
  ];

  return (
    <div className="relative min-h-screen pt-20">
      {/* Hero Section Contact */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden">
        {/* Particules de contact */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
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
                <MapPin className="w-2 h-2 text-blue-400/30" />
              ) : i % 5 === 1 ? (
                <Phone className="w-2 h-2 text-green-400/30" />
              ) : i % 5 === 2 ? (
                <Mail className="w-2 h-2 text-purple-400/30" />
              ) : i % 5 === 3 ? (
                <Star className="w-2 h-2 text-yellow-400/30" />
              ) : (
                <Sparkles className="w-2 h-2 text-pink-400/30" />
              )}
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div 
            id="contact-hero"
            className={`text-center transform transition-all duration-1000 ${
              isVisible['contact-hero'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            {/* Logo contact avec animations */}
            <div className="relative mb-8">
              <div className="relative">
                <MapPin className="w-24 h-24 mx-auto text-blue-400 mb-6 animate-pulse" />
                
                {/* Cercle d'icônes de contact */}
                {[Phone, Mail, Navigation, Globe].map((IconComp, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${i * 90}deg) translateY(-60px)`,
                    }}
                  >
                    <IconComp 
                      className="w-6 h-6 text-yellow-400 animate-bounce"
                      style={{ 
                        animationDelay: `${i * 0.3}s`,
                        animationDuration: '2s'
                      }}
                    />
                  </div>
                ))}
              </div>
              
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Crown className="w-8 h-8 text-yellow-400 animate-bounce" />
              </div>
            </div>

            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
              <span className="gold-text">Contactez-nous</span><br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Blue Moon
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed mb-8">
              Nous sommes là pour vous accompagner ! Contactez-nous pour toute question, 
              réservation ou demande spéciale. Votre satisfaction est notre priorité.
            </p>

            {/* Statistiques de contact */}
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <div className="text-center group">
                <div className="text-3xl font-bold gold-text group-hover:scale-110 transition-transform">24/7</div>
                <div className="text-gray-300">Support Client</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-green-400 group-hover:scale-110 transition-transform"> 1h</div>
                <div className="text-gray-300">Temps de Réponse</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-blue-400 group-hover:scale-110 transition-transform">100%</div>
                <div className="text-gray-300">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Informations de Contact */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-blue-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <div
                  key={index}
                  id={`contact-info-${index}`}
                  className={`group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20 hover:border-yellow-500/40 transform transition-all duration-700 hover:scale-105 hover:-rotate-1 ${
                    isVisible[`contact-info-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Icône */}
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-purple-600 group-hover:from-yellow-500 group-hover:to-orange-500 flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                      <IconComponent className={`w-8 h-8 text-white group-hover:animate-pulse`} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-center mb-4 text-white group-hover:text-yellow-300 transition-colors">
                    {info.title}
                  </h3>
                  
                  <div className="space-y-2">
                    {info.details.map((detail, i) => (
                      <p key={i} className={`text-center text-gray-300 group-hover:text-gray-200 transition-colors ${
                        i === 0 ? 'font-semibold' : ''
                      }`}>
                        {detail}
                      </p>
                    ))}
                  </div>

                  {/* Étoile décorative */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                  </div>

                  {/* Particules au survol */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section Google Maps et Localisation */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div 
            id="maps-section"
            className={`text-center mb-12 transform transition-all duration-1000 ${
              isVisible['maps-section'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4 gold-text">
              Notre Localisation
            </h2>
            <p className="text-lg text-purple-200">
              Trouvez-nous facilement au cœur du Plateau de Dakar
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Carte Google Maps */}
            <div 
              id="google-maps"
              className={`relative transform transition-all duration-1000 ${
                isVisible['google-maps'] ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.4193825149684!2d-17.444076!3d14.693425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec173f4c9e6c58f%3A0x1234567890abcdef!2sPlateau%2C%20Dakar%2C%20Senegal!5e0!3m2!1sen!2sus!4v1633024800000!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl group-hover:scale-105 transition-transform duration-500"
                ></iframe>
                
                {/* Overlay avec informations */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600/90 to-purple-600/90 backdrop-blur-sm text-white px-4 py-3 rounded-xl border border-white/20">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-yellow-400" />
                    <div>
                      <div className="font-bold">Blue Moon Restaurant</div>
                      <div className="text-sm opacity-90">Rue Wagane Diouf, Plateau</div>
                    </div>
                  </div>
                </div>

                {/* Bouton Itinéraire */}
                <div className="absolute bottom-4 right-4">
                  <a
                    href="https://maps.google.com/maps?daddr=14.693425,-17.444076"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    <Navigation className="w-4 h-4" />
                    Itinéraire
                  </a>
                </div>

                {/* Effet de brillance */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl" />
              </div>
            </div>

            {/* Informations détaillées */}
            <div 
              id="location-details"
              className={`space-y-8 transform transition-all duration-1000 delay-300 ${
                isVisible['location-details'] ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
              }`}
            >
              {/* Adresse détaillée */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20">
                <h3 className="text-2xl font-bold text-blue-300 mb-4 flex items-center gap-2">
                  <MapPin className="w-6 h-6" />
                  Adresse Exacte
                </h3>
                <div className="space-y-2 text-gray-300">
                  <p className="text-lg font-semibold text-white">Blue Moon Restaurant</p>
                  <p>Rue Wagane Diouf</p>
                  <p>Quartier du Plateau</p>
                  <p>Dakar, Sénégal</p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-600">
                  <p className="text-sm text-gray-400">
                    📍 Coordonnées GPS: 14.693425, -17.444076
                  </p>
                </div>
              </div>

              {/* Comment nous trouver */}
              <div className="bg-gradient-to-br from-purple-800/30 to-blue-800/30 rounded-2xl p-6 border border-purple-500/20">
                <h3 className="text-xl font-bold text-purple-300 mb-4">
                  Comment nous trouver ?
                </h3>
                <div className="space-y-3 text-gray-300">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>En taxi:</strong> Demandez "Blue Moon, rue Wagane Diouf, Plateau"</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>En voiture:</strong> Parking sécurisé disponible</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p><strong>Transports publics:</strong> Arrêt "Plateau Centre" à 200m</p>
                  </div>
                </div>
              </div>

              {/* Services disponibles */}
              <div className="bg-gradient-to-br from-yellow-800/30 to-orange-800/30 rounded-2xl p-6 border border-yellow-500/20">
                <h3 className="text-xl font-bold text-yellow-300 mb-4">
                  Services Disponibles
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {services.map((service, i) => {
                    const IconComponent = service.icon;
                    return (
                      <div key={i} className="flex items-center gap-3 text-gray-300">
                        <IconComponent className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-white">{service.name}</div>
                          <div className="text-xs">{service.description}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire de Contact */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        <div className="max-w-4xl mx-auto px-4">
          <div 
            id="contact-form"
            className={`transform transition-all duration-1000 ${
              isVisible['contact-form'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4 gold-text">
                Envoyez-nous un Message
              </h2>
              <p className="text-lg text-blue-200">
                Une question ? Une suggestion ? Nous serions ravis de vous entendre !
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20 relative overflow-hidden">
              {/* Effet de succès */}
              {showSuccess && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-sm flex items-center justify-center z-20 rounded-2xl">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto bg-green-500 rounded-full flex items-center justify-center mb-4 animate-pulse">
                      <Send className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Message Envoyé !</h3>
                    <p className="text-gray-300">Nous vous répondrons dans les plus brefs délais.</p>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-blue-300">
                    Nom complet
                  </label>
                  <input 
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-400 focus:outline-none transition-colors"
                    placeholder="Votre nom complet"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-blue-300">
                    Email
                  </label>
                  <input 
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-400 focus:outline-none transition-colors"
                    placeholder="votre@email.com"
                    required
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium mb-2 text-blue-300">
                  Sujet
                </label>
                <input 
                  type="text"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                  className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-400 focus:outline-none transition-colors"
                  placeholder="Sujet de votre message"
                  required
                />
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium mb-2 text-blue-300">
                  Message
                </label>
                <textarea 
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  rows="6"
                  className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-400 focus:outline-none transition-colors resize-none"
                  placeholder="Votre message détaillé..."
                  required
                ></textarea>
              </div>

              <div className="mt-8 text-center">
                <button 
                  type="submit"
                  className="group relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-2xl transform hover:scale-105 transition-all duration-500 overflow-hidden"
                >
                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-1000" />
                  
                  <span className="relative z-10 flex items-center gap-3">
                    <Send className="w-5 h-5 group-hover:animate-bounce" />
                    Envoyer le Message
                    <Sparkles className="w-5 h-5 group-hover:animate-spin" />
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Réseaux Sociaux */}
      <section className="py-16 bg-gradient-to-r from-purple-900 to-blue-900">
        <div className="max-w-6xl mx-auto px-4">
          <div 
            id="social-section"
            className={`text-center mb-12 transform transition-all duration-1000 ${
              isVisible['social-section'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4 gold-text">
              Suivez-nous
            </h2>
            <p className="text-lg text-purple-200">
              Restez connectés pour ne rien manquer de nos actualités !
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`social-${index}`}
                  className={`group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-yellow-500/40 transform transition-all duration-700 hover:scale-105 hover:-rotate-1 text-center ${
                    isVisible[`social-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Icône */}
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${social.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-2xl`}>
                    <IconComponent className="w-8 h-8 text-white group-hover:animate-pulse" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                    {social.name}
                  </h3>
                  
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {social.followers} abonnés
                  </p>

                  {/* Badge "Suivre" */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-white/10 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Suivre →
                    </span>
                  </div>

                  {/* Particules au survol */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    {[...Array(6)].map((_, i) => (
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
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
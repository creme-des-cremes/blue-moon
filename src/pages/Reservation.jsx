import React, { useState, useEffect } from 'react';
import { 
  Users, Calendar, Clock, Crown, Star, Sparkles, 
  Phone, Mail, MapPin, Heart, Award, ChefHat,
  Check, AlertCircle, User, Gift
} from 'lucide-react';

const Reservation = () => {
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
    occasion: '',
    preferredTable: ''
  });
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [selectedPackage, setSelectedPackage] = useState(null);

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

  const timeSlots = [
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', 
    '21:00', '21:30', '22:00', '22:30', '23:00'
  ];

  const occasions = [
    { id: '', name: 'Repas habituel' },
    { id: 'birthday', name: '🎂 Anniversaire' },
    { id: 'anniversary', name: '💕 Anniversaire de mariage' },
    { id: 'business', name: '💼 Repas d\'affaires' },
    { id: 'romantic', name: '🌹 Dîner romantique' },
    { id: 'celebration', name: '🎉 Célébration spéciale' }
  ];

  const tableTypes = [
    { id: '', name: 'Aucune préférence' },
    { id: 'terrace', name: '🌟 Terrasse étoilée' },
    { id: 'vip', name: '👑 Zone VIP' },
    { id: 'intimate', name: '💝 Table intime' },
    { id: 'large', name: '👥 Grande table groupe' },
    { id: 'hookah', name: '🌙 Espace Hookah' }
  ];

  const packages = [
    {
      id: 'romantic',
      name: 'Package Romantique',
      price: '15000 FCFA',
      description: 'Dîner aux chandelles avec vue panoramique',
      includes: ['Table VIP réservée', 'Bouquet de roses', 'Champagne offert', 'Dessert surprise'],
      color: 'from-pink-500 to-red-500',
      icon: Heart
    },
    {
      id: 'birthday',
      name: 'Package Anniversaire',
      price: '12000 FCFA',
      description: 'Célébrez votre anniversaire en grand !',
      includes: ['Gâteau personnalisé', 'Décoration de table', 'Animation musicale', 'Photos souvenirs'],
      color: 'from-yellow-500 to-orange-500',
      icon: Gift
    },
    {
      id: 'business',
      name: 'Package Affaires',
      price: '18000 FCFA',
      description: 'Environnement professionnel et discret',
      includes: ['Salon privé', 'WiFi premium', 'Service prioritaire', 'Menu dégustation'],
      color: 'from-blue-500 to-indigo-500',
      icon: Award
    },
    {
      id: 'group',
      name: 'Package Groupe',
      price: '8000 FCFA/pers',
      description: 'Idéal pour les groupes de 8+ personnes',
      includes: ['Menu groupe', 'Espace privatisé', 'Animation karaoke', 'Cocktail de bienvenue'],
      color: 'from-green-500 to-emerald-500',
      icon: Users
    }
  ];

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) errors.name = 'Le nom est requis';
    if (!formData.phone.trim()) errors.phone = 'Le téléphone est requis';
    if (!formData.email.trim()) errors.email = 'L\'email est requis';
    if (!formData.date) errors.date = 'La date est requise';
    if (!formData.time) errors.time = 'L\'heure est requise';
    
    // Vérifier que la date n'est pas dans le passé
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      errors.date = 'La date ne peut pas être dans le passé';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setShowConfirmation(true);
      // Ici vous ajouteriez l'API call pour sauvegarder la réservation
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="relative min-h-screen pt-20">
      {/* Hero Section Réservation */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 overflow-hidden">
        {/* Particules de réservation */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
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
              {i % 4 === 0 ? (
                <Users className="w-2 h-2 text-blue-400/30" />
              ) : i % 4 === 1 ? (
                <Calendar className="w-2 h-2 text-purple-400/30" />
              ) : i % 4 === 2 ? (
                <Crown className="w-2 h-2 text-yellow-400/30" />
              ) : (
                <Star className="w-2 h-2 text-pink-400/30" />
              )}
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div 
            id="reservation-hero"
            className={`text-center transform transition-all duration-1000 ${
              isVisible['reservation-hero'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            {/* Logo réservation avec animations */}
            <div className="relative mb-8">
              <div className="relative">
                <Users className="w-24 h-24 mx-auto text-blue-400 mb-6 animate-pulse" />
                
                {/* Cercle d'étoiles tournantes */}
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-50px)`,
                    }}
                  >
                    <Star 
                      className="w-3 h-3 text-yellow-400 animate-pulse"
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
              <span className="gold-text">Réservation</span><br />
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Blue Moon
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed mb-8">
              Réservez votre table pour une expérience culinaire exceptionnelle. 
              Chaque moment chez Blue Moon devient un souvenir précieux.
            </p>

            {/* Avantages de la réservation */}
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <div className="flex items-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 px-4 py-2 rounded-full border border-blue-400/30">
                <Crown className="w-5 h-5 mr-2 text-yellow-400" />
                <span className="text-blue-100">Service VIP</span>
              </div>
              <div className="flex items-center bg-gradient-to-r from-purple-600/20 to-pink-600/20 px-4 py-2 rounded-full border border-purple-400/30">
                <ChefHat className="w-5 h-5 mr-2 text-pink-400" />
                <span className="text-purple-100">Menu Personnalisé</span>
              </div>
              <div className="flex items-center bg-gradient-to-r from-pink-600/20 to-red-600/20 px-4 py-2 rounded-full border border-pink-400/30">
                <Heart className="w-5 h-5 mr-2 text-red-400" />
                <span className="text-pink-100">Ambiance Magique</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Spéciaux */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-blue-900">
        <div className="max-w-7xl mx-auto px-4">
          <div 
            id="packages-section"
            className={`text-center mb-12 transform transition-all duration-1000 ${
              isVisible['packages-section'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4 gold-text">
              Packages Spéciaux
            </h2>
            <p className="text-lg text-blue-200">
              Découvrez nos offres exclusives pour rendre votre soirée inoubliable
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, index) => {
              const IconComponent = pkg.icon;
              const isSelected = selectedPackage === pkg.id;
              
              return (
                <div
                  key={pkg.id}
                  id={`package-${index}`}
                  className={`group relative cursor-pointer transform transition-all duration-500 hover:scale-105 ${
                    isVisible[`package-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                  } ${
                    isSelected ? 'scale-105 shadow-2xl' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => setSelectedPackage(isSelected ? null : pkg.id)}
                >
                  <div className={`bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 ${
                    isSelected 
                      ? 'border-yellow-400/60 bg-gradient-to-br from-yellow-500/10 to-orange-500/10' 
                      : 'border-blue-500/20 hover:border-purple-500/40'
                  }`}>
                    {/* Header du package */}
                    <div className="text-center mb-6">
                      <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
                      <div className="text-2xl font-bold gold-text">{pkg.price}</div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-center mb-6 leading-relaxed">
                      {pkg.description}
                    </p>

                    {/* Inclusions */}
                    <div className="space-y-3">
                      {pkg.includes.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex-shrink-0"></div>
                          <span className="text-gray-300 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Badge sélectionné */}
                    {isSelected && (
                      <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-2 rounded-full animate-pulse">
                        <Check className="w-4 h-4" />
                      </div>
                    )}

                    {/* Effet de brillance */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-2xl" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formulaire de Réservation */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900">
        <div className="max-w-4xl mx-auto px-4">
          <div 
            id="form-section"
            className={`transform transition-all duration-1000 ${
              isVisible['form-section'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4 gold-text">
                Formulaire de Réservation
              </h2>
              <p className="text-lg text-purple-200">
                Remplissez ce formulaire pour réserver votre table
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
              {/* Package sélectionné */}
              {selectedPackage && (
                <div className="mb-8 p-4 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-xl border border-yellow-400/30">
                  <div className="flex items-center gap-3">
                    <Crown className="w-6 h-6 text-yellow-400" />
                    <div>
                      <div className="text-white font-bold">
                        Package sélectionné: {packages.find(p => p.id === selectedPackage)?.name}
                      </div>
                      <div className="text-yellow-300 text-sm">
                        {packages.find(p => p.id === selectedPackage)?.price}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                {/* Informations personnelles */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-blue-300 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Informations Personnelles
                  </h3>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-blue-300">
                      Nom complet *
                    </label>
                    <input 
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg border transition-colors focus:outline-none ${
                        formErrors.name ? 'border-red-500' : 'border-slate-600 focus:border-blue-400'
                      }`}
                      placeholder="Votre nom complet"
                    />
                    {formErrors.name && (
                      <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-blue-300">
                      Téléphone *
                    </label>
                    <input 
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg border transition-colors focus:outline-none ${
                        formErrors.phone ? 'border-red-500' : 'border-slate-600 focus:border-blue-400'
                      }`}
                      placeholder="+221 XX XXX XXXX"
                    />
                    {formErrors.phone && (
                      <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {formErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-blue-300">
                      Email *
                    </label>
                    <input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg border transition-colors focus:outline-none ${
                        formErrors.email ? 'border-red-500' : 'border-slate-600 focus:border-blue-400'
                      }`}
                      placeholder="votre@email.com"
                    />
                    {formErrors.email && (
                      <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Détails de la réservation */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-purple-300 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Détails de la Réservation
                  </h3>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-purple-300">
                      Date *
                    </label>
                    <input 
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg border transition-colors focus:outline-none ${
                        formErrors.date ? 'border-red-500' : 'border-slate-600 focus:border-purple-400'
                      }`}
                    />
                    {formErrors.date && (
                      <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {formErrors.date}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-purple-300">
                      Heure *
                    </label>
                    <select 
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg border transition-colors focus:outline-none ${
                        formErrors.time ? 'border-red-500' : 'border-slate-600 focus:border-purple-400'
                      }`}
                    >
                      <option value="">Choisir une heure</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                    {formErrors.time && (
                      <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {formErrors.time}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-purple-300">
                      Nombre de personnes
                    </label>
                    <select 
                      value={formData.guests}
                      onChange={(e) => handleInputChange('guests', e.target.value)}
                      className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-purple-400 focus:outline-none"
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'personne' : 'personnes'}</option>
                      ))}
                      <option value="12+">12+ personnes</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Préférences supplémentaires */}
              <div className="mt-8 space-y-6">
                <h3 className="text-xl font-bold text-yellow-300 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Préférences & Occasion
                </h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-yellow-300">
                      Occasion spéciale
                    </label>
                    <select 
                      value={formData.occasion}
                      onChange={(e) => handleInputChange('occasion', e.target.value)}
                      className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-yellow-400 focus:outline-none"
                    >
                      {occasions.map(occasion => (
                        <option key={occasion.id} value={occasion.id}>{occasion.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-yellow-300">
                      Type de table préféré
                    </label>
                    <select 
                      value={formData.preferredTable}
                      onChange={(e) => handleInputChange('preferredTable', e.target.value)}
                      className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-yellow-400 focus:outline-none"
                    >
                      {tableTypes.map(table => (
                        <option key={table.id} value={table.id}>{table.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-yellow-300">
                    Demandes spéciales
                  </label>
                  <textarea 
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                    rows="4"
                    className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-yellow-400 focus:outline-none resize-none"
                    placeholder="Allergies alimentaires, demandes particulières, musique préférée, décoration spéciale..."
                  />
                </div>
              </div>

              {/* Bouton de soumission */}
              <div className="mt-8 text-center">
                <button 
                  type="submit"
                  className="group relative bg-gradient-to-r from-blue-600 via-purple-600 to-yellow-600 hover:from-yellow-600 hover:via-purple-600 hover:to-blue-600 text-white px-12 py-4 rounded-full text-xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-500 overflow-hidden"
                >
                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:-translate-x-full transition-transform duration-1000" />
                  
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    <Crown className="w-6 h-6 group-hover:animate-bounce" />
                    Confirmer la Réservation
                    <Sparkles className="w-6 h-6 group-hover:animate-spin" />
                  </span>
                </button>
              </div>

              {/* Informations de contact */}
              <div className="mt-8 text-center p-4 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-500/20">
                <p className="text-gray-300 mb-4">
                  Pour des groupes de plus de 12 personnes ou des demandes spéciales, contactez-nous directement
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <a href="tel:+221XXXXXXXXX" className="flex items-center gap-2 text-blue-300 hover:text-blue-200 transition-colors">
                    <Phone className="w-5 h-5" />
                    +221 XX XXX XXXX
                  </a>
                  <a href="mailto:reservation@bluemoondakar.com" className="flex items-center gap-2 text-purple-300 hover:text-purple-200 transition-colors">
                    <Mail className="w-5 h-5" />
                    reservation@bluemoondakar.com
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Modal de Confirmation */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-2xl w-full border border-yellow-400/30 shadow-2xl">
            <div className="text-center">
              {/* Animation de succès */}
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse">
                  <Check className="w-10 h-10 text-white" />
                </div>
                {/* Particules de célébration */}
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-60px)`,
                    }}
                  >
                    <Star 
                      className="w-4 h-4 text-yellow-400 animate-bounce"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  </div>
                ))}
              </div>

              <h3 className="text-3xl font-bold text-white mb-4 font-playfair gold-text">
                Réservation Confirmée !
              </h3>
              
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Merci <strong className="text-blue-400">{formData.name}</strong> ! 
                Votre réservation pour <strong className="text-purple-400">{formData.guests} {parseInt(formData.guests) > 1 ? 'personnes' : 'personne'}</strong> 
                le <strong className="text-yellow-400">{new Date(formData.date).toLocaleDateString('fr-FR')}</strong> 
                à <strong className="text-green-400">{formData.time}</strong> a été confirmée.
              </p>

              <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-4 mb-6 border border-blue-500/20">
                <p className="text-gray-300 text-sm">
                  Un email de confirmation a été envoyé à <strong>{formData.email}</strong>. 
                  Vous recevrez également un SMS de rappel 24h avant votre réservation.
                </p>
              </div>

              <button 
                onClick={() => {
                  setShowConfirmation(false);
                  setFormData({
                    name: '', phone: '', email: '', date: '', time: '', 
                    guests: '2', specialRequests: '', occasion: '', preferredTable: ''
                  });
                  setSelectedPackage(null);
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Nouvelle Réservation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reservation;
import React, { useState, useEffect } from 'react';
import { 
  ChefHat, Star, Crown, Sparkles, Award, Heart, 
  Coffee, Wine, Utensils, Pizza, Fish, Beef
} from 'lucide-react';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('signatures');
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

  const categories = [
    { id: 'signatures', name: 'Signatures Blue Moon', icon: Crown, color: 'from-yellow-500 to-orange-500' },
    { id: 'senegalais', name: 'Spécialités Sénégalaises', icon: Award, color: 'from-green-500 to-emerald-500' },
    { id: 'pizzas', name: 'Pizzas Artisanales', icon: Pizza, color: 'from-red-500 to-pink-500' },
    { id: 'grillades', name: 'Grillades & Viandes', icon: Beef, color: 'from-orange-500 to-red-500' },
    { id: 'poissons', name: 'Poissons & Fruits de Mer', icon: Fish, color: 'from-blue-500 to-cyan-500' },
    { id: 'boissons', name: 'Boissons & Cocktails', icon: Wine, color: 'from-purple-500 to-indigo-500' }
  ];

  const menuItems = {
    signatures: [
      {
        name: "Thiéboudienne Royal Blue Moon",
        price: "5500 FCFA",
        description: "Notre version revisitée du plat national : riz parfumé, poisson noble, légumes de saison, sauce tomate aux épices secrètes",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        specialty: true,
        chef: true
      },
      {
        name: "Pizza Blue Moon Signature",
        price: "4200 FCFA",
        description: "Pâte artisanale, fruits de mer frais du jour, mozzarella di bufala, sauce tomate maison, roquette",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
        specialty: true
      },
      {
        name: "Mafé d'Agneau aux Noix de Cajou",
        price: "4800 FCFA",
        description: "Agneau mijoté dans une sauce onctueuse aux arachides et noix de cajou, accompagné de riz basmati",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
        chef: true
      }
    ],
    senegalais: [
      {
        name: "Thiéboudienne Traditionnel",
        price: "4500 FCFA",
        description: "Riz au poisson, légumes et sauce tomate, préparé selon la tradition familiale",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop"
      },
      {
        name: "Yassa Poulet",
        price: "3800 FCFA",
        description: "Poulet mariné aux oignons et citron, accompagné de riz blanc",
        image: "https://images.unsplash.com/photo-1598515213692-d1b01c769c04?w=400&h=300&fit=crop"
      },
      {
        name: "Caldou de Poisson",
        price: "4200 FCFA",
        description: "Poisson blanc sauce à l'huile rouge et légumes locaux",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop"
      },
      
      {
        name: "Mafé de Bœuf",
        price: "4000 FCFA",
        description: "Bœuf mijoté dans une riche sauce aux arachides",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop"
      },
      {
        name: "Dibi d'Agneau Grillé",
        price: "5200 FCFA",
        description: "Agneau grillé aux épices, sauce moutarde et oignons confits",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop"
      },
      {
        name: "Domoda aux Légumes",
        price: "3200 FCFA",
        description: "Ragoût de légumes dans une sauce tomate épicée",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop"
      }
    ],
    pizzas: [
      {
        name: "Pizza Dakaroise",
        price: "3500 FCFA",
        description: "Poulet yassa, oignons caramélisés, mozzarella, sauce tomate épicée",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        specialty: true
      },
      {
        name: "Pizza Fruits de Mer",
        price: "4000 FCFA",
        description: "Crevettes, calamars, moules, mozzarella, ail et persil",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop"
      },
      {
        name: "Pizza Margherita Royale",
        price: "3200 FCFA",
        description: "Mozzarella di bufala, tomates San Marzano, basilic frais",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop"
      },
      {
        name: "Pizza Végétarienne Africaine",
        price: "3800 FCFA",
        description: "Légumes grillés, fromage de chèvre, aubergines, courgettes",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop"
      },
      {
        name: "Pizza Carnivore",
        price: "4200 FCFA",
        description: "Bœuf, agneau, merguez, chorizo, mozzarella",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop"
      }
    ],
    grillades: [
      {
        name: "Côte de Bœuf Grillée",
        price: "6500 FCFA",
        description: "Côte de bœuf maturée, sauce au poivre vert, pommes sautées",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
        chef: true
      },
      {
        name: "Brochettes d'Agneau",
        price: "4800 FCFA",
        description: "Agneau mariné aux herbes, légumes grillés, riz pilaf",
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop"
      },
      {
        name: "Côte de Porc BBQ",
        price: "4500 FCFA",
        description: "Côte grillée, sauce barbecue maison, salade de chou",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop"
      },
      {
        name: "Poulet Braisé aux Épices",
        price: "3800 FCFA",
        description: "Poulet entier aux épices locales, accompagnement au choix",
        image: "https://images.unsplash.com/photo-1598515213692-d1b01c769c04?w=400&h=300&fit=crop"
      }
    ],
    poissons: [
      {
        name: "Poisson Braisé du Jour",
        price: "5000 FCFA",
        description: "Poisson frais grillé, légumes sautés, riz au gingembre",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop",
        specialty: true
      },
      {
        name: "Plateau de Fruits de Mer",
        price: "7500 FCFA",
        description: "Langoustes, crevettes géantes, huîtres, accompagnements",
        image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&h=300&fit=crop",
        chef: true
      },
      {
        name: "Thiof Grillé",
        price: "5500 FCFA",
        description: "Poisson national grillé, sauce chermoula, légumes de saison",
        image: "https://images.unsplash.com/photo-1544727150-6e4d999de2a9?w=400&h=300&fit=crop"
      },
      {
        name: "Crevettes à l'Ail",
        price: "4200 FCFA",
        description: "Grosses crevettes sautées à l'ail et persil, riz basmati",
        image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400&h=300&fit=crop"
      }
    ],
    boissons: [
      {
        name: "Cocktail Blue Moon",
        price: "2500 FCFA",
        description: "Rhum bleu, curaçao, ananas, eau pétillante",
        image: "https://images.unsplash.com/photo-1571104508999-893933ded431?w=400&h=300&fit=crop",
        specialty: true
      },
      {
        name: "Dakar Sunset",
        price: "2200 FCFA",
        description: "Vodka, mangue, passion, grenadine",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop"
      },
      {
        name: "Bissap Royal",
        price: "1500 FCFA",
        description: "Bissap maison, menthe fraîche, citron vert",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d338?w=400&h=300&fit=crop"
      },
      {
        name: "Jus de Baobab Frais",
        price: "1200 FCFA",
        description: "Jus de baobab naturel, miel, gingembre",
        image: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=400&h=300&fit=crop"
      },
      {
        name: "Café Touba Authentique",
        price: "800 FCFA",
        description: "Café traditionnel sénégalais aux épices",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop"
      }
    ]
  };

  const currentItems = menuItems[activeCategory] || [];

  return (
    <div className="relative min-h-screen pt-20">
      {/* Hero Section Menu */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-yellow-900 overflow-hidden">
        {/* Particules culinaires flottantes */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              {i % 4 === 0 ? (
                <ChefHat className="w-3 h-3 text-yellow-400/20" />
              ) : i % 4 === 1 ? (
                <Utensils className="w-3 h-3 text-blue-400/20" />
              ) : i % 4 === 2 ? (
                <Star className="w-2 h-2 text-yellow-400/30" />
              ) : (
                <Crown className="w-2 h-2 text-orange-400/30" />
              )}
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div 
            id="menu-hero"
            className={`text-center transform transition-all duration-1000 ${
              isVisible['menu-hero'] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}
          >
            {/* Logo culinaire */}
            <div className="relative mb-8">
              <div className="relative">
                <ChefHat className="w-24 h-24 mx-auto text-yellow-400 mb-6 animate-pulse" />
                {/* Étoiles autour du chef hat */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-50px)`,
                    }}
                  >
                    <Star 
                      className="w-4 h-4 text-blue-400 animate-spin"
                      style={{ animationDelay: `${i * 0.3}s`, animationDuration: '4s' }}
                    />
                  </div>
                ))}
              </div>
              
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Crown className="w-8 h-8 text-orange-400 animate-bounce" />
              </div>
            </div>

            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
              <span className="gold-text">Notre Carte</span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-200 max-w-4xl mx-auto leading-relaxed mb-8">
              Découvrez une symphonie de saveurs où tradition sénégalaise et cuisine internationale 
              s'harmonisent dans chaque assiette
            </p>

            {/* Awards culinaires */}
            <div className="flex justify-center space-x-8 mb-8">
              <div className="text-center group">
                <Award className="w-8 h-8 mx-auto text-yellow-400 mb-2 group-hover:animate-spin" />
                <span className="text-sm text-gray-300">Chef Récompensé</span>
              </div>
              <div className="text-center group">
                <Heart className="w-8 h-8 mx-auto text-red-400 mb-2 group-hover:animate-pulse" />
                <span className="text-sm text-gray-300">Fait Maison</span>
              </div>
              <div className="text-center group">
                <Sparkles className="w-8 h-8 mx-auto text-blue-400 mb-2 group-hover:animate-bounce" />
                <span className="text-sm text-gray-300">Ingrédients Frais</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation des catégories */}
      <section className="sticky top-20 z-30 bg-gradient-to-r from-slate-900/95 via-blue-900/95 to-slate-900/95 backdrop-blur-md border-b border-blue-500/20 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              const isActive = activeCategory === category.id;
              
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
                  {/* Effet magique au survol */}
                  <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r ${category.color} ${isActive ? 'opacity-20' : 'opacity-10'}`} />
                  
                  <IconComponent className="w-5 h-5 relative z-10 group-hover:animate-pulse" />
                  <span className="relative z-10 text-sm md:text-base">{category.name}</span>

                  {/* Particules pour catégorie active */}
                  {isActive && (
                    <>
                      <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-yellow-400 animate-spin" />
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full animate-ping" />
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grille des plats */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentItems.map((item, index) => (
              <div
                key={index}
                id={`item-${activeCategory}-${index}`}
                className={`group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-500/20 hover:border-yellow-500/40 transform transition-all duration-700 hover:scale-105 hover:-rotate-1 shadow-2xl hover:shadow-3xl ${
                  isVisible[`item-${activeCategory}-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image du plat avec effets */}
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay avec particules */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {[...Array(8)].map((_, i) => (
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

                  {/* Prix avec effet doré */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {item.price}
                  </div>

                  {/* Badges spéciaux */}
                  <div className="absolute top-4 left-4 space-y-2">
                    {item.specialty && (
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <Crown className="w-3 h-3" />
                        Spécialité
                      </div>
                    )}
                    {item.chef && (
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                        <ChefHat className="w-3 h-3" />
                        Chef's Choice
                      </div>
                    )}
                  </div>

                  {/* Effet de brillance */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow-300 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors leading-relaxed">
                    {item.description}
                  </p>

                  {/* Étoiles de qualité */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i}
                          className="w-4 h-4 text-yellow-400 opacity-0 group-hover:opacity-100 transition-all duration-300"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                    
                    {/* Bouton commander */}
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-yellow-500 hover:to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold transform hover:scale-105 transition-all duration-300 opacity-0 group-hover:opacity-100">
                      Commander
                    </button>
                  </div>
                </div>

                {/* Particules magiques au survol */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  {[...Array(6)].map((_, i) => (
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

          {/* Message si pas d'éléments */}
          {currentItems.length === 0 && (
            <div className="text-center py-16">
              <ChefHat className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-xl text-gray-400">
                Cette section du menu arrive bientôt...
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Section Information Supplémentaire */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group">
              <Coffee className="w-12 h-12 mx-auto text-yellow-400 mb-4 group-hover:animate-bounce" />
              <h3 className="text-xl font-bold text-white mb-2">Service Continu</h3>
              <p className="text-gray-300">Cuisine ouverte 7j/7 de 9h à 3h</p>
            </div>
            
            <div className="group">
              <Heart className="w-12 h-12 mx-auto text-red-400 mb-4 group-hover:animate-pulse" />
              <h3 className="text-xl font-bold text-white mb-2">Fait Maison</h3>
              <p className="text-gray-300">Tous nos plats sont préparés sur place</p>
            </div>
            
            <div className="group">
              <Award className="w-12 h-12 mx-auto text-green-400 mb-4 group-hover:animate-spin" />
              <h3 className="text-xl font-bold text-white mb-2">Ingrédients Frais</h3>
              <p className="text-gray-300">Sélection quotidienne des meilleurs produits</p>
            </div>
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-2xl border border-yellow-500/20">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">
              Allergènes & Régimes Spéciaux
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Nous proposons des options végétariennes, sans gluten et halal. 
              N'hésitez pas à informer notre équipe de vos restrictions alimentaires. 
              Tous nos plats peuvent être adaptés selon vos besoins.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;
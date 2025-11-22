import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, MessageCircle, Calendar, User, Settings, Bell, Phone, Mail, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [language, setLanguage] = useState('fr'); // fr, ar, ma
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showChatbot, setShowChatbot] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  // Mock data
  const categories = [
    { id: 'all', name: { fr: 'Tous les services', ar: 'جميع الخدمات', ma: 'جميع الخدمات' } },
    { id: 'plumber', name: { fr: 'Plombier', ar: 'سباك', ma: 'السباك' } },
    { id: 'electrician', name: { fr: 'Électricien', ar: 'كهربائي', ma: 'الكهربائي' } },
    { id: 'cleaner', name: { fr: 'Ménage', ar: 'تنظيف', ma: 'التنظيف' } },
    { id: 'babysitter', name: { fr: 'Babysitter', ar: 'جليس أطفال', ma: 'الجليس' } },
    { id: 'artisan', name: { fr: 'Artisan', ar: 'حرفي', ma: 'الحرفي' } }
  ];

  const workers = [
    {
      id: 1,
      name: 'Ahmed Benali',
      category: 'plumber',
      rating: 4.8,
      reviews: 127,
      price: 150,
      location: 'Casablanca',
      availability: 'Available today',
      image: 'https://placehold.co/100x100?text=AB',
      languages: ['fr', 'ar', 'ma']
    },
    {
      id: 2,
      name: 'Fatima Zahra',
      category: 'cleaner',
      rating: 4.9,
      reviews: 89,
      price: 120,
      location: 'Rabat',
      availability: 'Available tomorrow',
      image: 'https://placehold.co/100x100?text=FZ',
      languages: ['fr', 'ma']
    },
    {
      id: 3,
      name: 'Youssef El Amrani',
      category: 'electrician',
      rating: 4.7,
      reviews: 203,
      price: 180,
      location: 'Marrakech',
      availability: 'Available in 2 days',
      image: 'https://placehold.co/100x100?text=YE',
      languages: ['fr', 'ar']
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;
    
    const userMessage = { id: Date.now(), text: newMessage, sender: 'user' };
    setChatMessages([...chatMessages, userMessage]);
    setNewMessage('');
    
    // Simulate AI response
    setTimeout(() => {
      const responses = {
        fr: "Merci pour votre message! Comment puis-je vous aider aujourd'hui?",
        ar: "شكرًا لرسالتك! كيف يمكنني مساعدتك اليوم؟",
        ma: "شكرا على رسالتك! كيف نقدرو نعاونك اليوم؟"
      };
      const aiMessage = { 
        id: Date.now() + 1, 
        text: responses[language], 
        sender: 'ai' 
      };
      setChatMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const translate = (text) => {
    const translations = {
      'search_placeholder': {
        fr: 'Rechercher un service...',
        ar: 'ابحث عن خدمة...',
        ma: 'دور على خدمة...'
      },
      'book_now': {
        fr: 'Réserver maintenant',
        ar: 'احجز الآن',
        ma: 'حجز دابا'
      },
      'reviews': {
        fr: 'avis',
        ar: 'تقييمات',
        ma: 'تقيمات'
      },
      'available': {
        fr: 'Disponible',
        ar: 'متاح',
        ma: 'متاح'
      },
      'per_hour': {
        fr: 'DH/heure',
        ar: 'درهم/ساعة',
        ma: 'درهم/ساعة'
      }
    };
    return translations[text]?.[language] || translations[text]?.fr || text;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <h1 className="text-xl font-bold text-gray-800">MarocServices</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-gray-100 rounded-full px-3 py-1 text-sm focus:outline-none"
            >
              <option value="fr">FR</option>
              <option value="ar">AR</option>
              <option value="ma">MA</option>
            </select>
            
            <button 
              onClick={() => setShowChatbot(!showChatbot)}
              className="relative p-2 text-gray-600 hover:text-blue-600"
            >
              <MessageCircle size={24} />
              {chatMessages.length > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
            
            <button className="p-2 text-gray-600 hover:text-blue-600">
              <Bell size={24} />
            </button>
            
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <User size={20} className="text-gray-600" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder={translate('search_placeholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="w-full md:w-auto">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name[language]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button 
            className={`px-4 py-2 font-medium ${activeTab === 'search' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('search')}
          >
            Trouver un service
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeTab === 'bookings' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('bookings')}
          >
            Mes réservations
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeTab === 'profile' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
            onClick={() => setActiveTab('profile')}
          >
            Mon profil
          </button>
        </div>

        {/* Worker Listings */}
        {activeTab === 'search' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workers.map(worker => (
              <div key={worker.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-5">
                  <div className="flex items-center mb-4">
                    <img 
                      src={worker.image} 
                      alt={worker.name} 
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="ml-4">
                      <h3 className="font-bold text-lg">{worker.name}</h3>
                      <div className="flex items-center mt-1">
                        <MapPin size={16} className="text-gray-500 mr-1" />
                        <span className="text-gray-600">{worker.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Star className="text-yellow-400 fill-current" size={18} />
                      <span className="ml-1 font-medium">{worker.rating}</span>
                      <span className="text-gray-500 ml-2">({worker.reviews} {translate('reviews')})</span>
                    </div>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      {translate('available')}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">{worker.price}</span>
                      <span className="text-gray-500 ml-1">{translate('per_hour')}</span>
                    </div>
                    <span className="text-sm text-gray-500">{worker.availability}</span>
                  </div>
                  
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    {translate('book_now')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Mes réservations à venir</h2>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4 flex items-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                  <CheckCircle className="text-green-500" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">Plombier - Ahmed Benali</h3>
                  <div className="flex items-center text-gray-600 mt-1">
                    <Calendar className="mr-2" size={16} />
                    <span>15 Juin 2023 à 14:00</span>
                  </div>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin className="mr-2" size={16} />
                    <span>Casablanca</span>
                  </div>
                </div>
                <button className="text-blue-600 font-medium">Détails</button>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4 flex items-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                  <Clock className="text-yellow-500" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">Ménage - Fatima Zahra</h3>
                  <div className="flex items-center text-gray-600 mt-1">
                    <Calendar className="mr-2" size={16} />
                    <span>18 Juin 2023 à 10:00</span>
                  </div>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin className="mr-2" size={16} />
                    <span>Rabat</span>
                  </div>
                </div>
                <button className="text-blue-600 font-medium">Détails</button>
              </div>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-6">Mon profil</h2>
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 mb-6 md:mb-0 md:pr-6">
                <div className="bg-gray-200 rounded-full w-32 h-32 mx-auto md:mx-0 mb-4"></div>
                <div className="text-center md:text-left">
                  <h3 className="text-lg font-bold">Karim Alaoui</h3>
                  <p className="text-gray-600">Client</p>
                </div>
              </div>
              <div className="md:w-2/3">
                <div className="space-y-4">
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <User className="text-gray-500 mr-3" size={20} />
                    <span>karim.alaoui@example.com</span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Phone className="text-gray-500 mr-3" size={20} />
                    <span>+212 6 12 34 56 78</span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Mail className="text-gray-500 mr-3" size={20} />
                    <span>Préférences de notification</span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Settings className="text-gray-500 mr-3" size={20} />
                    <span>Paramètres du compte</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Chatbot */}
      {showChatbot && (
        <div className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-xl shadow-lg flex flex-col z-50">
          <div className="bg-blue-600 text-white p-4 rounded-t-xl flex justify-between items-center">
            <h3 className="font-bold">Assistant IA</h3>
            <button 
              onClick={() => setShowChatbot(false)}
              className="text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            {chatMessages.map(message => (
              <div 
                key={message.id} 
                className={`mb-3 ${message.sender === 'user' ? 'text-right' : 'text-left'}`}
              >
                <div 
                  className={`inline-block px-4 py-2 rounded-lg ${
                    message.sender === 'user' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-white text-gray-800 border'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t flex">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Tapez votre message..."
              className="flex-1 px-3 py-2 border rounded-l-lg focus:outline-none"
            />
            <button 
              onClick={handleSendMessage}
              className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700"
            >
              Envoyer
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="font-bold">M</span>
                </div>
                <span className="text-xl font-bold">MarocServices</span>
              </div>
              <p className="text-gray-400 max-w-md">
                Plateforme de mise en relation entre professionnels et clients au Maroc.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Liens utiles</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">À propos</a></li>
                <li><a href="#" className="hover:text-white">Comment ça marche</a></li>
                <li><a href="#" className="hover:text-white">Confiance & Sécurité</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
            © {new Date().getFullYear()} MarocServices. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
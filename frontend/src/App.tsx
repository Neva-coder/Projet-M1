import { useState, useEffect } from 'react';
import { 
  Home, History, Settings, User, Activity, Dumbbell, 
  Heart, Clock, TrendingUp, Ruler, LogIn, Mail, Lock, LogOut 
} from 'lucide-react';

// Tes futurs composants
import LiveAnalysis from './components/analyse';
import SessionHistory from './components/history';
import SettingsProfile from './components/setting';

export default function App() {
  // 1. ÉTAT DE CONNEXION (L'interrupteur)
  const [user, setUser] = useState<any>(null);
  
  // 2. NAVIGATION DU DASHBOARD
  const [currentView, setCurrentView] = useState<'dashboard' | 'live-analysis' | 'history' | 'settings'>('dashboard');

  // 3. MODE SOMBRE
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Appliquer le mode sombre au document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // 4. ÉTATS DU FORMULAIRE
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  // FONCTION DE CONNEXION (Lien avec Node.js)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Vérification...');
    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (data.success) {
        setUser(data.user); // On fait entrer l'utilisateur
        setMessage('');
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Le serveur ne répond pas.");
    }
  };

  // --- VUE 1 : LOGIN (Si personne n'est connecté) ---
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
              <Activity className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">ISPM Metro-Bio</h1>
            <p className="text-slate-500">Connectez-vous pour l'analyse</p>
          </div>

          {message && (
            <div className={`p-3 rounded-lg mb-4 text-center text-sm ${message.includes('Vérification') ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
              <input 
                type="email" placeholder="Email ISPM" 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={email} onChange={(e) => setEmail(e.target.value)} required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
              <input 
                type="password" placeholder="Mot de passe" 
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                value={password} onChange={(e) => setPassword(e.target.value)} required
              />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95">
              Démarrer la session
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- VUE 2 : DASHBOARD (Si connecté) ---
  const analysisCards = [
    { id: 1, title: "Analyse Posturale", subtitle: "Ergonomie", desc: "Optimisez votre posture au bureau", icon: Activity, color: "from-blue-500 to-indigo-600" },
    { id: 2, title: "Analyse Sportive", subtitle: "Mouvements", desc: "Analysez vos flexions et angles", icon: Dumbbell, color: "from-emerald-500 to-teal-600" },
    { id: 3, title: "Suivi Kiné", subtitle: "Thérapie", desc: "Mesures articulaires spécifiques", icon: Heart, color: "from-rose-500 to-pink-600" }
  ];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* Navbar Style Facebook */}
      <nav className={`fixed top-0 left-0 right-0 z-50 px-6 h-16 flex items-center justify-between transition-colors duration-300 ${darkMode ? 'bg-slate-800 border-b border-slate-700' : 'bg-white border-b border-slate-200'}`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Activity className="text-white" size={18} />
          </div>
          <span className={`font-bold hidden md:block ${darkMode ? 'text-white' : 'text-slate-800'}`}>METRO-BIO</span>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition-all duration-300 relative group ${
              currentView === 'dashboard'
                ? 'text-indigo-600 bg-gradient-to-b from-indigo-50 to-indigo-100 shadow-sm'
                : darkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            <Home size={22} className="transition-transform group-hover:scale-110" />
            <span className="text-[10px] font-medium mt-1">Accueil</span>
            {currentView === 'dashboard' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-indigo-600 rounded-full"></div>
            )}
          </button>

          <button
            onClick={() => setCurrentView('history')}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition-all duration-300 relative group ${
              currentView === 'history'
                ? 'text-indigo-600 bg-gradient-to-b from-indigo-50 to-indigo-100 shadow-sm'
                : darkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            <History size={22} className="transition-transform group-hover:scale-110" />
            <span className="text-[10px] font-medium mt-1">Historique</span>
            {currentView === 'history' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-indigo-600 rounded-full"></div>
            )}
          </button>

          {/* NOUVEAU BOUTON PARAMÈTRES */}
          <button
            onClick={() => setCurrentView('settings')}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition-all duration-300 relative group ${
              currentView === 'settings'
                ? 'text-indigo-600 bg-gradient-to-b from-indigo-50 to-indigo-100 shadow-sm'
                : darkMode ? 'text-slate-400 hover:bg-slate-700 hover:text-slate-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            <Settings size={22} className="transition-transform group-hover:scale-110" />
            <span className="text-[10px] font-medium mt-1">Paramètres</span>
            {currentView === 'settings' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-indigo-600 rounded-full"></div>
            )}
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{user.nom}</p>
            <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>ID: #{user.id}</p>
          </div>
          <button onClick={() => setUser(null)} className={`p-2 rounded-full transition-colors ${darkMode ? 'text-rose-400 hover:bg-rose-900/30' : 'text-rose-500 hover:bg-rose-50'}`}>
            <LogOut size={22} />
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-6 max-w-6xl mx-auto">
        {currentView === 'dashboard' && (
          <>
            <div className="mb-10">
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Bonjour, {user.nom}</h1>
              <p className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Sélectionnez votre protocole de mesure aujourd'hui.</p>
            </div>

          {/* Cartes d'Analyse */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {analysisCards.map((card) => (
              <div key={card.id} className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} rounded-3xl p-1 shadow-sm border hover:shadow-xl transition-all group cursor-pointer`}>
                <div className={`h-40 bg-gradient-to-br ${card.color} rounded-[22px] flex items-center justify-center mb-4 transition-transform group-hover:scale-[0.98]`}>
                  <card.icon className="text-white" size={56} />
                </div>
                <div className="p-5">
                  <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{card.title}</h3>
                  <p className="text-indigo-600 text-xs font-bold mb-3 uppercase tracking-wider">{card.subtitle}</p>
                  <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{card.desc}</p>

                  {/* MODIFICATION ICI : On ajoute le onClick pour changer la vue */}
                  <button
                    onClick={() => setCurrentView('live-analysis')}
                    className={`w-full py-3 rounded-xl bg-gradient-to-r ${card.color} text-white font-bold shadow-lg shadow-slate-200 transition-transform active:scale-95`}
                  >
                    Lancer l'IA
                  </button>
                </div>
              </div>
            ))}
          </div>

        <div className="mb-10">
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Vos statistiques</h1>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} p-6 rounded-2xl border flex items-center gap-4`}>
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><TrendingUp size={24}/></div>
            <div><p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Dernier Score</p><p className={`text-xl font-bold ${darkMode ? 'text-white' : ''}`}>85%</p></div>
          </div>
          <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} p-6 rounded-2xl border flex items-center gap-4`}>
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><Clock size={24}/></div>
            <div><p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Analyse</p><p className={`text-xl font-bold ${darkMode ? 'text-white' : ''}`}>12 min</p></div>
          </div>
          <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} p-6 rounded-2xl border flex items-center gap-4`}>
            <div className="p-3 bg-purple-50 rounded-xl text-purple-600"><Ruler size={24}/></div>
            <div><p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Angle Dos</p><p className={`text-xl font-bold ${darkMode ? 'text-white' : ''}`}>167°</p></div>
          </div>
        </div>
          </>
        )}

        {/* SI VUE = HISTORIQUE */}
        {currentView === 'history' && <SessionHistory />}

        {/* SI VUE = PARAMÈTRES */}
        {currentView === 'settings' && <SettingsProfile setCurrentView={setCurrentView} darkMode={darkMode} setDarkMode={setDarkMode} />}

        {/* Affiche le fichier LiveAnalysis.tsx seulement si on est sur 'live-analysis' */}
        {currentView === 'live-analysis' && <LiveAnalysis />}

      </main>
    </div>
  );
}
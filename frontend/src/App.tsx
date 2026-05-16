import React, { useState } from 'react';
import { 
  Home, History, Settings, Activity, Dumbbell,
  Heart, Clock, TrendingUp, Ruler, Mail, Lock, LogOut
} from 'lucide-react';

// Tes futurs composants

import LiveAnalysis from './components/analyse';
import SessionHistory from './components/history';
import SettingsProfile from './components/setting';

import Signup from './components/Signup';
import BiometricInfo from './components/BiometricInfo';



export default function App() {
  // 1. ÉTAT DE CONNEXION (L'interrupteur)
  const [user, setUser] = useState<any>(null);

  // 2. NAVIGATION DU DASHBOARD
  const [currentView, setCurrentView] = useState<'dashboard' | 'live-analysis' | 'history' | 'settings' | 'signup' | 'biometric'>('dashboard');

  // 3. ÉTATS DU FORMULAIRE
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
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
        if (rememberMe) {
          localStorage.setItem('user', JSON.stringify(data.user));
        } else {
          localStorage.removeItem('user');
        }
        // Si l'utilisateur n'a pas de taille ou poids, aller à la page biométrique
        if (!data.user.taille || !data.user.poids) {
          setCurrentView('biometric');
        } else {
          setCurrentView('dashboard');
        }
      } else {
        setMessage(data.message);
      }
    } catch (error) {
      setMessage("Le serveur ne répond pas.");
    }
  };

  // Auto-login si "Se souvenir de moi"
  React.useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // --- VUE 1 : LOGIN ou INSCRIPTION (Si personne n'est connecté) ---
  if (!user) {
    if (currentView === 'signup') {
      return <Signup setCurrentView={setCurrentView} />;
    }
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
            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm gap-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="accent-indigo-600"
                />
                Se souvenir de moi
              </label>
              <button
                type="button"
                className="text-indigo-600 text-sm hover:underline"
                onClick={() => alert('Fonctionnalité à venir !')}
              >
                Mot de passe oublié ?
              </button>
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95">
              Démarrer la session
            </button>
          </form>
          <div className="mt-6 text-center">
            <span className="text-slate-500 text-sm">Pas encore de compte ? </span>
            <button
              className="text-indigo-600 text-sm font-bold hover:underline"
              onClick={() => setCurrentView('signup')}
            >
              S'inscrire
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- VUE 1.5 : INFORMATIONS BIOMÉTRIQUES ---
  if (currentView === 'biometric' && user) {
    return <BiometricInfo user={user} onComplete={(updatedUser) => {
      setUser(updatedUser);
      setCurrentView('dashboard');
    }} />;
  }

  // --- VUE 2 : DASHBOARD (Si connecté) ---
  const analysisCards = [
    { id: 1, title: "Analyse Posturale", subtitle: "Ergonomie", desc: "Optimisez votre posture au bureau", icon: Activity, color: "from-blue-500 to-indigo-600" },
    { id: 2, title: "Analyse Sportive", subtitle: "Mouvements", desc: "Analysez vos flexions et angles", icon: Dumbbell, color: "from-emerald-500 to-teal-600" },
    { id: 3, title: "Suivi Kiné", subtitle: "Thérapie", desc: "Mesures articulaires spécifiques", icon: Heart, color: "from-rose-500 to-pink-600" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar Style Facebook */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-50 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Activity className="text-white" size={18} />
          </div>
          <span className="font-bold text-slate-800 hidden md:block">METRO-BIO</span>
        </div>

        <div className="flex items-center gap-2 md:gap-8">
          <button 
            onClick={() => setCurrentView('dashboard')} 
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${currentView === 'dashboard' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Home size={22} /> <span className="text-[10px] font-medium">Accueil</span>
          </button>

          <button 
            onClick={() => setCurrentView('history')} 
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${currentView === 'history' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <History size={22} /> <span className="text-[10px] font-medium">Historique</span>
          </button>

          {/* NOUVEAU BOUTON PARAMÈTRES */}
          <button 
            onClick={() => setCurrentView('settings')} 
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${currentView === 'settings' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Settings size={22} /> <span className="text-[10px] font-medium">Paramètres</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-800">{user.nom}</p>
            <p className="text-[10px] text-slate-500">ID: #{user.id}</p>
          </div>
          <button onClick={() => setUser(null)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition-colors">
            <LogOut size={22} />
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-6 max-w-6xl mx-auto">
        {currentView === 'dashboard' && (
          <>
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-slate-800">Bonjour, {user.nom}</h1>
              <p className="text-slate-500">Sélectionnez votre protocole de mesure aujourd'hui.</p>
            </div>

          {/* Cartes d'Analyse */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {analysisCards.map((card) => (
              <div key={card.id} className="bg-white rounded-3xl p-1 shadow-sm border border-slate-100 hover:shadow-xl transition-all group cursor-pointer">
                <div className={`h-40 bg-linear-to-br ${card.color} rounded-[22px] flex items-center justify-center mb-4 transition-transform group-hover:scale-[0.98]`}>
                  <card.icon className="text-white" size={56} />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{card.title}</h3>
                  <p className="text-indigo-600 text-xs font-bold mb-3 uppercase tracking-wider">{card.subtitle}</p>
                  <p className="text-slate-500 text-sm mb-6">{card.desc}</p>
                  
                  {/* MODIFICATION ICI : On ajoute le onClick pour changer la vue */}
                  <button 
                    onClick={() => setCurrentView('live-analysis')}
                    className={`w-full py-3 rounded-xl bg-linear-to-r ${card.color} text-white font-bold shadow-lg shadow-slate-200 transition-transform active:scale-95`}
                  >
                    Lancer l'IA
                  </button>
                </div>
              </div>
            ))}
          </div>

        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-800">Vos statistiques</h1>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><TrendingUp size={24}/></div>
            <div><p className="text-xs text-slate-500">Dernier Score</p><p className="text-xl font-bold">85%</p></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><Clock size={24}/></div>
            <div><p className="text-xs text-slate-500">Analyse</p><p className="text-xl font-bold">12 min</p></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-purple-50 rounded-xl text-purple-600"><Ruler size={24}/></div>
            <div><p className="text-xs text-slate-500">Angle Dos</p><p className="text-xl font-bold">167°</p></div>
          </div>
        </div>
          </>
        )}

        {/* SI VUE = HISTORIQUE */}
        {currentView === 'history' && <SessionHistory />}

        {/* SI VUE = PARAMÈTRES */}
        {currentView === 'settings' && <SettingsProfile userId={user.id} />}

        {/* Affiche le fichier LiveAnalysis.tsx seulement si on est sur 'live-analysis' */}
        {currentView === 'live-analysis' && <LiveAnalysis />}

      </main>
    </div>
  );
}
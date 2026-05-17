import { User, Camera, Save, Ruler, Activity, Bell, Database, Moon, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import ControlPanel, { type AnalysisSettings } from './ControlPanel';

interface SettingsProfileProps {
  setCurrentView: (view: 'dashboard' | 'live-analysis' | 'history' | 'settings') => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export default function SettingsProfile({ setCurrentView, darkMode, setDarkMode }: SettingsProfileProps) {
  const userName = "Alex";
  
  // État pour la photo de profil
  const [profilePhoto, setProfilePhoto] = useState<string | null>(() => {
    const saved = localStorage.getItem('profilePhoto');
    return saved ? saved : null;
  });
  
  // Charger les données depuis localStorage au démarrage
  const [biometrics, setBiometrics] = useState(() => {
    const saved = localStorage.getItem('biometrics');
    return saved ? JSON.parse(saved) : {
      height: '175',
      weight: '70',
      armLength: '65',
      forearmLength: '28'
    };
  });

  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem('preferences');
    return saved ? JSON.parse(saved) : {
      soundAlerts: true,
      autoSave: true
    };
  });

  const [isMeasuring, setIsMeasuring] = useState(false);

  // Gestionnaire de téléchargement de photo
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setProfilePhoto(base64String);
        localStorage.setItem('profilePhoto', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStartAnalysis = (settings: AnalysisSettings) => {
    console.log('Démarrage analyse avec paramètres:', settings);
    setIsMeasuring(true);
    setCurrentView('live-analysis');
  };

  const handleStopAnalysis = () => {
    console.log('Arrêt analyse');
    setIsMeasuring(false);
  };

  const handleSave = () => {
    // Sauvegarder les données biométriques
    localStorage.setItem('biometrics', JSON.stringify(biometrics));
    
    // Sauvegarder les préférences
    localStorage.setItem('preferences', JSON.stringify(preferences));
    
    alert('Modifications sauvegardées avec succès !');
  };
  return (
     <div className={`size-full transition-colors duration-300 ${darkMode ? 'bg-slate-900' : 'bg-[#f0f2f5]'}`}>
      {/* Contenu Principal */}
        <h1 className={`pb-12 text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Paramètres du Profil</h1>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Section Profil (Gauche) */}
          <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white'} rounded-xl shadow-md p-6 border-t-4 border-indigo-500 h-full`}>
            <div className="flex items-center gap-3 mb-6">
              <User className="text-indigo-600" size={24} />
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Profil</h2>
            </div>

            <div className="flex flex-col items-center mb-6">
              {/* Photo de profil */}
              <div className="relative mb-4">
                <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center overflow-hidden">
                  {profilePhoto ? (
                    <img src={profilePhoto} alt="Photo de profil" className="w-full h-full object-cover" />
                  ) : (
                    <User className="text-white" size={64} />
                  )}
                </div>
                <button
                  onClick={() => document.getElementById('photoInput')?.click()}
                  className="absolute bottom-0 right-0 w-10 h-10 bg-[#1877f2] rounded-full flex items-center justify-center shadow-lg hover:bg-[#166fe5] transition-colors"
                >
                  <Camera className="text-white" size={20} />
                </button>
                <input
                  type="file"
                  id="photoInput"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>

              {/* Informations utilisateur */}
              <h3 className={`mb-1 ${darkMode ? 'text-white' : ''}`}>{userName}</h3>
              <p className={`mb-4 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>M1 ISPM</p>

              <button
                onClick={() => document.getElementById('photoInput')?.click()}
                className={`w-full py-2 px-4 rounded-lg transition-colors ${darkMode ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
              >
                Modifier la photo
              </button>
            </div>

            <div className={`border-t pt-4 ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
              <div className="space-y-3">
                <div>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Email</p>
                  <p className={darkMode ? 'text-white' : 'text-gray-800'}>alex@ispm.edu</p>
                </div>
                <div>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Membre depuis</p>
                  <p className={darkMode ? 'text-white' : 'text-gray-800'}>Janvier 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section Données Biométriques (Centre) */}
          <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white'} rounded-xl shadow-md p-6 border-t-4 border-blue-500 h-full`}>
            <div className="flex items-center gap-3 mb-6">
              <Ruler className="text-blue-600" size={24} />
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Données Biométriques</h2>
            </div>
            <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              Ces mesures permettent de calibrer MediaPipe pour des analyses précises et personnalisées.
            </p>

            <div className="space-y-5">
              <div>
                <label htmlFor="height" className={`block text-sm mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                  Taille (cm)
                </label>
                <input
                  id="height"
                  type="number"
                  value={biometrics.height}
                  onChange={(e) => setBiometrics({ ...biometrics, height: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'border border-gray-300'}`}
                  placeholder="175"
                />
              </div>

              <div>
                <label htmlFor="weight" className={`block text-sm mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                  Poids (kg)
                </label>
                <input
                  id="weight"
                  type="number"
                  value={biometrics.weight}
                  onChange={(e) => setBiometrics({ ...biometrics, weight: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'border border-gray-300'}`}
                  placeholder="70"
                />
              </div>

              <div>
                <label htmlFor="armLength" className={`block text-sm mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                  Longueur du bras (cm)
                </label>
                <input
                  id="armLength"
                  type="number"
                  value={biometrics.armLength}
                  onChange={(e) => setBiometrics({ ...biometrics, armLength: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'border border-gray-300'}`}
                  placeholder="65"
                />
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>De l'épaule au coude</p>
              </div>

              <div>
                <label htmlFor="forearmLength" className={`block text-sm mb-2 ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                  Longueur de l'avant-bras (cm)
                </label>
                <input
                  id="forearmLength"
                  type="number"
                  value={biometrics.forearmLength}
                  onChange={(e) => setBiometrics({ ...biometrics, forearmLength: e.target.value })}
                  className={`w-full px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'border border-gray-300'}`}
                  placeholder="28"
                />
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Du coude au poignet</p>
              </div>
            </div>
          </div>

          {/* Section Préférences (Droite) */}
          <div className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white'} rounded-xl shadow-md p-6 border-t-4 border-green-500 h-full`}>
            <div className="flex items-center gap-3 mb-6">
              <Activity className="text-green-600" size={24} />
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Préférences</h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className={darkMode ? 'text-slate-400' : 'text-gray-500'} size={20} />
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>Alertes sonores</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Notification lors de mauvaise posture</p>
                  </div>
                </div>
                <button
                  onClick={() => setPreferences({ ...preferences, soundAlerts: !preferences.soundAlerts })}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    preferences.soundAlerts ? 'bg-[#00c853]' : darkMode ? 'bg-slate-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      preferences.soundAlerts ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>

              <div className={`border-t pt-6 flex items-center justify-between ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-3">
                  <Database className={darkMode ? 'text-slate-400' : 'text-gray-500'} size={20} />
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>Enregistrement automatique</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Sauvegarder les sessions automatiquement</p>
                  </div>
                </div>
                <button
                  onClick={() => setPreferences({ ...preferences, autoSave: !preferences.autoSave })}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    preferences.autoSave ? 'bg-[#00c853]' : darkMode ? 'bg-slate-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      preferences.autoSave ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>

              <div className={`border-t pt-6 flex items-center justify-between ${darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
                <div className="flex items-center gap-3">
                  <Moon className={darkMode ? 'text-slate-400' : 'text-gray-500'} size={20} />
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>Mode sombre</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Activer le thème sombre</p>
                  </div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    darkMode ? 'bg-[#00c853]' : darkMode ? 'bg-slate-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      darkMode ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>

            </div>
          </div>

          {/* Section Panneau de Contrôle (Nouvelle) */}
          <div className="lg:col-span-1 h-full">
            <ControlPanel
              onStartAnalysis={handleStartAnalysis}
              onStopAnalysis={handleStopAnalysis}
              isMeasuring={isMeasuring}
            />
          </div>
        </div>

        {/* Boutons Sauvegarder et Réinitialiser */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={() => {
              if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données ?')) {
                localStorage.removeItem('biometrics');
                localStorage.removeItem('preferences');
                localStorage.removeItem('controlPanelSettings');
                localStorage.removeItem('measurementType');
                localStorage.removeItem('profilePhoto');
                setBiometrics({
                  height: '175',
                  weight: '70',
                  armLength: '65',
                  forearmLength: '28'
                });
                setPreferences({
                  soundAlerts: true,
                  autoSave: true
                });
                setProfilePhoto(null);
                alert('Toutes les données ont été réinitialisées !');
              }
            }}
            className={`${darkMode ? 'bg-red-900/30 hover:bg-red-900/50 text-red-400' : 'bg-red-50 hover:bg-red-100 text-red-600'} px-6 py-3 rounded-lg flex items-center gap-2 transition-colors`}
          >
            <AlertTriangle size={20} />
            <span>Réinitialiser toutes les données</span>
          </button>
          <button
            onClick={handleSave}
            className="bg-[#00c853] hover:bg-[#00b248] text-white px-8 py-3 rounded-lg flex items-center gap-2 shadow-lg transition-colors"
          >
            <Save size={20} />
            <span>Sauvegarder les modifications</span>
          </button>
        </div>
    </div>
  );
}
import { Home, History, Settings, User, Activity, Camera, Save } from 'lucide-react';
import { useState } from 'react';
export default function SettingsProfile() {
  const userName = "Alex";
  const [biometrics, setBiometrics] = useState({
    height: '175',
    weight: '70',
    armLength: '65',
    forearmLength: '28'
  });

  const [preferences, setPreferences] = useState({
    soundAlerts: true,
    autoSave: true,
    darkMode: false
  });

  const handleSave = () => {
    alert('Modifications sauvegardées avec succès !');
  };
  return (
     <div className="size-full bg-[#f0f2f5]">
      {/* Contenu Principal */}
        <h1 className="pb-12 text-3xl font-bold text-slate-800 ">Paramètres du Profil</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Section Profil (Gauche) */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="mb-6">Profil</h2>

            <div className="flex flex-col items-center mb-6">
              {/* Photo de profil */}
              <div className="relative mb-4">
                <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                  <User className="text-white" size={64} />
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#1877f2] rounded-full flex items-center justify-center shadow-lg hover:bg-[#166fe5] transition-colors">
                  <Camera className="text-white" size={20} />
                </button>
              </div>

              {/* Informations utilisateur */}
              <h3 className="mb-1">{userName}</h3>
              <p className="text-gray-500 mb-4">M1 ISPM</p>

              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors">
                Modifier la photo
              </button>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-gray-800">alex@ispm.edu</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Membre depuis</p>
                  <p className="text-gray-800">Janvier 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section Données Biométriques (Centre) */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="mb-6">Données Biométriques</h2>
            <p className="text-sm text-gray-600 mb-6">
              Ces mesures permettent de calibrer MediaPipe pour des analyses précises et personnalisées.
            </p>

            <div className="space-y-5">
              <div>
                <label htmlFor="height" className="block text-sm text-gray-700 mb-2">
                  Taille (cm)
                </label>
                <input
                  id="height"
                  type="number"
                  value={biometrics.height}
                  onChange={(e) => setBiometrics({ ...biometrics, height: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="175"
                />
              </div>

              <div>
                <label htmlFor="weight" className="block text-sm text-gray-700 mb-2">
                  Poids (kg)
                </label>
                <input
                  id="weight"
                  type="number"
                  value={biometrics.weight}
                  onChange={(e) => setBiometrics({ ...biometrics, weight: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="70"
                />
              </div>

              <div>
                <label htmlFor="armLength" className="block text-sm text-gray-700 mb-2">
                  Longueur du bras (cm)
                </label>
                <input
                  id="armLength"
                  type="number"
                  value={biometrics.armLength}
                  onChange={(e) => setBiometrics({ ...biometrics, armLength: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="65"
                />
                <p className="text-xs text-gray-500 mt-1">De l'épaule au coude</p>
              </div>

              <div>
                <label htmlFor="forearmLength" className="block text-sm text-gray-700 mb-2">
                  Longueur de l'avant-bras (cm)
                </label>
                <input
                  id="forearmLength"
                  type="number"
                  value={biometrics.forearmLength}
                  onChange={(e) => setBiometrics({ ...biometrics, forearmLength: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="28"
                />
                <p className="text-xs text-gray-500 mt-1">Du coude au poignet</p>
              </div>
            </div>
          </div>

          {/* Section Préférences (Droite) */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="mb-6">Préférences</h2>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-800">Alertes sonores</p>
                  <p className="text-sm text-gray-500">Notification lors de mauvaise posture</p>
                </div>
                <button
                  onClick={() => setPreferences({ ...preferences, soundAlerts: !preferences.soundAlerts })}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    preferences.soundAlerts ? 'bg-[#00c853]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      preferences.soundAlerts ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>

              <div className="border-t border-gray-200 pt-6 flex items-center justify-between">
                <div>
                  <p className="text-gray-800">Enregistrement automatique</p>
                  <p className="text-sm text-gray-500">Sauvegarder les sessions automatiquement</p>
                </div>
                <button
                  onClick={() => setPreferences({ ...preferences, autoSave: !preferences.autoSave })}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    preferences.autoSave ? 'bg-[#00c853]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      preferences.autoSave ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>

              <div className="border-t border-gray-200 pt-6 flex items-center justify-between">
                <div>
                  <p className="text-gray-800">Mode sombre</p>
                  <p className="text-sm text-gray-500">Activer le thème sombre</p>
                </div>
                <button
                  onClick={() => setPreferences({ ...preferences, darkMode: !preferences.darkMode })}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    preferences.darkMode ? 'bg-[#00c853]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      preferences.darkMode ? 'translate-x-7' : 'translate-x-0'
                    }`}
                  ></div>
                </button>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="mb-3 text-gray-800">Zone de danger</h3>
                <button className="w-full bg-red-50 hover:bg-red-100 text-red-600 py-2 px-4 rounded-lg transition-colors">
                  Réinitialiser toutes les données
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bouton Sauvegarder */}
        <div className="flex justify-end mt-8">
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
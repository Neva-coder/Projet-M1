
import { User, Camera, Save } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SettingsProfileProps {
  userId: number;
}

export default function SettingsProfile({ userId }: SettingsProfileProps) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // Charger les infos utilisateur depuis le backend
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => {
        setMessage("Erreur lors du chargement des données utilisateur.");
        setLoading(false);
      });
  }, [userId]);

  // Gestion de la sauvegarde
  const handleSave = async () => {
    setMessage('');
    if (!user) return;
    try {
      const response = await fetch(`http://localhost:5000/users/${userId}/biometric`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taille: user.taille,
          poids: user.poids,
          age: user.age,
          longueur_bras: user.longueur_bras,
          longueur_avant_bras: user.longueur_avant_bras,
          longueur_jambe: user.longueur_jambe,
          longueur_cuisse: user.longueur_cuisse
        })
      });
      const data = await response.json();
      if (data.success) {
        setMessage('Modifications sauvegardées avec succès !');
      } else {
        setMessage(data.message || "Erreur lors de la sauvegarde.");
      }
    } catch (e) {
      setMessage("Erreur lors de la sauvegarde.");
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Chargement...</div>;
  }

  if (!user) {
    return <div className="p-8 text-center text-red-500">Impossible de charger le profil.</div>;
  }

  return (
    <div className="size-full bg-[#f0f2f5]">
      <h1 className="pb-12 text-3xl font-bold text-slate-800 ">Paramètres du Profil</h1>
      {message && <div className="mb-4 text-center text-blue-600 bg-blue-50 p-2 rounded-lg">{message}</div>}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section Profil (Gauche) */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="mb-6">Profil</h2>
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-4">
              <div className="w-32 h-32 bg-linear-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                <User className="text-white" size={64} />
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#1877f2] rounded-full flex items-center justify-center shadow-lg hover:bg-[#166fe5] transition-colors">
                <Camera className="text-white" size={20} />
              </button>
            </div>
            <h3 className="mb-1">{user.nom} {user.prenom}</h3>
            <p className="text-gray-500 mb-4">M1 ISPM</p>
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors">
              Modifier la photo
            </button>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-gray-800">{user.email}</p>
              </div>
              {/* Ajoute ici d'autres infos si besoin */}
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
              <label htmlFor="taille" className="block text-sm text-gray-700 mb-2">
                Taille (cm)
              </label>
              <input
                id="taille"
                type="number"
                value={user.taille || ''}
                onChange={e => setUser({ ...user, taille: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="175"
              />
            </div>
            <div>
              <label htmlFor="poids" className="block text-sm text-gray-700 mb-2">
                Poids (kg)
              </label>
              <input
                id="poids"
                type="number"
                value={user.poids || ''}
                onChange={e => setUser({ ...user, poids: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="70"
              />
            </div>
            <div>
              <label htmlFor="age" className="block text-sm text-gray-700 mb-2">
                Âge (ans)
              </label>
              <input
                id="age"
                type="number"
                value={user.age || ''}
                onChange={e => setUser({ ...user, age: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="25"
              />
            </div>
            <div>
              <label htmlFor="longueur_bras" className="block text-sm text-gray-700 mb-2">
                Longueur du bras (cm)
              </label>
              <input
                id="longueur_bras"
                type="number"
                value={user.longueur_bras || ''}
                onChange={e => setUser({ ...user, longueur_bras: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="65"
              />
              <p className="text-xs text-gray-500 mt-1">De l'épaule au coude</p>
            </div>
            <div>
              <label htmlFor="longueur_avant_bras" className="block text-sm text-gray-700 mb-2">
                Longueur de l'avant-bras (cm)
              </label>
              <input
                id="longueur_avant_bras"
                type="number"
                value={user.longueur_avant_bras || ''}
                onChange={e => setUser({ ...user, longueur_avant_bras: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="28"
              />
              <p className="text-xs text-gray-500 mt-1">Du coude au poignet</p>
            </div>
            <div>
              <label htmlFor="longueur_jambe" className="block text-sm text-gray-700 mb-2">
                Longueur de la jambe (cm)
              </label>
              <input
                id="longueur_jambe"
                type="number"
                value={user.longueur_jambe || ''}
                onChange={e => setUser({ ...user, longueur_jambe: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="90"
              />
            </div>
            <div>
              <label htmlFor="longueur_cuisse" className="block text-sm text-gray-700 mb-2">
                Longueur de la cuisse (cm)
              </label>
              <input
                id="longueur_cuisse"
                type="number"
                value={user.longueur_cuisse || ''}
                onChange={e => setUser({ ...user, longueur_cuisse: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="50"
              />
            </div>
          </div>
        </div>

        {/* Section Préférences (Droite) - à personnaliser selon ton projet */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="mb-6">Préférences</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-800">Alertes sonores</p>
                <p className="text-sm text-gray-500">Notification lors de mauvaise posture</p>
              </div>
              {/* À implémenter selon la logique de préférences */}
              <span className="text-gray-400">(à venir)</span>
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
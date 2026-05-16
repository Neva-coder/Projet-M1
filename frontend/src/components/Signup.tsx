import React, { useState } from 'react';

interface SignupProps {
  setCurrentView: (view: any) => void;
}

const Signup: React.FC<SignupProps> = ({ setCurrentView }) => {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setSuccess(false);
    if (password !== confirmPassword) {
      setMessage("Les mots de passe ne correspondent pas.");
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, prenom, email, password })
      });
      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        setMessage('Inscription réussie ! Vous pouvez vous connecter.');
        setTimeout(() => setCurrentView('dashboard'), 1500);
      } else {
        setMessage(data.message || 'Erreur lors de l\'inscription.');
      }
    } catch (error) {
      setMessage("Le serveur ne répond pas.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
            <span className="text-white text-2xl font-bold">📝</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Créer un compte</h1>
          <p className="text-slate-500">Remplissez le formulaire pour vous inscrire</p>
        </div>
        {message && (
          <div className={`p-3 rounded-lg mb-4 text-center text-sm ${success ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
            {message}
          </div>
        )}
        <form onSubmit={handleSignup} className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Nom"
              className="w-1/2 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={nom}
              onChange={e => setNom(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Prénom"
              className="w-1/2 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={prenom}
              onChange={e => setPrenom(e.target.value)}
              required
            />
          </div>
          <input
            type="email"
            placeholder="Adresse email"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirmer le mot de passe"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95">
            S'inscrire
          </button>
        </form>
        <div className="mt-6 text-center">
          <span className="text-slate-500 text-sm">Déjà un compte ? </span>
          <button
            className="text-indigo-600 text-sm font-bold hover:underline"
            onClick={() => setCurrentView('dashboard')}
          >
            Se connecter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;

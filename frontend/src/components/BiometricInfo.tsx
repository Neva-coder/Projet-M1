import React, { useState, useRef } from 'react';

interface BiometricInfoProps {
  user: any;
  onComplete: (updatedUser: any) => void;
}

const BiometricInfo: React.FC<BiometricInfoProps> = ({ user, onComplete }) => {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('left');
  const questionRef = useRef<HTMLDivElement>(null);
  const [taille, setTaille] = useState(user.taille || '');
  const [poids, setPoids] = useState(user.poids || '');
  const [age, setAge] = useState(user.age || '');
  const [longueurBras, setLongueurBras] = useState(user.longueur_bras || '');
  const [longueurAvantBras, setLongueurAvantBras] = useState(user.longueur_avant_bras || '');
  const [longueurJambe, setLongueurJambe] = useState(user.longueur_jambe || '');
  const [longueurCuisse, setLongueurCuisse] = useState(user.longueur_cuisse || '');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const response = await fetch(`http://localhost:5000/users/${user.id}/biometric`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taille,
          poids,
          age,
          longueur_bras: longueurBras,
          longueur_avant_bras: longueurAvantBras,
          longueur_jambe: longueurJambe,
          longueur_cuisse: longueurCuisse
        })
      });
      const data = await response.json();
      if (data.success) {
        setMessage('Informations enregistrées !');
        onComplete({
          ...user,
          taille,
          poids,
          age,
          longueur_bras: longueurBras,
          longueur_avant_bras: longueurAvantBras,
          longueur_jambe: longueurJambe,
          longueur_cuisse: longueurCuisse
        });
      } else {
        setMessage(data.message || "Erreur lors de l'enregistrement.");
      }
    } catch (error) {
      setMessage("Le serveur ne répond pas.");
    }
    setLoading(false);
  };

  // Étapes du formulaire
  const steps = [
    {
      label: "Âge (ans)",
      value: age,
      setValue: setAge,
      id: "age",
      min: 1,
      max: 120,
      placeholder: "Ex: 25",
      question: "Quel est votre âge ?"
    },
    {
      label: "Taille (cm)",
      value: taille,
      setValue: setTaille,
      id: "taille",
      min: 50,
      max: 250,
      placeholder: "Ex: 170",
      question: "Quelle est votre taille ?"
    },
    {
      label: "Poids (kg)",
      value: poids,
      setValue: setPoids,
      id: "poids",
      min: 20,
      max: 300,
      placeholder: "Ex: 65",
      question: "Quel est votre poids ?"
    },
    {
      label: "Longueur du bras (cm)",
      value: longueurBras,
      setValue: setLongueurBras,
      id: "longueurBras",
      min: 20,
      max: 100,
      placeholder: "Ex: 60",
      question: "Quelle est la longueur de votre bras ?"
    },
    {
      label: "Longueur de l'avant-bras (cm)",
      value: longueurAvantBras,
      setValue: setLongueurAvantBras,
      id: "longueurAvantBras",
      min: 15,
      max: 70,
      placeholder: "Ex: 35",
      question: "Quelle est la longueur de votre avant-bras ?"
    },
    {
      label: "Longueur de la jambe (cm)",
      value: longueurJambe,
      setValue: setLongueurJambe,
      id: "longueurJambe",
      min: 30,
      max: 130,
      placeholder: "Ex: 90",
      question: "Quelle est la longueur de votre jambe ?"
    },
    {
      label: "Longueur de la cuisse (cm)",
      value: longueurCuisse,
      setValue: setLongueurCuisse,
      id: "longueurCuisse",
      min: 20,
      max: 80,
      placeholder: "Ex: 50",
      question: "Quelle est la longueur de votre cuisse ?"
    }
  ];

  // Animation CSS
  const slideBase = "transition-transform duration-500 ease-in-out";
  const slideLeft = "translate-x-[-100vw] opacity-0 absolute w-full";
  const slideRight = "translate-x-[100vw] opacity-0 absolute w-full";
  const slideIn = "translate-x-0 opacity-100 relative";

  // Pour gérer l'animation lors du changement de question
  const [prevStep, setPrevStep] = useState(0);

  React.useEffect(() => {
    setPrevStep(step);
  }, [step]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-indigo-200">
            <span className="text-white text-2xl font-bold">⚖️</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Informations biométriques</h1>
          <p className="text-slate-500">Merci de compléter vos informations</p>
        </div>
        {message && (
          <div className="p-3 rounded-lg mb-4 text-center text-sm bg-blue-50 text-blue-600">{message}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 relative min-h-[160px]">
          <div className="mb-6 min-h-[120px] relative overflow-x-hidden">
            {/* Animation de slide */}
            <div
              ref={questionRef}
              className={
                slideBase +
                " " +
                (prevStep < step
                  ? slideLeft
                  : prevStep > step
                  ? slideRight
                  : slideIn)
              }
              key={step}
            >
              <div className="text-lg font-semibold text-slate-700 mb-2">{steps[step].question}</div>
              <div className="relative">
                <input
                  type="number"
                  id={steps[step].id}
                  className="w-full px-4 pt-6 pb-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none peer"
                  value={steps[step].value}
                  onChange={e => steps[step].setValue(e.target.value)}
                  required
                  min={steps[step].min}
                  max={steps[step].max}
                  placeholder=" "
                />
                <label htmlFor={steps[step].id} className="absolute left-4 top-2 text-slate-500 text-sm pointer-events-none transition-all peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-600 peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm">
                  {steps[step].label}
                </label>
              </div>
            </div>
          </div>
          <div className="flex justify-between">
            <button
              type="button"
              className="px-4 py-2 rounded-lg bg-slate-100 text-slate-600 font-semibold hover:bg-slate-200 transition-all"
              onClick={() => {
                setDirection('right');
                setStep(s => Math.max(0, s - 1));
              }}
              disabled={step === 0}
            >
              Précédent
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all"
                onClick={() => {
                  setDirection('left');
                  setStep(s => Math.min(steps.length - 1, s + 1));
                }}
                disabled={!steps[step].value}
              >
                Suivant
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading || !steps[step].value}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all"
              >
                {loading ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            )}
          </div>
          <div className="text-center text-xs text-slate-400 mt-4">{step + 1} / {steps.length}</div>
        </form>
      </div>
    </div>
  );
};

export default BiometricInfo;

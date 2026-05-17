import { Ruler, Clock, TrendingUp, StopCircle, Play } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function LiveAnalysis() {
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Timer effect
  useEffect(() => {
    let interval: number;
    if (isMeasuring) {
      interval = window.setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => window.clearInterval(interval);
  }, [isMeasuring]);

  // Format time as HH:MM:SS
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleStart = () => {
    console.log('Démarrage analyse');
    setIsMeasuring(true);
    setElapsedTime(0);
  };

  const handleStop = () => {
    console.log('Arrêt analyse');
    setIsMeasuring(false);
  };



  return (

    <div className="size-full bg-[#f0f2f5]">

      {/* Contenu Principal */}

        <div className="max-w-7xl mx-auto h-full flex gap-6">

          {/* Zone Vidéo Principale */}

          <div className="flex-1 flex flex-col">

            <h1 className="text-3xl font-bold text-slate-800">Analyse en Direct</h1>



            {/* Conteneur Vidéo 16:9 */}

            <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video">

              {/* Placeholder pour flux vidéo avec squelette MediaPipe */}

              <div className="absolute inset-0 flex items-center justify-center">

                <svg className="w-64 h-96" viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">

                  {/* Tête */}

                  <circle cx="100" cy="40" r="20" fill="#00c853" opacity="0.3" />



                  {/* Corps principal */}

                  <line x1="100" y1="60" x2="100" y2="180" stroke="#00c853" strokeWidth="4" />



                  {/* Bras gauche */}

                  <line x1="100" y1="80" x2="60" y2="140" stroke="#00c853" strokeWidth="4" />

                  <line x1="60" y1="140" x2="40" y2="180" stroke="#00c853" strokeWidth="4" />



                  {/* Bras droit */}

                  <line x1="100" y1="80" x2="140" y2="140" stroke="#00c853" strokeWidth="4" />

                  <line x1="140" y1="140" x2="160" y2="180" stroke="#00c853" strokeWidth="4" />



                  {/* Jambe gauche */}

                  <line x1="100" y1="180" x2="80" y2="280" stroke="#00c853" strokeWidth="4" />

                  <line x1="80" y1="280" x2="70" y2="360" stroke="#00c853" strokeWidth="4" />



                  {/* Jambe droite */}

                  <line x1="100" y1="180" x2="120" y2="280" stroke="#00c853" strokeWidth="4" />

                  <line x1="120" y1="280" x2="130" y2="360" stroke="#00c853" strokeWidth="4" />



                  {/* Points articulaires */}

                  <circle cx="100" cy="60" r="5" fill="#00c853" />

                  <circle cx="100" cy="80" r="5" fill="#00c853" />

                  <circle cx="60" cy="140" r="5" fill="#00c853" />

                  <circle cx="40" cy="180" r="5" fill="#00c853" />

                  <circle cx="140" cy="140" r="5" fill="#00c853" />

                  <circle cx="160" cy="180" r="5" fill="#00c853" />

                  <circle cx="100" cy="180" r="5" fill="#00c853" />

                  <circle cx="80" cy="280" r="5" fill="#00c853" />

                  <circle cx="70" cy="360" r="5" fill="#00c853" />

                  <circle cx="120" cy="280" r="5" fill="#00c853" />

                  <circle cx="130" cy="360" r="5" fill="#00c853" />

                </svg>

              </div>



              {/* Badge Flottant "Posture Correcte" */}

              <div className="absolute top-4 left-4 bg-[#00c853] text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">

                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>

                <span>Posture Correcte</span>

              </div>



              {/* Indicateur REC */}

              <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">

                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>

                <span>REC</span>

              </div>

            </div>

          </div>



          {/* Barre Latérale Droite */}

          <div className="w-80 bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">

            <h2>Métriques en Temps Réel</h2>



            {/* Angle Actuel */}

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">

              <div className="flex items-center gap-3 mb-2">

                <div className="p-2 bg-[#1877f2] rounded-lg">

                  <Ruler className="text-white" size={24} />

                </div>

                <span className="text-gray-600">Angle Actuel</span>

              </div>

              <p className="text-5xl text-[#1877f2] mt-4">167°</p>

            </div>



            {/* Temps de Session */}

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">

              <div className="flex items-center gap-3 mb-2">

                <div className="p-2 bg-[#00c853] rounded-lg">

                  <Clock className="text-white" size={24} />

                </div>

                <span className="text-gray-600">Temps de Session</span>

              </div>

              <p className="text-5xl text-[#00c853] mt-4">{formatTime(elapsedTime)}</p>

            </div>



            {/* Jauge de Précision */}

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">

              <div className="flex items-center gap-3 mb-4">

                <div className="p-2 bg-purple-600 rounded-lg">

                  <TrendingUp className="text-white" size={24} />

                </div>

                <span className="text-gray-600">Précision de Posture</span>

              </div>



              {/* Barre de progression */}

              <div className="mb-3">

                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">

                  <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600" style={{ width: '85%' }}></div>

                </div>

              </div>



              <p className="text-4xl text-purple-600">85%</p>

            </div>

          </div>

        </div>



      {/* Pied de page avec boutons Start/Stop */}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-4">

        <div className="max-w-7xl mx-auto px-6 flex justify-center">

          {!isMeasuring ? (
            <button
              onClick={handleStart}
              className="bg-green-600 hover:bg-green-700 text-white px-12 py-4 rounded-full flex items-center gap-3 shadow-lg transition-colors"
            >
              <Play size={24} />
              <span className="text-lg">Démarrer l'Analyse</span>
            </button>
          ) : (
            <button
              onClick={handleStop}
              className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 rounded-full flex items-center gap-3 shadow-lg transition-colors"
            >
              <StopCircle size={24} />
              <span className="text-lg">Arrêter l'Analyse</span>
            </button>
          )}

        </div>

      </div>

    </div>

  );

}


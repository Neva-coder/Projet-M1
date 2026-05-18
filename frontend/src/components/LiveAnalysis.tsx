import React, { useState, useEffect, useRef, ChangeEvent } from 'react';
import { Ruler, Clock, TrendingUp, StopCircle, Play, Video } from 'lucide-react';

// Interface pour la réponse structurée renvoyée par ton serveur Node + Python
interface AnalysisResponse {
  success: boolean;
  angle: number;
  status: string;
  isCorrect: boolean;
  error?: string;
}

export default function LiveAnalysis() {
  // --- États pour la configuration et l'analyse ---
  const [exercice, setExercice] = useState<string>("Flexion du bras");
  const [seuil, setSeuil] = useState<number>(90);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  
  // --- États pour les métriques temps réel ---
  const [angle, setAngle] = useState<number>(0);
  const [status, setStatus] = useState<string>("En attente de démarrage...");
  const [isCorrect, setIsCorrect] = useState<boolean>(true);
  const [precision, setPrecision] = useState<number>(100);
  const [seconds, setSeconds] = useState<number>(0);

  // --- Références typées pour le DOM et les Timers ---
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const analysisIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // --- 1. Gestion du Chronomètre ---
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAnalyzing) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isAnalyzing]);

  // Formatage du temps (HH:MM:SS)
  const formatTime = (totalSeconds: number): string => {
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  };

  // --- 2. Démarrage de la capture vidéo et de l'analyse ---
  const startAnalysis = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsAnalyzing(true);
        setStatus("Initialisation du modèle...");

        // Lancement de la boucle d'envoi des frames (toutes les 200ms)
        analysisIntervalRef.current = setInterval(() => {
          captureAndSendFrame();
        }, 200);
      }
    } catch (err) {
      console.error("Impossible d'accéder à la webcam :", err);
      setStatus("❌ Erreur : Accès webcam refusé");
    }
  };

  // --- 3. Arrêt de la capture et nettoyage ---
  const stopAnalysis = () => {
    setIsAnalyzing(false);
    setStatus("Analyse arrêtée.");
    setAngle(0);
    
    if (analysisIntervalRef.current) {
      clearInterval(analysisIntervalRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => stopAnalysis();
  }, []);

  // --- 4. Capture de la frame et envoi à Node.js (Port 5000) ---
  const captureAndSendFrame = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dessin de la vidéo sur le canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Extraction en Base64
    const imageData = canvas.toDataURL('image/jpeg', 0.7);

    // Envoi au serveur backend
    fetch('http://localhost:5000/api/analyze-frame', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image: imageData,
        exercice: exercice,
        seuil: seuil
      })
    })
    .then(res => res.json())
    .then((data: AnalysisResponse) => {
      if (data && data.success) {
        setAngle(data.angle);
        setStatus(data.status);
        setIsCorrect(data.isCorrect);
        
        if (data.isCorrect) {
          setPrecision(prev => Math.min(100, prev + 1));
        } else {
          setPrecision(prev => Math.max(50, prev - 2));
        }
      }
    })
    .catch(err => {
      console.error("Erreur lors de la communication API :", err);
    });
  };

  return (
    <div className="w-full min-h-screen bg-[#f0f2f5] p-6 pb-24">
      {/* Canevas invisible */}
      <canvas ref={canvasRef} width="640" height="480" className="hidden" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
        
        {/* --- ZONE VIDÉO PRINCIPALE --- */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-slate-800">Analyse en Direct</h1>
            
            {/* Formulaire de configuration */}
            <div className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm">
              <select 
                value={exercice} 
                onChange={(e: ChangeEvent<HTMLSelectElement>) => setExercice(e.target.value)}
                disabled={isAnalyzing}
                className="bg-gray-50 border border-gray-300 text-slate-700 text-sm rounded-lg p-2 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Flexion du bras">Flexion du bras</option>
                <option value="Squat (Dos/Genoux)">Squat (Dos/Genoux)</option>
                <option value="Ergonomie (Assis)">Ergonomie (Assis)</option>
              </select>

              <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                <label>Seuil :</label>
                <input 
                  type="number" 
                  value={seuil} 
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setSeuil(Number(e.target.value))}
                  className="w-16 bg-gray-50 border border-gray-300 rounded-lg p-1 text-center"
                  min="1" max="180"
                />
                <span>°</span>
              </div>
            </div>
          </div>

          {/* Conteneur vidéo */}
          <div className="relative bg-slate-900 rounded-2xl overflow-hidden shadow-2xl aspect-video flex items-center justify-center">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline
              muted
              className={`w-full h-full object-cover ${isAnalyzing ? 'block' : 'hidden'}`}
            />

            {!isAnalyzing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 gap-4">
                <Video size={64} className="animate-pulse" />
                <p className="text-lg">Cliquez sur le bouton en bas pour démarrer l'analyse de posture</p>
              </div>
            )}

            {isAnalyzing && (
              <div 
                className={`absolute top-4 left-4 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 transition-colors ${
                  isCorrect ? 'bg-[#00c853]' : 'bg-red-600'
                }`}
              >
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="font-semibold">{status}</span>
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute top-4 right-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                <span className="font-medium tracking-wider text-xs">LIVE</span>
              </div>
            )}
          </div>
        </div>

        {/* --- BARRE LATÉRALE DROITE (MÉTRIQUES) --- */}
        <div className="w-full md:w-80 bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-6">
          <h2 className="text-xl font-bold text-slate-800 border-b pb-2">Métriques Temps Réel</h2>

          {/* Angle */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#1877f2] rounded-lg shadow-md">
                <Ruler className="text-white" size={20} />
              </div>
              <span className="text-slate-600 font-medium">Angle Actuel</span>
            </div>
            <p className="text-5xl font-bold text-[#1877f2] mt-2">{angle}°</p>
          </div>

          {/* Temps */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#00c853] rounded-lg shadow-md">
                <Clock className="text-white" size={20} />
              </div>
              <span className="text-slate-600 font-medium">Temps de Session</span>
            </div>
            <p className="text-4xl font-bold text-[#00c853] mt-2 font-mono">
              {formatTime(seconds)}
            </p>
          </div>

          {/* Score */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-purple-600 rounded-lg shadow-md">
                <TrendingUp className="text-white" size={20} />
              </div>
              <span className="text-slate-600 font-medium">Score d'Exécution</span>
            </div>

            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all duration-300" 
                style={{ width: `${precision}%` }}
              ></div>
            </div>
            <p className="text-4xl font-bold text-purple-600">{precision}%</p>
          </div>
        </div>
      </div>

      {/* --- BARRE DE COMMANDE INFÉRIEURE --- */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-4 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 flex justify-center">
          {isAnalyzing ? (
            <button 
              onClick={stopAnalysis}
              className="bg-red-600 hover:bg-red-700 text-white px-12 py-3 rounded-full flex items-center gap-3 shadow-md transition-all transform hover:scale-105"
            >
              <StopCircle size={22} />
              <span className="text-lg font-medium">Arrêter l'Analyse</span>
            </button>
          ) : (
            <button 
              onClick={startAnalysis}
              className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-3 rounded-full flex items-center gap-3 shadow-md transition-all transform hover:scale-105"
            >
              <Play size={22} fill="white" />
              <span className="text-lg font-medium">Démarrer l'Analyse</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
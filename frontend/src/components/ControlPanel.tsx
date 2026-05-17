import { useState } from 'react';
import { Play, StopCircle, Sliders, Activity, Dumbbell, Heart } from 'lucide-react';

interface ControlPanelProps {
  onStartAnalysis: (settings: AnalysisSettings) => void;
  onStopAnalysis: () => void;
  isMeasuring: boolean;
}

export interface AnalysisSettings {
  measurementType: 'postural' | 'sportive' | 'kine';
  sensitivity: number;
  angleThreshold: number;
  speedThreshold: number;
}

export default function ControlPanel({ onStartAnalysis, onStopAnalysis, isMeasuring }: ControlPanelProps) {
  const [measurementType, setMeasurementType] = useState<'postural' | 'sportive' | 'kine'>(() => {
    const saved = localStorage.getItem('measurementType');
    return saved ? JSON.parse(saved) : 'postural';
  });

  const handleMeasurementTypeChange = (type: 'postural' | 'sportive' | 'kine') => {
    setMeasurementType(type);
    localStorage.setItem('measurementType', JSON.stringify(type));
  };
  
  const [settings, setSettings] = useState<Record<'postural' | 'sportive' | 'kine', Omit<AnalysisSettings, 'measurementType'>>>(() => {
    const saved = localStorage.getItem('controlPanelSettings');
    return saved ? JSON.parse(saved) : {
      postural: {
        sensitivity: 50,
        angleThreshold: 30,
        speedThreshold: 10
      },
      sportive: {
        sensitivity: 70,
        angleThreshold: 45,
        speedThreshold: 20
      },
      kine: {
        sensitivity: 30,
        angleThreshold: 20,
        speedThreshold: 5
      }
    };
  });

  const handleStart = () => {
    const currentSettings: AnalysisSettings = {
      measurementType: measurementType,
      ...settings[measurementType]
    };
    onStartAnalysis(currentSettings);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <Sliders className="text-indigo-600" size={24} />
        <h2 className="text-xl font-bold text-slate-800">Panneau de Contrôle</h2>
      </div>

      {/* Type de mesure */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-3">Type de mesure</label>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => handleMeasurementTypeChange('postural')}
            className={`p-4 rounded-xl border-2 transition-all ${
              measurementType === 'postural'
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <Activity className={`mx-auto mb-2 ${measurementType === 'postural' ? 'text-indigo-600' : 'text-slate-400'}`} size={24} />
            <p className="text-xs font-medium text-center">Posturale</p>
          </button>
          <button
            onClick={() => handleMeasurementTypeChange('sportive')}
            className={`p-4 rounded-xl border-2 transition-all ${
              measurementType === 'sportive'
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <Dumbbell className={`mx-auto mb-2 ${measurementType === 'sportive' ? 'text-indigo-600' : 'text-slate-400'}`} size={24} />
            <p className="text-xs font-medium text-center">Sportive</p>
          </button>
          <button
            onClick={() => handleMeasurementTypeChange('kine')}
            className={`p-4 rounded-xl border-2 transition-all ${
              measurementType === 'kine'
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <Heart className={`mx-auto mb-2 ${measurementType === 'kine' ? 'text-indigo-600' : 'text-slate-400'}`} size={24} />
            <p className="text-xs font-medium text-center">Kiné</p>
          </button>
        </div>
      </div>

      {/* Sensibilité */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Sensibilité : {settings[measurementType].sensitivity}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={settings[measurementType].sensitivity}
          onChange={(e) => {
            const newSettings = {
              ...settings,
              [measurementType]: {
                ...settings[measurementType],
                sensitivity: parseInt(e.target.value)
              }
            };
            setSettings(newSettings);
            localStorage.setItem('controlPanelSettings', JSON.stringify(newSettings));
          }}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
      </div>

      {/* Seuil d'angle */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Seuil d'angle (°) : {settings[measurementType].angleThreshold}°
        </label>
        <input
          type="range"
          min="10"
          max="90"
          value={settings[measurementType].angleThreshold}
          onChange={(e) => {
            const newSettings = {
              ...settings,
              [measurementType]: {
                ...settings[measurementType],
                angleThreshold: parseInt(e.target.value)
              }
            };
            setSettings(newSettings);
            localStorage.setItem('controlPanelSettings', JSON.stringify(newSettings));
          }}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
      </div>

      {/* Seuil de vitesse */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Seuil de vitesse : {settings[measurementType].speedThreshold}
        </label>
        <input
          type="range"
          min="1"
          max="30"
          value={settings[measurementType].speedThreshold}
          onChange={(e) => {
            const newSettings = {
              ...settings,
              [measurementType]: {
                ...settings[measurementType],
                speedThreshold: parseInt(e.target.value)
              }
            };
            setSettings(newSettings);
            localStorage.setItem('controlPanelSettings', JSON.stringify(newSettings));
          }}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
      </div>

      {/* Boutons Start/Stop */}
      <div className="flex gap-3">
        {!isMeasuring ? (
          <button
            onClick={handleStart}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Play size={20} />
            Démarrer l'analyse
          </button>
        ) : (
          <button
            onClick={onStopAnalysis}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <StopCircle size={20} />
            Arrêter l'analyse
          </button>
        )}
      </div>

      {/* Section d'information */}
      <div className="mt-6 pt-6 border-t border-slate-200">
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-sm text-slate-600 font-medium mb-2">💡 Conseil</p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ajustez les paramètres selon votre type d'analyse.
             
          </p>
        </div>
      </div>
    </div>
  );
}

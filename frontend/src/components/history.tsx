import { Home, History, Settings, User, Activity, Download, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SessionHistory() {
  const userName = "Alex";

  const chartData = [
    { day: 'Lun', score: 72 },
    { day: 'Mar', score: 75 },
    { day: 'Mer', score: 78 },
    { day: 'Jeu', score: 80 },
    { day: 'Ven', score: 82 },
    { day: 'Sam', score: 84 },
    { day: 'Dim', score: 85 }
  ];

  const sessions = [
    { id: 1, date: '03/05/2026', type: 'Ergonomie', duration: '12 min', score: 85, color: 'bg-blue-100 text-blue-700' },
    { id: 2, date: '02/05/2026', type: 'Flexion', duration: '15 min', score: 84, color: 'bg-green-100 text-green-700' },
    { id: 3, date: '01/05/2026', type: 'Ergonomie', duration: '10 min', score: 82, color: 'bg-blue-100 text-blue-700' },
    { id: 4, date: '30/04/2026', type: 'Suivi Kiné', duration: '18 min', score: 80, color: 'bg-purple-100 text-purple-700' },
    { id: 5, date: '29/04/2026', type: 'Flexion', duration: '14 min', score: 78, color: 'bg-green-100 text-green-700' },
    { id: 6, date: '28/04/2026', type: 'Ergonomie', duration: '11 min', score: 75, color: 'bg-blue-100 text-blue-700' },
    { id: 7, date: '27/04/2026', type: 'Flexion', duration: '13 min', score: 72, color: 'bg-green-100 text-green-700' }
  ];

  return (
      <div className="size-full bg-[#f0f2f5]">
      {/* Contenu Principal */}
        {/* En-tête avec bouton export */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Historique des Sessions</h1>
            <p className="text-gray-600">Suivez votre progression et vos performances</p>
          </div>
          <button className="bg-[#1877f2] hover:bg-[#166fe5] text-white px-6 py-3 rounded-lg flex items-center gap-2 shadow-md transition-colors">
            <Download size={20} />
            <span>Exporter le rapport PDF</span>
          </button>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-700">
            <Calendar size={20} />
            <span>Filtrer par :</span>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-[#1877f2] text-white rounded-lg">
              Semaine
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
              Mois
            </button>
          </div>
          <div className="h-6 w-px bg-gray-300"></div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
              Tous
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
              Ergonomie
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
              Flexion
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors">
              Suivi Kiné
            </button>
          </div>
        </div>

        {/* Section Graphique */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="mb-6">Évolution du Score de Posture (7 derniers jours)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '8px 12px'
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#1877f2"
                strokeWidth={3}
                dot={{ fill: '#1877f2', r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tableau des Sessions */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2>Sessions récentes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Date</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Type d'exercice</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Durée</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Score moyen</th>
                  <th className="px-6 py-4 text-left text-sm text-gray-600">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sessions.map((session) => (
                  <tr key={session.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-800">{session.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${session.color}`}>
                        {session.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{session.duration}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-400 to-green-600"
                            style={{ width: `${session.score}%` }}
                          ></div>
                        </div>
                        <span className="text-gray-800">{session.score}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {session.score >= 80 ? (
                        <span className="text-green-600">Excellent</span>
                      ) : session.score >= 70 ? (
                        <span className="text-yellow-600">Bien</span>
                      ) : (
                        <span className="text-orange-600">À améliorer</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  );
}
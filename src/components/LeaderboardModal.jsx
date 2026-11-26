import React from 'react';
import { Trophy, Award, Flame, Skull, Laugh, Sparkles, X } from 'lucide-react';

export const USER_BADGES = [
  {
    id: 'temu_addict',
    title: 'Temu Zavisnik',
    emoji: '📦',
    desc: 'Okačio 3+ promašaja sa kineskih sajtova',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: 'optimist_of_year',
    title: 'Optimista godine',
    emoji: '🤡',
    desc: 'Naručio večernju svilenu haljinu za 400 RSD i očekivao visoku modu',
    color: 'from-yellow-400 to-amber-500'
  },
  {
    id: 'zero_waste_hero',
    title: 'Spasilac otpada',
    emoji: '🌱',
    desc: 'Uspešno poklonio ili preuzeo predmet umesto da završi na deponiji',
    color: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'rofl_king',
    title: 'Kralj komedije',
    emoji: '👑',
    desc: 'Njegov promašaj je sakupio preko 100 „Vrištim” reakcija',
    color: 'from-purple-500 to-pink-500'
  }
];

export default function LeaderboardModal({ isOpen, onClose, posts }) {
  if (!isOpen) return null;

  // Najveći promašaj svih vremena
  const sorted = [...posts].sort((a, b) => {
    const totalA = (a.votes?.saucesce || 0) + (a.votes?.vristim || 0);
    const totalB = (b.votes?.saucesce || 0) + (b.votes?.vristim || 0);
    return totalB - totalA;
  });

  const top3 = sorted.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#151d30] border border-[#232f48] w-full max-w-lg rounded-3xl p-5 sm:p-6 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold text-xl">
            🏆
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Kuća slavnih promašaja</h2>
            <p className="text-xs text-slate-400">Pobednici u bacanju para i titule zajednice</p>
          </div>
        </div>

        {/* Top 3 Pobednika */}
        <div className="mb-6 space-y-2.5">
          <h4 className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-yellow-400" />
            <span>Top 3 najveća promašaja ovog meseca:</span>
          </h4>

          {top3.map((item, index) => {
            const medals = ['🥇', '🥈', '🥉'];
            const total = (item.votes?.saucesce || 0) + (item.votes?.vristim || 0);
            return (
              <div key={item.id} className="p-3 bg-slate-900/90 border border-slate-800 rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{medals[index]}</span>
                  <div>
                    <h5 className="text-xs font-bold text-white line-clamp-1">{item.title}</h5>
                    <span className="text-[10px] text-slate-400">{item.city} • {item.category}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-black text-yellow-400">{total}</span>
                  <span className="text-[10px] text-slate-500 block">suza/smeha</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bedževi zajednice */}
        <div>
          <h4 className="text-xs font-bold text-slate-300 mb-2.5 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            <span>Bedževi koje možeš osvojiti:</span>
          </h4>

          <div className="grid grid-cols-2 gap-2.5">
            {USER_BADGES.map((b) => (
              <div key={b.id} className="p-3 bg-slate-900/60 border border-slate-800/80 rounded-2xl flex flex-col justify-between">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{b.emoji}</span>
                  <span className="text-xs font-bold text-slate-200">{b.title}</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-tight">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

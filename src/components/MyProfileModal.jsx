import React from 'react';
import { X, User, CheckCircle2, Trash2, LogOut, PackageCheck, AlertCircle } from 'lucide-react';

export default function MyProfileModal({ isOpen, onClose, user, userPosts, onToggleTaken, onDeletePost, onLogout }) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#151d30] border border-[#232f48] w-full max-w-lg rounded-3xl p-5 sm:p-6 shadow-2xl relative animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        
        {/* Zatvori */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Zaglavlje profila */}
        <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-slate-800">
          <img
            src={user.user_metadata?.avatar_url || 'https://api.dicebear.com/7.x/bottts/svg?seed=profil'}
            alt="Avatar"
            className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 object-cover"
          />
          <div>
            <h3 className="text-base font-bold text-white">
              {user.user_metadata?.full_name || user.email?.split('@')[0]}
            </h3>
            <span className="text-xs text-slate-400">{user.email}</span>
          </div>
        </div>

        {/* Lista mojih oglasa */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-300">
              Moji okačeni promašaji ({userPosts.length}):
            </h4>
            <span className="text-[11px] text-slate-500">Upravljaj statusom</span>
          </div>

          {userPosts.length === 0 ? (
            <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-dashed border-slate-800 text-slate-400">
              <span className="text-3xl block mb-2">📦</span>
              <p className="text-xs">Još uvek nisi okačio nijedan promašaj.</p>
            </div>
          ) : (
            userPosts.map((post) => {
              const isTaken = post.status === 'taken';
              return (
                <div
                  key={post.id}
                  className={`p-3 rounded-2xl border transition ${
                    isTaken
                      ? 'bg-slate-900/40 border-slate-800/60 opacity-60'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={post.img_reality}
                      alt={post.title}
                      className="w-14 h-14 rounded-xl object-cover border border-slate-800 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white truncate block">
                          {post.title}
                        </span>
                        {isTaken && (
                          <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded">
                            POKLONJENO / OTIŠLO
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {post.city} • {post.created_at}
                      </span>
                    </div>
                  </div>

                  {/* Akcije za ovaj oglas */}
                  <div className="flex items-center justify-end gap-2 mt-2.5 pt-2 border-t border-slate-800/80">
                    <button
                      onClick={() => onToggleTaken(post.id)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                        isTaken
                          ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          : 'bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      <PackageCheck className="w-3.5 h-3.5" />
                      <span>{isTaken ? 'Vrati u aktivne' : 'Označi kao otišlo'}</span>
                    </button>

                    <button
                      onClick={() => onDeletePost(post.id)}
                      className="p-1.5 bg-red-600/10 hover:bg-red-600/20 text-red-400 rounded-lg text-xs transition border border-red-500/20"
                      title="Obriši oglas"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Odjava dugme na dnu */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">Prijavljen nalog</span>
          <button
            onClick={() => {
              onLogout();
              onClose();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-red-950/60 hover:text-red-300 text-slate-400 rounded-xl text-xs font-semibold transition border border-slate-700/60"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Odjavi se</span>
          </button>
        </div>

      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { X, Sparkles, Mail, Check, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../supabaseClient';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  // 1-Click Google Login
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: window.location.origin
          }
        });
        if (error) throw error;
      } else {
        // Pametni demo mod ako baza još nije uneta u .env
        const demoUser = {
          id: 'user-google-demo',
          email: 'korisnik@gmail.com',
          user_metadata: {
            full_name: 'Ana Marković (Google Demo)',
            avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
          }
        };
        localStorage.setItem('kupipaplaci_user', JSON.stringify(demoUser));
        onLoginSuccess(demoUser);
        onClose();
      }
    } catch (err) {
      setError(err.message || 'Greška pri prijavi sa Google-om.');
    } finally {
      setLoading(false);
    }
  };

  // Brza prijava mejlom / profilom bez čekanja (Instant Magic Login)
  const handleEmailQuickLogin = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Unesite email adresu.');
      return;
    }

    const cleanNick = nickname.trim() || email.split('@')[0];
    const userObj = {
      id: `user-${Date.now()}`,
      email: email.trim(),
      user_metadata: {
        full_name: cleanNick,
        avatar_url: `https://api.dicebear.com/7.x/bottts/svg?seed=${cleanNick}`
      }
    };

    localStorage.setItem('kupipaplaci_user', JSON.stringify(userObj));
    onLoginSuccess(userObj);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#151d30] border border-[#232f48] w-full max-w-md rounded-3xl p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-2xl shadow-lg shadow-red-600/30 mx-auto mb-3">
            ✨
          </div>
          <h3 className="text-xl font-extrabold text-white">Prijava bez gnjavaže</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
            Potrebno je samo da možeš da upravljaš svojim oglasima (brisanje, oznaka "Poklonjeno").
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 1-CLICK GOOGLE LOGIN */}
        <div className="space-y-3 mb-6">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-100 text-slate-900 font-bold py-3 px-4 rounded-2xl text-xs sm:text-sm shadow-xl active:scale-98 transition"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Nastavi sa Google-om (1 klik)</span>
          </button>
        </div>

        <div className="relative flex py-2 items-center mb-4">
          <div className="flex-grow border-t border-slate-700/60"></div>
          <span className="flex-shrink mx-3 text-slate-500 text-[11px] uppercase tracking-wider">Ili brzi nalog</span>
          <div className="flex-grow border-t border-slate-700/60"></div>
        </div>

        {/* BRZA PRIJAVA EMAILOM BEZ SMARANJA */}
        <form onSubmit={handleEmailQuickLogin} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Email adresa</label>
            <input
              type="email"
              required
              placeholder="tvoj.mejl@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Nadimak (kako da te zovemo)</label>
            <input
              type="text"
              placeholder="npr. TemuKraljica"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
          >
            <span>Prijavi se odmah</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="mt-4 text-center text-[10px] text-slate-500 flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Bez dosadnog čekanja verifikacionih kodova</span>
        </div>

      </div>
    </div>
  );
}

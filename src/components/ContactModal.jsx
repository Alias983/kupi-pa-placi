import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, MapPin, MessageCircle, Phone, ShieldAlert, AtSign, MessageSquare } from 'lucide-react';

export default function ContactModal({ isOpen, onClose, post }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !post) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(post.contact_value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isPhone = !post.contact_value.startsWith('@') && post.contact_type !== 'instagram';
  const cleanPhone = post.contact_value.replace(/[^0-9]/g, '');
  const cleanHandle = post.contact_value.replace('@', '');

  // Direktni linkovi
  const whatsappLink = `https://wa.me/${cleanPhone.startsWith('0') ? '381' + cleanPhone.substring(1) : cleanPhone}?text=Zdravo!%20Javljam%20se%20sa%20KupiPaPlaci%20za%20oglas:%20${encodeURIComponent(post.title)}`;
  const viberLink = `viber://chat?number=%2B${cleanPhone.startsWith('0') ? '381' + cleanPhone.substring(1) : cleanPhone}`;
  const callLink = `tel:${post.contact_value}`;
  const smsLink = `sms:${post.contact_value}?body=Zdravo,%20javljam%20se%20za%20oglas%20sa%20KupiPaPlaci`;
  const instagramLink = `https://instagram.com/${cleanHandle}`;

  const getDealBadge = () => {
    switch (post.deal_type) {
      case 'poklanjam':
        return <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full text-xs font-bold">🎁 Poklanjam (0 RSD)</span>;
      case 'menjam':
        return <span className="px-2.5 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/40 rounded-full text-xs font-bold">🔄 Menjam za sitnicu</span>;
      case 'simbolicno':
        return <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-full text-xs font-bold">💰 {post.price_rsd || 300} RSD</span>;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#151d30] border border-[#232f48] w-full max-w-md rounded-3xl p-5 sm:p-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Zatvori dugme */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Zaglavlje modala */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-2xl shadow-lg shadow-red-600/30">
            🤝
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Preuzimanje predmeta</h3>
            <p className="text-xs text-slate-400">Izaberite kako želite da kontaktirate oglašivača</p>
          </div>
        </div>

        {/* Informacije o oglasu */}
        <div className="p-3.5 bg-slate-900/90 rounded-2xl border border-slate-800 mb-4 space-y-2">
          <div className="flex items-center justify-between">
            {getDealBadge()}
            <div className="flex items-center text-xs text-slate-400 gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-400" />
              <span>{post.city}</span>
            </div>
          </div>
          <h4 className="text-sm font-bold text-white leading-snug">{post.title}</h4>
        </div>

        {/* Polje sa brojem telefona / instagram nalogom i kopiranjem */}
        <div className="mb-4">
          <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-700/80 rounded-2xl">
            <div className="flex items-center gap-2.5 overflow-hidden">
              {isPhone ? <Phone className="w-4 h-4 text-amber-400" /> : <AtSign className="w-4 h-4 text-pink-400" />}
              <span className="text-sm font-black text-white tracking-wide truncate">
                {post.contact_value}
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition shrink-0 border border-slate-700"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Kopirano!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Kopiraj</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* DUGMIĆI ZA SVE OPCIJE KONTAKTA */}
        <div className="mb-4 space-y-2">
          <div className="text-xs font-semibold text-slate-300 mb-1.5">
            Brzi kontakt (kliknite za direktnu poruku ili poziv):
          </div>

          {isPhone ? (
            <div className="grid grid-cols-2 gap-2">
              {/* WhatsApp */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 rounded-2xl text-xs font-bold transition active:scale-95 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              {/* Viber */}
              <a
                href={viberLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 rounded-2xl text-xs font-bold transition active:scale-95 shadow-sm"
              >
                <Phone className="w-4 h-4 text-purple-400" />
                <span>Viber</span>
              </a>

              {/* Direktni poziv */}
              <a
                href={callLink}
                className="flex items-center justify-center gap-2 p-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-2xl text-xs font-bold transition active:scale-95 shadow-sm"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>Pozovi</span>
              </a>

              {/* SMS Poruka */}
              <a
                href={smsLink}
                className="flex items-center justify-center gap-2 p-3 bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 rounded-2xl text-xs font-bold transition active:scale-95 shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-amber-400" />
                <span>SMS Poruka</span>
              </a>
            </div>
          ) : (
            /* Instagram profil */
            <a
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 p-3.5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white rounded-2xl text-xs font-bold shadow-lg shadow-pink-900/30 transition active:scale-98"
            >
              <AtSign className="w-4 h-4" />
              <span>Otvori Instagram DM profil</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </a>
          )}
        </div>

        {/* Bezbednosna napomena */}
        <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-[11px] text-amber-300/90 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            Predlažemo lično preuzimanje u gradu ili slanje preko paketomata (~250 RSD).
          </span>
        </div>

      </div>
    </div>
  );
}

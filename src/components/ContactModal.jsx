import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, MapPin, MessageCircle, Phone, ShieldAlert, AtSign } from 'lucide-react';

export default function ContactModal({ isOpen, onClose, post }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !post) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(post.contact_value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDirectLink = () => {
    if (post.contact_type === 'whatsapp') {
      const cleanPhone = post.contact_value.replace(/[^0-9]/g, '');
      return `https://wa.me/${cleanPhone}?text=Zdravo!%20Javljam%20se%20sa%20KupiPaPlaci%20za%20oglas:%20${encodeURIComponent(post.title)}`;
    }
    if (post.contact_type === 'viber') {
      const cleanPhone = post.contact_value.replace(/[^0-9]/g, '');
      return `viber://chat?number=${cleanPhone}`;
    }
    if (post.contact_type === 'instagram') {
      const cleanHandle = post.contact_value.replace('@', '');
      return `https://instagram.com/${cleanHandle}`;
    }
    return null;
  };

  const directLink = getDirectLink();

  const getContactIcon = () => {
    if (post.contact_type === 'instagram') return <AtSign className="w-5 h-5 text-pink-400" />;
    if (post.contact_type === 'whatsapp') return <MessageCircle className="w-5 h-5 text-emerald-400" />;
    return <Phone className="w-5 h-5 text-purple-400" />;
  };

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
            <p className="text-xs text-slate-400">Kontaktirajte oglašivača za dogovor</p>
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

        {/* Glavna kontakt sekcija */}
        <div className="mb-5 space-y-3">
          <div className="text-xs font-semibold text-slate-300">
            Direktan kontakt ({post.contact_type.toUpperCase()}):
          </div>

          {/* Polje sa vrednošću i opcijom za kopiranje */}
          <div className="flex items-center justify-between p-3 bg-slate-900 border border-slate-700/80 rounded-2xl">
            <div className="flex items-center gap-2.5 overflow-hidden">
              {getContactIcon()}
              <span className="text-sm font-bold text-white tracking-wide truncate">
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

          {/* Dugme za direktan skok u aplikaciju ako je instalirana */}
          {directLink && (
            <a
              href={directLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold py-3 px-4 rounded-2xl text-xs shadow-xl shadow-red-900/40 active:scale-98 transition"
            >
              <span>Otvori u {post.contact_type === 'whatsapp' ? 'WhatsApp-u' : post.contact_type === 'instagram' ? 'Instagramu' : 'Viberu'}</span>
              <ExternalLink className="w-4 h-4" />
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

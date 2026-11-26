import React, { useState } from 'react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { generateViralMemeCard } from '../utils/imageHelpers';
import { Share2, MapPin, Download, Flame, Skull, Laugh, HeartHandshake, CheckCircle, MessageSquare, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PostCard({ post, onVote, onOpenComments, onOpenContact }) {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleMemeDownload = async () => {
    try {
      setDownloading(true);
      const dataUrl = await generateViralMemeCard(post.img_expected, post.img_reality, post.title);
      const link = document.createElement('a');
      link.download = `kupipaplaci-${post.id}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(err);
      alert('Greška pri generisanju razglednice.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: `Vidi ovaj promašaj na KupiPaPlaci: ${post.title}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${window.location.origin}#${post.id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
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

  const commentsCount = post.comments?.length || 0;

  return (
    <div id={post.id} className="bg-[#151d30] border border-[#232f48] rounded-2xl overflow-hidden shadow-xl hover:border-slate-600 transition-all duration-300 flex flex-col group">
      {/* Before / After Interaktivni Slajder */}
      <BeforeAfterSlider
        expectedUrl={post.img_expected}
        realityUrl={post.img_reality}
        title={post.title}
      />

      {/* Sadržaj kartice */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Tagovi i lokacija */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              {getDealBadge()}
              <span className="px-2 py-0.5 bg-slate-800 text-slate-300 text-xs rounded-md">
                {post.category}
              </span>
            </div>
            <div className="flex items-center text-xs text-slate-400 gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-400" />
              <span>{post.city}</span>
            </div>
          </div>

          {/* Naslov */}
          <h3 className="text-lg font-bold text-white mb-2 leading-snug">
            {post.title}
          </h3>

          {/* Opis */}
          <p className="text-sm text-slate-300 line-clamp-3 mb-4 leading-relaxed">
            {post.description}
          </p>
        </div>

        {/* Glumački "Viral" bar za reakcije */}
        <div className="pt-3 border-t border-slate-800/80">
          <div className="text-xs text-slate-400 mb-2 font-medium flex items-center justify-between">
            <span>Reakcije na promašaj:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenComments(post)}
                className="flex items-center gap-1 text-[11px] text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 px-2 py-0.5 rounded-lg transition"
              >
                <MessageSquare className="w-3 h-3 text-yellow-400" />
                <span>{commentsCount} {commentsCount === 1 ? 'komentar' : 'komentara'}</span>
              </button>
              <span className="text-[11px] text-slate-500">{post.created_at}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mb-4">
            <button
              onClick={() => onVote(post.id, 'saucesce')}
              className="flex items-center justify-center gap-1.5 py-2 px-1 bg-slate-800/60 hover:bg-slate-800 active:scale-95 text-slate-200 rounded-xl text-xs font-semibold transition border border-slate-700/50"
              title="Iskreno saučešće za bačene pare"
            >
              <Skull className="w-4 h-4 text-purple-400" />
              <span>{post.votes?.saucesce || 0}</span>
            </button>

            <button
              onClick={() => {
                onVote(post.id, 'vristim');
                confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
              }}
              className="flex items-center justify-center gap-1.5 py-2 px-1 bg-slate-800/60 hover:bg-slate-800 active:scale-95 text-slate-200 rounded-xl text-xs font-semibold transition border border-slate-700/50"
              title="Plačem od smeha"
            >
              <Laugh className="w-4 h-4 text-yellow-400" />
              <span>{post.votes?.vristim || 0}</span>
            </button>

            <button
              onClick={() => onVote(post.id, 'dajMeni')}
              className="flex items-center justify-center gap-1.5 py-2 px-1 bg-slate-800/60 hover:bg-slate-800 active:scale-95 text-slate-200 rounded-xl text-xs font-semibold transition border border-slate-700/50"
              title="Daj meni, meni valja!"
            >
              <HeartHandshake className="w-4 h-4 text-emerald-400" />
              <span>{post.votes?.dajMeni || 0}</span>
            </button>
          </div>

          {/* Akcije: Kontakt (otvara moderan ContactModal) i Preuzmi za Story */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenContact(post)}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold py-2.5 px-3 rounded-xl text-xs shadow-lg shadow-red-900/30 active:scale-98 transition"
            >
              <span>Preuzmi predmet</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleMemeDownload}
              disabled={downloading}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium border border-slate-700 transition"
              title="Preuzmi 'Očekivano vs Stvarno' sliku za TikTok / Story"
            >
              <Download className={`w-4 h-4 ${downloading ? 'animate-bounce text-yellow-400' : 'text-slate-300'}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium border border-slate-700 transition relative"
              title="Podeli oglas"
            >
              {copied ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-slate-300" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { X, Upload, Sparkles, AlertCircle, Camera, Check } from 'lucide-react';
import { compressImage } from '../utils/imageHelpers';

export default function CreatePostModal({ isOpen, onClose, onAddPost }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Kućni haos',
    deal_type: 'poklanjam',
    price_rsd: 300,
    city: 'Beograd',
    contact_type: 'instagram',
    contact_value: ''
  });

  const [expectedImgPreview, setExpectedImgPreview] = useState(null);
  const [realityImgPreview, setRealityImgPreview] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleImageChange = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setIsCompressing(true);
      setError('');
      // Kompresija na klijentu za brzo slanje i uštedu memorije
      const compressedWebP = await compressImage(file, 1080, 0.8);
      if (type === 'expected') {
        setExpectedImgPreview(compressedWebP);
      } else {
        setRealityImgPreview(compressedWebP);
      }
    } catch (err) {
      console.error(err);
      setError('Neuspešna obrada slike. Probajte drugu sliku.');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!expectedImgPreview || !realityImgPreview) {
      setError('Morate dodati obe slike: sliku sa sajta i stvarnu sliku onoga što je stiglo!');
      return;
    }
    if (!formData.title.trim()) {
      setError('Unesite naziv ili opis promašaja.');
      return;
    }
    if (!formData.contact_value.trim()) {
      setError('Unesite kontakt kako bi zainteresovani mogli da vas nađu.');
      return;
    }

    const newPost = {
      id: `post-${Date.now()}`,
      ...formData,
      price_rsd: formData.deal_type === 'simbolicno' ? Number(formData.price_rsd) : 0,
      img_expected: expectedImgPreview,
      img_reality: realityImgPreview,
      votes: {
        saucesce: 1,
        vristim: 2,
        dajMeni: 0
      },
      created_at: 'Upravo sada',
      status: 'active'
    };

    onAddPost(newPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#151d30] border border-[#232f48] w-full max-w-lg rounded-3xl p-5 sm:p-6 shadow-2xl relative my-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-red-600/20 text-red-400 flex items-center justify-center font-bold">
            😭
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Okači svoj promašaj</h2>
            <p className="text-xs text-slate-400">Reši se viška iz fioke i nasmej naciju</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* UPLOAD SEKCIJA (Očekivano vs Stvarno) */}
          <div className="grid grid-cols-2 gap-3">
            {/* 1. Slika sa neta */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <span>✨ Sa sajta</span>
                <span className="text-[10px] text-emerald-400 font-normal">(očekivano)</span>
              </label>
              <label className="relative border-2 border-dashed border-slate-700 hover:border-emerald-500 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition bg-slate-900/60">
                {expectedImgPreview ? (
                  <img src={expectedImgPreview} alt="Očekivano" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-2">
                    <Upload className="w-6 h-6 text-emerald-400 mx-auto mb-1" />
                    <span className="text-[11px] text-slate-400 block font-medium">Klikni za sliku sa neta</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageChange(e, 'expected')}
                />
              </label>
            </div>

            {/* 2. Slika šta je stiglo */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <span>😭 Uživo</span>
                <span className="text-[10px] text-red-400 font-normal">(šta je stiglo)</span>
              </label>
              <label className="relative border-2 border-dashed border-slate-700 hover:border-red-500 rounded-2xl h-36 flex flex-col items-center justify-center cursor-pointer overflow-hidden transition bg-slate-900/60">
                {realityImgPreview ? (
                  <img src={realityImgPreview} alt="Stvarno" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-2">
                    <Camera className="w-6 h-6 text-red-400 mx-auto mb-1" />
                    <span className="text-[11px] text-slate-400 block font-medium">Slikaj šta je stiglo</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageChange(e, 'reality')}
                />
              </label>
            </div>
          </div>

          {isCompressing && (
            <p className="text-xs text-yellow-400 animate-pulse text-center">
              ⚡ Optimizujem i smanjujem sliku na klijentu...
            </p>
          )}

          {/* Naziv promašaja */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Naslov (kratko i duhovito)
            </label>
            <input
              type="text"
              placeholder="npr. 'Svilena haljina' (stigao padobran za mačku)"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Opis */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Opis tragedije
            </label>
            <textarea
              rows={2}
              placeholder="Ispričaj ukratko kako te je prodavac prevario i šta ne valja..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500 resize-none"
            />
          </div>

          {/* Kategorija i Grad */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Kategorija</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              >
                <option value="Moda">👗 Moda & Obuća</option>
                <option value="Gadgeti">📱 Gadgeti & Tehnika</option>
                <option value="Kućni haos">🛋️ Kućni haos</option>
                <option value="WTF">👽 WTF (Najčudnije)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Grad / Deo grada</label>
              <input
                type="text"
                placeholder="npr. Beograd (Centar)"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Tip dogovora (Poklanjam, Menjam, Simbolično) */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Šta želiš za ovo?</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, deal_type: 'poklanjam' })}
                className={`py-2 px-1 text-xs font-bold rounded-xl border text-center transition ${
                  formData.deal_type === 'poklanjam'
                    ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                🎁 Poklanjam
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, deal_type: 'menjam' })}
                className={`py-2 px-1 text-xs font-bold rounded-xl border text-center transition ${
                  formData.deal_type === 'menjam'
                    ? 'bg-blue-600/30 border-blue-500 text-blue-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                🔄 Menjam
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, deal_type: 'simbolicno' })}
                className={`py-2 px-1 text-xs font-bold rounded-xl border text-center transition ${
                  formData.deal_type === 'simbolicno'
                    ? 'bg-amber-600/30 border-amber-500 text-amber-300'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                💰 Simbolično
              </button>
            </div>

            {formData.deal_type === 'simbolicno' && (
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs text-slate-400">Cena:</span>
                <input
                  type="number"
                  min="50"
                  max="500"
                  step="50"
                  value={formData.price_rsd}
                  onChange={(e) => setFormData({ ...formData, price_rsd: e.target.value })}
                  className="w-24 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white"
                />
                <span className="text-xs text-slate-400">RSD (maksimalno 500 din)</span>
              </div>
            )}
          </div>

          {/* Kontakt info */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Gde da ti pišu?</label>
              <select
                value={formData.contact_type}
                onChange={(e) => setFormData({ ...formData, contact_type: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-2 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              >
                <option value="instagram">Instagram</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="viber">Viber</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                {formData.contact_type === 'instagram' ? 'Instagram Username' : 'Broj telefona'}
              </label>
              <input
                type="text"
                placeholder={formData.contact_type === 'instagram' ? '@tvoj_profil' : '06xxxxxxxx'}
                value={formData.contact_value}
                onChange={(e) => setFormData({ ...formData, contact_value: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Submit dugme */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold rounded-2xl text-sm shadow-xl shadow-red-900/40 active:scale-98 transition flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Objavi promašaj besplatno</span>
          </button>
        </form>
      </div>
    </div>
  );
}

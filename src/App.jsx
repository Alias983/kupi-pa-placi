import React, { useState, useEffect } from 'react';
import { INITIAL_POSTS, CATEGORIES, DEAL_TYPES } from './data/initialPosts';
import PostCard from './components/PostCard';
import CreatePostModal from './components/CreatePostModal';
import CommentsDrawer from './components/CommentsDrawer';
import ShippingModal from './components/ShippingModal';
import LeaderboardModal from './components/LeaderboardModal';
import ContactModal from './components/ContactModal';
import AuthModal from './components/AuthModal';
import MyProfileModal from './components/MyProfileModal';
import InstallPrompt from './components/InstallPrompt';
import { Plus, Flame, Sparkles, Search, RotateCcw, Box, Trophy, User, LogIn, CheckCircle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from './supabaseClient';

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('kupipaplaci_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('kupipaplaci_posts_v2');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_POSTS.map(p => ({
      ...p,
      comments: [
        { id: `c-init-1`, author: 'TemuNinja', text: 'Hahahah pa ovo nije ni blizu, ja bih tražio refund odmah 😂', time: 'Pre 1h', likes: 4 },
        { id: `c-init-2`, author: 'KupacIzSenke', text: 'Uvek gledaj recenzije sa slikama u komentarima pre naručivanja!', time: 'Pre 30m', likes: 2 }
      ]
    }));
  });

  const [activeCategory, setActiveCategory] = useState('Sve kategorije');
  const [activeDealType, setActiveDealType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('viral');

  // Modali
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isShippingModalOpen, setIsShippingModalOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isInstallPromptOpen, setIsInstallPromptOpen] = useState(false);
  const [selectedPostForContact, setSelectedPostForContact] = useState(null);
  const [selectedPostForComments, setSelectedPostForComments] = useState(null);

  // Provera Supabase Auth sesije ako je podešen
  useEffect(() => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setCurrentUser(session.user);
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setCurrentUser(session.user);
          localStorage.setItem('kupipaplaci_user', JSON.stringify(session.user));
        } else {
          setCurrentUser(null);
          localStorage.removeItem('kupipaplaci_user');
        }
      });

      return () => subscription.unsubscribe();
    }
  }, []);

  // Učitaj oglase iz Supabase baze (ako postoji tabela), uz fallback na seedovane
  useEffect(() => {
    async function fetchPosts() {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data, error } = await supabase
            .from('posts')
            .select('*')
            .order('created_at', { ascending: false });

          if (!error && data && data.length > 0) {
            setPosts(data);
          }
        } catch (err) {
          console.warn('Supabase fallback na lokalne podatke:', err);
        }
      }
    }
    fetchPosts();
  }, []);

  useEffect(() => {
    localStorage.setItem('kupipaplaci_posts_v2', JSON.stringify(posts));
  }, [posts]);

  // OPCIJA B: Klik na "Okači promašaj" prvo proverava da li je korisnik prijavljen
  const handleOpenCreatePost = () => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
    } else {
      setIsCreateModalOpen(true);
    }
  };

  const handleVote = (postId, reactionType) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const currentCount = post.votes?.[reactionType] || 0;
          return {
            ...post,
            votes: {
              ...post.votes,
              [reactionType]: currentCount + 1
            }
          };
        }
        return post;
      })
    );
  };

  const handleAddComment = (postId, commentObj) => {
    setPosts((prevPosts) => {
      const updated = prevPosts.map((p) => {
        if (p.id === postId) {
          const newComments = [commentObj, ...(p.comments || [])];
          return { ...p, comments: newComments };
        }
        return p;
      });
      const curr = updated.find(p => p.id === postId);
      if (curr) setSelectedPostForComments(curr);
      return updated;
    });
  };

  const handleAddPost = async (newPost) => {
    const postWithUser = {
      ...newPost,
      user_id: currentUser ? currentUser.id : null,
      comments: []
    };
    
    // Upis u Supabase ako je aktivan
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('posts').insert([postWithUser]);
      } catch (err) {
        console.warn('Greška pri upisu u Supabase:', err);
      }
    }

    setPosts([postWithUser, ...posts]);
  };

  // Upravljanje mojim objavama u profilu
  const handleToggleTaken = (postId) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return { ...p, status: p.status === 'taken' ? 'active' : 'taken' };
        }
        return p;
      })
    );
  };

  const handleDeletePost = (postId) => {
    if (confirm('Da li ste sigurni da želite da obrišete ovaj promašaj?')) {
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    }
  };

  const handleLogout = () => {
    if (isSupabaseConfigured && supabase) {
      supabase.auth.signOut();
    }
    localStorage.removeItem('kupipaplaci_user');
    setCurrentUser(null);
  };

  const userPosts = currentUser ? posts.filter((p) => p.user_id === currentUser.id) : [];

  const filteredPosts = posts
    .filter((post) => {
      const matchesCat = activeCategory === 'Sve kategorije' || post.category === activeCategory;
      const matchesDeal = activeDealType === 'all' || post.deal_type === activeDealType;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.city.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesDeal && matchesSearch;
    })
    .sort((a, b) => {
      if (activeTab === 'viral') {
        const totalVotesA = (a.votes?.saucesce || 0) + (a.votes?.vristim || 0);
        const totalVotesB = (b.votes?.saucesce || 0) + (b.votes?.vristim || 0);
        return totalVotesB - totalVotesA;
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-red-500 selection:text-white">
      
      {/* TOP NOTIFICATION BAR */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-amber-950 py-1.5 px-4 text-center text-[11px] border-b border-red-900/30 flex items-center justify-center gap-2">
        <span>💡 <strong>Savet:</strong> Za jeftinu razmenu koristite paketomate (~250 RSD) ili lično preuzimanje na kafi!</span>
        <button 
          onClick={() => setIsShippingModalOpen(true)}
          className="underline font-bold text-amber-400 hover:text-amber-300 ml-1"
        >
          Saznaj više
        </button>
      </div>

      {/* GLAVNO ZAGLAVLJE */}
      <header className="sticky top-0 z-30 bg-[#0b0f19]/90 backdrop-blur-md border-b border-[#1f293d]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          
          {/* Logo & Slogan */}
          <div 
            onClick={() => { setActiveCategory('Sve kategorije'); setActiveDealType('all'); }}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-xl shadow-lg shadow-red-600/30">
              😭
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                  KupiPaPlači<span className="text-red-500">.rs</span>
                </span>
                <span className="text-[10px] uppercase font-extrabold bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-full border border-red-500/30">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Berza online promašaja i razmena viška
              </p>
            </div>
          </div>

          {/* Akcije u hederu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsInstallPromptOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-red-600/20 to-amber-600/20 hover:from-red-600/30 hover:to-amber-600/30 text-amber-300 rounded-2xl text-xs font-bold border border-amber-500/30 transition shadow-sm"
              title="Instaliraj aplikaciju na telefon"
            >
              <span className="text-sm">📱</span>
              <span className="hidden lg:inline">Instaliraj App</span>
            </button>

            <button
              onClick={() => setIsLeaderboardOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-yellow-400 rounded-2xl text-xs font-bold border border-slate-800 transition"
              title="Kuća slavnih i bedževi"
            >
              <Trophy className="w-4 h-4" />
              <span className="hidden md:inline">Kuća slavnih</span>
            </button>

            <button
              onClick={() => setIsShippingModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 rounded-2xl text-xs font-bold border border-slate-800 transition"
              title="Kalkulator slanja"
            >
              <Box className="w-4 h-4" />
              <span className="hidden md:inline">Paketomati</span>
            </button>

            {/* KORISNIČKI NALOG / PRIJAVA (OPCIJA B) */}
            {currentUser ? (
              <button
                onClick={() => setIsProfileModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-2xl text-xs font-bold text-slate-200 transition"
              >
                <img
                  src={currentUser.user_metadata?.avatar_url || 'https://api.dicebear.com/7.x/bottts/svg?seed=profil'}
                  alt="Avatar"
                  className="w-5 h-5 rounded-full bg-slate-800 object-cover"
                />
                <span className="hidden sm:inline max-w-[90px] truncate">
                  {currentUser.user_metadata?.full_name || 'Moj Profil'}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-2xl text-xs font-bold text-slate-300 transition"
              >
                <LogIn className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Prijava</span>
              </button>
            )}

            {/* Okači oglas dugme */}
            <button
              onClick={handleOpenCreatePost}
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold px-3.5 sm:px-4 py-2 rounded-2xl text-xs sm:text-sm shadow-xl shadow-red-900/40 active:scale-95 transition"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Okači promašaj</span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO BANER */}
      <section className="bg-gradient-to-b from-[#151d30]/70 to-transparent border-b border-[#1f293d]/50 py-8 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full text-red-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>Nisi jedini koga je prevarila slika sa interneta!</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
            Naručio si glupost sa neta? <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-300 to-red-500">
              Nasmej ljude i razmeni je.
            </span>
          </h1>
          <p className="text-sm text-slate-400 max-w-xl mx-auto mb-6">
            Okači fotku <strong className="text-slate-200">„Šta sam naručio“ vs „Šta je stiglo“</strong>. Pokloni nekome kome treba ili menjaj lokalno u svom gradu.
          </p>

          {/* Brza pretraga */}
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pretraži promašaje (npr. haljina, lampa, Beograd...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#151d30] border border-[#232f48] rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500 shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* FILTERI I KATEGORIJE */}
      <div className="max-w-5xl mx-auto px-4 py-6 w-full">
        {/* Tabovi */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center bg-[#151d30] p-1 rounded-2xl border border-[#232f48]">
            <button
              onClick={() => setActiveTab('viral')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'viral'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-yellow-300" />
              <span>Top promašaji nedelje</span>
            </button>
            <button
              onClick={() => setActiveTab('newest')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'newest'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Najnovije</span>
            </button>
          </div>

          {/* Tip ponude */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {DEAL_TYPES.map((deal) => (
              <button
                key={deal.id}
                onClick={() => setActiveDealType(deal.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition border ${
                  activeDealType === deal.id
                    ? 'bg-slate-800 border-slate-500 text-white'
                    : 'bg-[#151d30]/60 border-[#232f48] text-slate-400 hover:text-slate-200'
                }`}
              >
                {deal.label}
              </button>
            ))}
          </div>
        </div>

        {/* Kategorije bedževi */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                activeCategory === cat
                  ? 'bg-white text-slate-900 shadow-md scale-105'
                  : 'bg-[#151d30] text-slate-300 hover:bg-slate-800 border border-[#232f48]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FEED OGLASA */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-[#151d30]/40 rounded-3xl border border-dashed border-[#232f48] p-8">
            <span className="text-4xl mb-3 block">🧐</span>
            <h3 className="text-lg font-bold text-white mb-1">Nema pronađenih promašaja</h3>
            <p className="text-xs text-slate-400 mb-4">Probaj sa drugim filterom ili budi prvi koji će okačiti nešto!</p>
            <button
              onClick={handleOpenCreatePost}
              className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-bold"
            >
              Okači prvi predmet
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onVote={handleVote}
                onOpenComments={(p) => setSelectedPostForComments(p)}
                onOpenContact={(p) => setSelectedPostForContact(p)}
              />
            ))}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-[#1f293d] bg-[#0b0f19] py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p>© 2026 KupiPaPlači.rs — Za smeh, reciklažu i čiste fioke.</p>
            <p className="mt-1 text-slate-400">
              Dizajn i razvoj:{' '}
              <a 
                href="https://studio036.rs" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="font-bold text-amber-400 hover:text-amber-300 transition underline underline-offset-2"
              >
                Studio 036
              </a>
            </p>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={() => setIsLeaderboardOpen(true)} className="hover:text-yellow-400 transition">🏆 Kuća slavnih</button>
            <span>•</span>
            <button onClick={() => setIsShippingModalOpen(true)} className="hover:text-amber-400 transition">📦 Paketomati</button>
            <span>•</span>
            <span>PWA Spreman</span>
          </div>
        </div>
      </footer>

      {/* Modal za prijavu (Opcija B: iskače tek kad želi da okači) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          // Odmah otvaramo formu za kreiranje oglasa
          setIsCreateModalOpen(true);
        }}
      />

      {/* Modal za profil i upravljanje oglasima */}
      <MyProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={currentUser}
        userPosts={userPosts}
        onToggleTaken={handleToggleTaken}
        onDeletePost={handleDeletePost}
        onLogout={handleLogout}
      />

      {/* Modal za objavu */}
      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onAddPost={handleAddPost}
      />

      {/* Modal za paketomate / slanje */}
      <ShippingModal
        isOpen={isShippingModalOpen}
        onClose={() => setIsShippingModalOpen(false)}
      />

      {/* Modal za Leaderboard / Kuću slavnih */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        posts={posts}
      />

      {/* Moderan pop-up za Preuzimanje i Kontakt */}
      <ContactModal
        isOpen={Boolean(selectedPostForContact)}
        onClose={() => setSelectedPostForContact(null)}
        post={selectedPostForContact}
      />

      {/* Drawer sa komentarima */}
      {selectedPostForComments && (
        <CommentsDrawer
          isOpen={Boolean(selectedPostForComments)}
          onClose={() => setSelectedPostForComments(null)}
          post={selectedPostForComments}
          onAddComment={handleAddComment}
        />
      )}

      {/* PWA Prompt za instalaciju na telefon (automatski pri ulasku + ručno na klik) */}
      <InstallPrompt 
        forceOpen={isInstallPromptOpen}
        onManualClose={() => setIsInstallPromptOpen(false)}
      />
    </div>
  );
}

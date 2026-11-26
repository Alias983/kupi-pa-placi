import React, { useState } from 'react';
import { MessageSquare, Send, Heart, Flame, ShieldAlert, User } from 'lucide-react';

export default function CommentsDrawer({ isOpen, onClose, post, onAddComment }) {
  const [newComment, setNewComment] = useState('');
  const [authorName, setAuthorName] = useState(localStorage.getItem('kupipaplaci_author') || '');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const nickname = authorName.trim() || 'Anonimni kupac';
    localStorage.setItem('kupipaplaci_author', nickname);

    const commentObj = {
      id: `comm-${Date.now()}`,
      author: nickname,
      text: newComment.trim(),
      time: 'Upravo sada',
      likes: 1
    };

    onAddComment(post.id, commentObj);
    setNewComment('');
  };

  const commentsList = post.comments || [];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm transition-all duration-300">
      <div className="bg-[#151d30] border-l border-[#232f48] w-full max-w-md h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 border-b border-[#232f48] flex items-center justify-between bg-[#111827]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center font-bold">
              💬
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Reddit-style komentari</h3>
              <p className="text-[11px] text-slate-400 truncate max-w-[240px]">{post.title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 transition"
          >
            ✕
          </button>
        </div>

        {/* Lista komentara */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
          {commentsList.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <span className="text-3xl block mb-2">🦗</span>
              <p className="text-xs">Još nema komentara. Budi prvi koji će se nasmejati!</p>
            </div>
          ) : (
            commentsList.map((c) => (
              <div key={c.id} className="bg-slate-900/80 border border-slate-800 p-3 rounded-2xl">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-500 to-red-500 flex items-center justify-center text-[10px] text-white font-bold">
                      {c.author.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-bold text-slate-200">{c.author}</span>
                  </div>
                  <span className="text-[10px] text-slate-500">{c.time}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pl-6">{c.text}</p>
              </div>
            ))
          )}
        </div>

        {/* Forma za slanje komentara */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-[#232f48] bg-[#111827] space-y-2">
          <div className="flex items-center gap-2">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Tvoj nadimak (npr. ZrtvaTemua99)"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Napiši duhovit komentar..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
            />
            <button
              type="submit"
              className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-xl transition shadow active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

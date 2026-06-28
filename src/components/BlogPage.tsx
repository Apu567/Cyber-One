import React, { useState, useMemo } from 'react';
import { Search, Heart, Clock, ArrowRight, User, X, MessageSquare, Send, Check } from 'lucide-react';
import { blogPosts } from '../blogData';
import { BlogPost } from '../types';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  
  // Dynamic state for likes
  const [likesState, setLikesState] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    blogPosts.forEach(post => {
      initial[post.id] = post.likes;
    });
    return initial;
  });
  
  const [userLiked, setUserLiked] = useState<Record<string, boolean>>({});

  // Dynamic state for comments
  const [commentsState, setCommentsState] = useState<Record<string, Array<{ author: string; text: string; date: string }>>>({
    "digital-retouching-scale": [
      { author: "Devon Lane", text: "The balance between automation and hand-retouching is indeed the gold standard. Great insights!", date: "Yesterday" },
      { author: "Kathryn Murphy", text: "Do you offer direct API integration for Shopify storefronts?", date: "2 days ago" }
    ],
    "ecommerce-secrets-double-sales": [
      { author: "Robert Fox", text: "Adding real contact shadows literally changed our CTR overnight. Unbelievably true.", date: "June 23, 2026" }
    ]
  });

  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);

  // Extract all categories
  const categories = useMemo(() => {
    const cats = new Set(blogPosts.map(p => p.category));
    return ['All', ...Array.from(cats)];
  }, []);

  // Filter posts based on search & category
  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const hasLiked = userLiked[postId];
    setLikesState(prev => ({
      ...prev,
      [postId]: prev[postId] + (hasLiked ? -1 : 1)
    }));
    setUserLiked(prev => ({
      ...prev,
      [postId]: !hasLiked
    }));
  };

  const handleAddComment = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const newComment = {
      author: newCommentName,
      text: newCommentText,
      date: "Just now"
    };

    setCommentsState(prev => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] || [])]
    }));

    setNewCommentName('');
    setNewCommentText('');
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 3000);
  };

  return (
    <div className="w-full space-y-10 animate-fade-in">
      
      {/* 1. Styled Header Block (Matching the visual tone of the CyberOne template) */}
      <div className="max-w-4xl mx-auto pt-4 select-none">
        <div className="relative overflow-hidden bg-slate-50 border border-slate-200/60 rounded-3xl p-6 md:p-10 text-center space-y-4 shadow-sm">
          <div className="absolute top-0 right-0 w-36 h-36 bg-cyber-orange/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <span className="text-xs font-black uppercase tracking-widest text-cyber-orange">Resources & Insights</span>
          <h2 className="relative text-3xl md:text-4xl font-extrabold font-sans text-cyber-navy tracking-tight z-10">
            The CyberOne <span className="text-cyber-orange">Retouching</span> Blog
          </h2>

          <div className="relative flex items-center justify-center space-x-4 max-w-xs mx-auto z-10">
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
            <div className="p-2 bg-white rounded-full border border-gray-150 text-gray-400 shadow-sm">
              <Clock className="w-5 h-5 stroke-[2] text-cyber-orange" />
            </div>
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
          </div>

          <p className="relative text-gray-500 text-xs md:text-sm font-semibold max-w-2xl mx-auto leading-relaxed z-10">
            Insights, professional guides, and industry case studies from our studio editors. Learn how to optimize catalog performance, accelerate production pipelines, and design visuals that convert.
          </p>
        </div>
      </div>

      {/* 2. Interactive Search & Categories Filter Panel */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-white rounded-2xl border border-gray-150 shadow-sm p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none shrink-0 max-w-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-cyber-orange text-white shadow-sm"
                    : "bg-gray-50 text-gray-500 hover:text-cyber-navy hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative md:w-80">
            <input
              type="text"
              placeholder="Search guides, tags or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 text-xs font-medium rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white transition"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          </div>

        </div>
      </div>

      {/* 3. Blog Grid Showcase */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-12">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-500 text-sm font-bold">No articles found matching your criteria.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-3 text-xs text-cyber-orange font-bold hover:underline"
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => {
              const currentLikes = likesState[post.id] ?? post.likes;
              const hasLiked = userLiked[post.id];

              return (
                <div 
                  key={post.id} 
                  className="bg-white rounded-2xl border border-gray-150 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition duration-300 group"
                >
                  {/* Blog Image */}
                  <div className="relative h-48 overflow-hidden bg-gray-100 cursor-pointer" onClick={() => setSelectedPost(post)}>
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-cyber-navy text-white rounded-full shadow-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-mono font-bold">
                        <span>{post.date}</span>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      
                      <h3 
                        className="text-base font-extrabold text-cyber-navy hover:text-cyber-orange cursor-pointer transition line-clamp-2"
                        onClick={() => setSelectedPost(post)}
                      >
                        {post.title}
                      </h3>
                      
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 font-medium">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Author & Actions row */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      {/* Author Block */}
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-cyber-navy/10 flex items-center justify-center text-xs font-black text-cyber-navy">
                          {post.author.avatar}
                        </div>
                        <div className="text-left">
                          <p className="text-xs font-bold text-neutral-900 leading-tight">{post.author.name}</p>
                          <p className="text-[10px] text-gray-400 font-mono font-bold">{post.author.role}</p>
                        </div>
                      </div>

                      {/* Interactive Buttons */}
                      <div className="flex items-center space-x-3 text-xs">
                        <button 
                          onClick={(e) => handleLike(post.id, e)}
                          className={`flex items-center space-x-1 font-mono font-bold transition ${
                            hasLiked ? "text-rose-500 scale-110" : "text-gray-400 hover:text-rose-500"
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${hasLiked ? "fill-rose-500" : ""}`} />
                          <span>{currentLikes}</span>
                        </button>
                        
                        <button 
                          onClick={() => setSelectedPost(post)}
                          className="p-1.5 bg-gray-50 hover:bg-cyber-orange/10 text-gray-500 hover:text-cyber-orange rounded-lg transition"
                          title="Read Article"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Full Article Modal Reader (For dynamic reading & comment posting) */}
      {selectedPost && (
        <div className="fixed inset-0 bg-cyber-navy/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 md:p-6 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-slate-150 animate-slide-up">
            
            {/* Sticky Header Banner with Close */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-cyber-orange/10 text-cyber-orange rounded-full">
                  {selectedPost.category}
                </span>
                <span className="text-[10px] text-gray-400 font-mono font-bold">{selectedPost.readTime}</span>
              </div>
              <button 
                onClick={() => { setSelectedPost(null); setCommentSuccess(false); }}
                className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-neutral-950 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Featured Image */}
            <div className="w-full h-64 md:h-80 relative bg-gray-100">
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-left">
                <h1 className="text-xl md:text-2xl font-black text-white leading-tight font-sans drop-shadow-sm">
                  {selectedPost.title}
                </h1>
              </div>
            </div>

            {/* Content & Comments Block */}
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Author header */}
              <div className="flex items-center space-x-3 pb-6 border-b border-gray-100">
                <div className="w-10 h-10 rounded-full bg-cyber-navy flex items-center justify-center text-sm font-black text-white shadow-sm">
                  {selectedPost.author.avatar}
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-bold text-neutral-900">{selectedPost.author.name}</p>
                  <p className="text-xs text-gray-400 font-mono font-semibold">{selectedPost.author.role} • Published {selectedPost.date}</p>
                </div>
                
                <button 
                  onClick={(e) => handleLike(selectedPost.id, e)}
                  className={`px-4 py-2 rounded-xl border flex items-center space-x-2 text-xs font-bold transition duration-200 ${
                    userLiked[selectedPost.id] 
                      ? "bg-rose-50 border-rose-200 text-rose-500" 
                      : "bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${userLiked[selectedPost.id] ? "fill-rose-500 text-rose-500" : ""}`} />
                  <span>{likesState[selectedPost.id] ?? selectedPost.likes} Likes</span>
                </button>
              </div>

              {/* Main Article Body */}
              <div className="space-y-4 text-xs md:text-sm text-neutral-700 leading-relaxed font-medium">
                {selectedPost.content.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {/* Tag Cloud */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100">
                {selectedPost.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Interactive Comments Section */}
              <div className="pt-8 border-t border-gray-100 space-y-6">
                <div className="flex items-center space-x-2 text-cyber-navy font-bold">
                  <MessageSquare className="w-5 h-5 text-cyber-orange" />
                  <h3 className="text-sm font-sans tracking-tight">Article Discussion</h3>
                  <span className="text-xs text-gray-400 font-mono">({(commentsState[selectedPost.id] || []).length})</span>
                </div>

                {/* Comment Form */}
                <form onSubmit={(e) => handleAddComment(e, selectedPost.id)} className="space-y-3 bg-gray-55/60 p-4 rounded-2xl border border-gray-100">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">Add Public Comment</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input 
                      type="text"
                      required
                      placeholder="Your Name"
                      value={newCommentName}
                      onChange={(e) => setNewCommentName(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-xs font-semibold rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-cyber-orange"
                    />
                  </div>
                  
                  <textarea 
                    required
                    placeholder="Write a constructive comment or question for our editing studio..."
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    rows={3}
                    className="w-full bg-white border border-gray-200 text-xs font-medium rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-cyber-orange resize-none"
                  />

                  <div className="flex items-center justify-between">
                    {commentSuccess ? (
                      <span className="text-[10px] text-emerald-600 font-bold flex items-center space-x-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>Comment published successfully!</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-gray-400">Comments are checked for corporate guideline compliance.</span>
                    )}
                    
                    <button
                      type="submit"
                      className="px-4 py-2 bg-cyber-navy hover:bg-cyber-slate text-white text-xs font-bold rounded-lg flex items-center space-x-1.5 tracking-wider transition uppercase"
                    >
                      <Send className="w-3 h-3" />
                      <span>Post</span>
                    </button>
                  </div>
                </form>

                {/* Comment List */}
                <div className="space-y-4">
                  {(commentsState[selectedPost.id] || []).length === 0 ? (
                    <p className="text-xs text-gray-400 italic text-center py-2">No comments yet. Start the conversation!</p>
                  ) : (
                    (commentsState[selectedPost.id] || []).map((cmt, cIdx) => (
                      <div key={cIdx} className="bg-gray-50/50 border border-gray-100 rounded-xl p-3.5 text-left space-y-1 animate-fade-in">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-extrabold text-neutral-800">{cmt.author}</span>
                          <span className="text-gray-400 font-mono">{cmt.date}</span>
                        </div>
                        <p className="text-xs text-gray-650 font-medium leading-relaxed">{cmt.text}</p>
                      </div>
                    ))
                  )}
                </div>

              </div>

            </div>

            {/* Sticky Bottom Actions */}
            <div className="sticky bottom-0 bg-gray-50/95 backdrop-blur-sm border-t border-gray-100 px-6 py-4 flex items-center justify-end z-10">
              <button 
                onClick={() => { setSelectedPost(null); setCommentSuccess(false); }}
                className="px-5 py-2 bg-cyber-navy text-white hover:bg-cyber-slate text-xs font-extrabold rounded-lg uppercase tracking-wider transition"
              >
                Close Reader
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

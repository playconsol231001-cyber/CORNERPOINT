import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Newspaper,
  Calendar,
  Clock,
  User,
  Search,
  ArrowRight,
  X,
  Share2,
  Bookmark,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { EXPANDED_BLOG_POSTS } from '../data/expandedContent';
import { BlogPost } from '../types';

export const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subStart, setSubStart] = useState<number>(Date.now());
  const [subHoneypot, setSubHoneypot] = useState('');
  
  import('../utils/sendForm');

  const categories = ['All', 'Press Release', 'Company News', 'Media Insights', 'Executive Interview', 'Industry Trends'];

  const featuredPost = EXPANDED_BLOG_POSTS[0];

  const filteredPosts = EXPANDED_BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // basic anti-bot: honeypot and timing
    if (subHoneypot && subHoneypot.trim() !== '') return;
    if (Date.now() - subStart < 1000) return;

    import('../utils/sendForm').then(({ sendForm }) => {
      sendForm({ type: 'subscribe', email: subscriberEmail })
        .then(() => setSubscribed(true))
        .catch((err: any) => {
          console.error('Subscribe failed', err);
          alert('Subscription failed: ' + (err?.message || String(err)));
        });
    });
  };

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Header */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <Newspaper className="w-3.5 h-3.5" />
            <span>THE CORNERPOINT JOURNAL & PRESSROOM</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Dispatch, Editorial Analysis & <span className="text-[#D71920] italic font-serif font-bold">Press Releases.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Official announcements, bureau reporting, executive Q&As, and deep-dive media industry commentaries updated daily by our senior editorial staff.
          </p>
        </div>
      </section>

      {/* Featured Article Banner */}
      {featuredPost && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 shadow-xs hover:border-[#111111] transition-all">
            <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] font-mono uppercase bg-[#D71920] text-white px-3 py-1 font-bold tracking-widest">
                    FEATURED DISPATCH
                  </span>
                  <span className="text-xs font-mono text-[#777777]">
                    {featuredPost.date} • {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111111] hover:text-[#D71920] transition-colors">
                  {featuredPost.title}
                </h2>

                <p className="text-[#555555] text-sm leading-relaxed font-light">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-[#555555]">
                  <User className="w-4 h-4 text-[#D71920]" />
                  <span>By {featuredPost.author.name} ({featuredPost.author.role})</span>
                </div>

                <button
                  onClick={() => setActivePost(featuredPost)}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase text-[#111111] hover:text-[#D71920] transition-colors tracking-wider cursor-pointer"
                >
                  <span>READ FULL DISPATCH</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#E5E5E5] h-64 sm:h-auto overflow-hidden">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </section>
      )}

      {/* Filter Bar & Search */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E5E5E5] pb-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#111111] text-white font-bold'
                    : 'bg-[#FAFAFA] text-[#555555] border border-[#E5E5E5] hover:border-[#111111]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search articles & keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] text-xs text-[#111111] outline-none"
            />
          </div>
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#111111] transition-all flex flex-col justify-between p-6 shadow-xs group"
            >
              <div className="space-y-4">
                <div className="w-full h-48 overflow-hidden border border-[#E5E5E5]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#777777]">
                  <span className="text-[#D71920] font-bold uppercase">{post.category}</span>
                  <span>{post.date}</span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#111111] group-hover:text-[#D71920] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-[#555555] font-light leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] mt-6 flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#777777]">{post.readTime}</span>
                <button
                  onClick={() => setActivePost(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#111111] group-hover:text-[#D71920] transition-colors cursor-pointer"
                >
                  <span>READ STORY</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter Subscription Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="bg-[#111111] text-white p-10 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              EXECUTIVE MORNING BRIEF
            </span>
            <h3 className="font-serif text-3xl font-normal">
              Subscribe to Cornerpoint Daily
            </h3>
            <p className="text-neutral-400 text-sm font-light leading-relaxed">
              Join 4.2 million decision-makers who start their morning with our curated editorial briefing delivered at 6:00 AM EST.
            </p>
          </div>

          {subscribed ? (
            <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-6 text-center text-[#111111] space-y-2 shrink-0">
              <CheckCircle2 className="w-8 h-8 text-[#D71920] mx-auto" />
              <p className="font-serif font-bold text-sm">Subscription Confirmed</p>
              <p className="text-xs text-[#555555] font-mono">Check your inbox for your first briefing.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <input
                type="email"
                required
                placeholder="Enter corporate email..."
                value={subscriberEmail}
                onChange={(e) => setSubscriberEmail(e.target.value)}
                className="px-4 py-3 bg-neutral-900 border border-neutral-700 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#D71920] w-full sm:w-72"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold tracking-widest uppercase transition-colors shrink-0 cursor-pointer"
              >
                SUBSCRIBE FREE
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Full Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-[#E5E5E5] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-12 relative shadow-2xl space-y-8"
            >
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-6 right-6 p-2 border border-[#E5E5E5] hover:border-[#111111] text-[#111111] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-mono text-[#777777]">
                  <span className="text-[#D71920] font-bold uppercase">{activePost.category}</span>
                  <span>•</span>
                  <span>{activePost.date}</span>
                  <span>•</span>
                  <span>{activePost.readTime}</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#111111] leading-tight">
                  {activePost.title}
                </h2>

                <div className="flex items-center justify-between border-y border-[#E5E5E5] py-4 text-xs font-mono text-[#555555]">
                  <span>By {activePost.author.name} ({activePost.author.role})</span>
                  <div className="flex items-center gap-4">
                    <button onClick={() => alert('Article bookmarked.')} className="flex items-center gap-1 hover:text-[#D71920] cursor-pointer">
                      <Bookmark className="w-4 h-4" /> Save
                    </button>
                    <button onClick={() => alert('Article link copied to clipboard.')} className="flex items-center gap-1 hover:text-[#D71920] cursor-pointer">
                      <Share2 className="w-4 h-4" /> Share
                    </button>
                  </div>
                </div>
              </div>

              <div className="w-full h-80 overflow-hidden border border-[#E5E5E5]">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Full Article Text Body */}
              <div className="space-y-6 text-sm text-[#333333] leading-relaxed font-light border-b border-[#E5E5E5] pb-8">
                <p className="font-serif text-lg font-bold text-[#111111] italic leading-relaxed">
                  "{activePost.excerpt}"
                </p>

                <p>{activePost.content}</p>

                <p>
                  As financial markets adapt to rapid geopolitical and technological shifts, corporate leaders must re-evaluate their communication strategies. Traditional press releases no longer suffice to build lasting market authority; rather, a continuous, verified narrative strategy across audio, video, and digital press channels is essential.
                </p>

                <p>
                  At Cornerpoint Media House, our bureau correspondents continue to track these developments directly from primary source feeds. Our commitment remains unyielding: bringing clear, objective, and actionable intelligence to decision makers globally.
                </p>
              </div>

              {/* Post Tags */}
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {activePost.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-[#FAFAFA] border border-[#E5E5E5] text-[10px] font-mono text-[#555555]">
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActivePost(null)}
                  className="px-6 py-3 bg-[#111111] text-white text-xs font-mono font-bold uppercase"
                >
                  CLOSE DISPATCH
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Share2, Linkedin, Instagram } from 'lucide-react';
import { BLOG_POSTS } from '../services/blogData.ts';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-6">
        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tighter mb-4">Articol negăsit.</h1>
          <Link to="/blog" className="text-emerald-600 font-bold flex items-center justify-center gap-2">
            <ArrowLeft size={18} />
            Înapoi la Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="pt-32 pb-24 bg-white animate-apple font-inter">
      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-6">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-black mb-12 transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Înapoi la listă
        </Link>

        <div className="mb-12">
          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-100 mb-6 inline-block">
            {post.category}
          </span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.95] text-black mb-8">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-[11px] font-black uppercase tracking-widest text-neutral-400 border-b border-neutral-100 pb-8">
            <div className="flex items-center gap-2">
              <User size={14} className="text-neutral-300" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-neutral-300" />
              <span>{post.readTime} lectură</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{post.date}</span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="aspect-[21/9] rounded-[2.5rem] overflow-hidden mb-16 shadow-2xl shadow-black/5">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-8">
            {post.content.map((paragraph, idx) => (
              <p 
                key={idx} 
                className="text-lg md:text-xl text-neutral-600 leading-relaxed font-medium"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Social Share / Footer */}
          <div className="mt-20 pt-10 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-300">Share</span>
              <div className="flex gap-4">
                <button className="p-3 rounded-full bg-neutral-50 hover:bg-black hover:text-white transition-all">
                  <Linkedin size={18} />
                </button>
                <button className="p-3 rounded-full bg-neutral-50 hover:bg-black hover:text-white transition-all">
                  <Instagram size={18} />
                </button>
                <button className="p-3 rounded-full bg-neutral-50 hover:bg-black hover:text-white transition-all">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-300 mb-2">Vrei să vorbim?</span>
              <Link to="/contact" className="text-sm font-black border-b-2 border-black pb-1 hover:text-emerald-600 hover:border-emerald-600 transition-all">
                Programează o sesiune gratuită
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Suggested Reading - Simple Preview */}
      <section className="mt-32 bg-neutral-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
           <div className="flex items-center justify-between mb-12">
             <h2 className="text-3xl font-black tracking-tighter">Alte articole relevante</h2>
             <Link to="/blog" className="text-[11px] font-black uppercase tracking-widest border-b border-black">Vezi tot blogul</Link>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3).map(p => (
                <Link key={p.id} to={`/blog/${p.slug}`} className="group">
                  <div className="aspect-video rounded-3xl overflow-hidden mb-4 bg-white shadow-sm">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <h4 className="font-black tracking-tight leading-tight group-hover:text-emerald-600 transition-colors">{p.title}</h4>
                </Link>
             ))}
           </div>
        </div>
      </section>
    </main>
  );
};

export default BlogPost;

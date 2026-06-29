import React from 'react';
import { ArrowRight, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../services/blogData.ts';

const Blog: React.FC = () => {
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 bg-white animate-apple font-inter">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16 md:mb-24 text-left">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black mb-3 block px-1">Insights & Idei</span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] text-black">
            Blogul <br />
            <span className="text-neutral-400">nostru.</span>
          </h1>
          <p className="mt-8 max-w-xl text-neutral-500 text-base md:text-lg font-medium leading-relaxed">
            Analize despre viitorul marketingului, tehnologie și strategii de creștere care funcționează azi.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {BLOG_POSTS.map((post) => (
            <Link 
              key={post.id} 
              to={`/blog/${post.slug}`}
              className="group flex flex-col h-full"
            >
              <article className="flex flex-col h-full">
                <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-6 bg-neutral-100 shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:shadow-black/5 group-hover:-translate-y-1">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[9px] font-black uppercase tracking-widest text-black border border-white/20">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-300">
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{post.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User size={12} />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-black tracking-tight leading-tight group-hover:text-emerald-600 transition-colors duration-300">
                    {post.title}
                  </h2>
                  
                  <p className="text-neutral-500 text-sm leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="mt-auto pt-6 flex items-center gap-2 text-[11px] font-black uppercase tracking-widest group-hover:gap-4 transition-all duration-300">
                    <span>Citește mai mult</span>
                    <ArrowRight size={14} className="text-emerald-600" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Newsletter / CTA */}
        <div className="mt-24 md:mt-32 p-8 md:p-16 rounded-[3rem] bg-neutral-50 border border-neutral-100 flex flex-col items-center text-center">
          <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">Primește cele mai noi strategii</h3>
          <p className="text-neutral-500 max-w-md mb-8 font-medium">Fără spam. Doar idei concrete despre cum să-ți crești afacerea folosind tehnologia.</p>
          <div className="w-full max-w-md flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="emailul.tau@companie.ro" 
              className="flex-1 px-6 py-4 rounded-2xl bg-white border border-neutral-200 outline-none focus:border-black transition-colors font-medium text-sm"
            />
            <button className="px-8 py-4 bg-black text-white rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-neutral-800 transition-all active:scale-95">
              Abonează-te
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Blog;

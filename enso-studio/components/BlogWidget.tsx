import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../services/blogData.ts';

const BlogWidget: React.FC = () => {
  const posts = BLOG_POSTS.slice(0, 2);

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black mb-3 block px-1">
              Insights & Strategie
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.95] text-black">
              Ultimele <br className="md:hidden" />
              <span className="text-neutral-400">Articole.</span>
            </h2>
          </div>
          <Link 
            to="/blog"
            className="group hidden md:flex items-center justify-center gap-3 px-8 py-4 bg-white border border-neutral-200 text-black transition-all duration-300 hover:bg-neutral-50 active:scale-[0.98] rounded-2xl"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Vezi Tot Blogul</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {posts.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="group flex flex-col h-full cursor-pointer">
              <div className="relative aspect-[16/10] md:aspect-[2/1] rounded-[2.5rem] overflow-hidden mb-6 bg-neutral-100">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-2 bg-white/95 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-black border border-white/20">
                    {post.category}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-snug text-black group-hover:text-emerald-600 transition-colors mb-4">
                {post.title}
              </h3>
              <p className="text-neutral-500 text-base md:text-lg font-medium leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
        
        {/* Mobile-only CTA */}
        <div className="mt-12 md:hidden">
          <Link 
            to="/blog"
            className="group flex items-center justify-center gap-3 px-8 py-4 bg-white border border-neutral-200 text-black rounded-2xl w-full active:scale-95 transition-transform"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.3em] mt-0.5">Vezi Tot Blogul</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogWidget;

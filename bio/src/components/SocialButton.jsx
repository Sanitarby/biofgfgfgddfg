import React from 'react';
import { Send } from 'lucide-react';

export default function SocialButton({ href = '#', children = '', icon = null, delay = 0 }) {
  // Ensure all props are properly typed
  const safeHref = String(href || '#');
  
  if (!children) return null;
  
  return (
    <a
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-3 px-6 py-4 bg-transparent border border-white/20 rounded-xl overflow-hidden transition-all duration-500 hover:border-white/50 hover:bg-white/5 hover:scale-[1.05] hover:shadow-2xl hover:shadow-white/20 active:scale-[0.98] hover:-translate-y-2"
        style={{
          transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 animate-shimmer" 
           style={{
             backgroundSize: '200% 100%',
             animation: 'shimmer 2s infinite'
           }}
      />
      
      <div className="relative z-10 flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 group-hover:bg-white/20 transition-all duration-300 group-hover:rotate-[360deg] group-hover:scale-125">
        {icon || <Send className="w-4 h-4 text-white" />}
      </div>
      
      <span className="relative z-10 text-white/90 font-medium tracking-wide group-hover:text-white transition-colors duration-300">
        {children}
      </span>
      
      <div className="relative z-10 ml-auto transition-transform group-hover:translate-x-2 group-hover:scale-125">
        <svg 
          className="w-4 h-4 text-white/40 group-hover:text-white/80 transition-colors duration-300" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </a>
  );
}
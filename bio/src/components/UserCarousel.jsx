import React, { useEffect, useRef, useState } from 'react';

const users = [
  {
    name: 'Sergey',
    username: 'Kylmakalle',
    link: 'https://t.me/Kylmakalle',
    description: 'Owner SwiftGram',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/26d5540c6_image.png'
  },
  {
    name: 'Илья',
    username: 'immat0x1',
    link: 'https://t.me/immat0x1',
    description: 'Java developer and UI designer. Extragram Dev',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/922452770_image.png'
  },
  {
    name: 'blaar',
    username: 'blaar',
    link: 'https://t.me/blaar',
    description: 'Moderation in SwiftGramChat and SwiftGramruChat',
    avatar: null
  },
  {
    name: 'reNightly',
    username: 'reNightly',
    link: 'https://t.me/reNightly',
    description: 'ExtraGram Designer',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/df5795737_image.png'
  },
  {
    name: 'Dmitry',
    username: 'the8055u',
    link: 'https://t.me/the8055u',
    description: 'ExtraGram main. Designer',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/3fa0b4298_image.png'
  },
  {
    name: 'hhatyy',
    username: 'hhatyy',
    link: 'https://t.me/hhatyy',
    description: 'rich man епта :)',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/ca776fa6c_image.png'
  },
  {
    name: 'Aley🎗️',
    username: 'classicoder',
    link: 'https://t.me/classicoder',
    description: 'Good man, moderation in SaveMode chat',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/13b9b8e4e_image.png'
  },
  {
    name: 'Yaroslav',
    username: 'Yaroslav15b',
    link: 'https://t.me/Yaroslav15b',
    description: 'Best friend',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/79a5708d4_image.png'
  },
  {
    name: 'Максим',
    username: 'Frayn33',
    link: 'https://t.me/Frayn33',
    description: 'Drop',
    avatar: null
  },
  {
    name: 'fragilcides',
    username: 'mindsetismyfears',
    link: 'https://t.me/mindsetismyfears',
    description: 'Thnks for support',
    avatar: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/28adda549_image.png'
  }
];

export default function UserCarousel() {
  const scrollRef = useRef(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentScroll, setCurrentScroll] = useState(0);
  const animationRef = useRef(null);

  useEffect(() => {
    const scroll = () => {
      if (!isDragging && scrollRef.current) {
        setScrollPosition((prev) => {
          const newPos = prev + 1;
          const maxScroll = scrollRef.current.scrollWidth / 2;
          return newPos >= maxScroll ? 0 : newPos;
        });
      }
      animationRef.current = requestAnimationFrame(scroll);
    };

    animationRef.current = requestAnimationFrame(scroll);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDragging]);

  useEffect(() => {
    if (scrollRef.current && !isDragging) {
      scrollRef.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition, isDragging]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX);
    setCurrentScroll(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const walk = startX - e.pageX;
    scrollRef.current.scrollLeft = currentScroll + walk;
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setScrollPosition(scrollRef.current.scrollLeft);
    }
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX);
    setCurrentScroll(scrollRef.current.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !scrollRef.current) return;
    const walk = startX - e.touches[0].pageX;
    scrollRef.current.scrollLeft = currentScroll + walk;
  };

  const handleTouchEnd = () => {
    if (isDragging) {
      setScrollPosition(scrollRef.current.scrollLeft);
    }
    setIsDragging(false);
  };

  const doubledUsers = [...users, ...users];

  return (
    <div className="w-full space-y-4 select-none px-4 sm:px-0">
      <h2 className="text-center text-white/80 text-xl sm:text-2xl font-light tracking-wider animate-pulse hover:text-white hover:scale-105 transition-all duration-300">
        MFP
      </h2>
      
      <div
        ref={scrollRef}
        className="overflow-x-hidden overflow-y-visible cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <div className="flex gap-4 sm:gap-6 py-4" style={{ width: 'max-content' }}>
          {doubledUsers.map((user, index) => (
            <a
              key={index}
              href={user.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-shrink-0 w-64 sm:w-72 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-white/20 hover:scale-105 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              style={{ 
                pointerEvents: isDragging ? 'none' : 'auto',
                transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              <div className="flex items-start gap-3">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-12 h-12 flex-shrink-0 rounded-full object-cover border-2 border-white/20 group-hover:border-white/40 transition-all duration-300"
                  />
                ) : (
                  <div className="w-12 h-12 flex-shrink-0 rounded-full bg-white/10 border-2 border-white/20 group-hover:border-white/40 flex items-center justify-center text-white/80 text-xl font-semibold transition-all duration-300">
                    {user.name[0].toUpperCase()}
                  </div>
                )}
                
                <div className="flex-1 min-w-0 overflow-hidden">
                  <h3 className="text-white font-medium text-sm truncate group-hover:text-white/90 transition-colors">
                    {user.name}
                  </h3>
                  <p className="text-white/40 text-xs mb-1 truncate">@{user.username}</p>
                  <p className="text-white/60 text-xs line-clamp-2 group-hover:text-white/70 transition-colors break-words">
                    {user.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
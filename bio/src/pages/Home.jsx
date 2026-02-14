import React, { useEffect, useState } from 'react';
import VideoBackground from '@/components/VideoBackground';
import SocialButton from '@/components/SocialButton';
import TelegramIcon from '@/components/TelegramIcon';

import UkraineMap from '@/components/UkraineMap';
import TypingText from '@/components/TypingText';
import CustomLoader from '@/components/CustomLoader';
import Tooltip from '@/components/Tooltip';
import MouseParticles from '@/components/MouseParticles';
import ScrollReveal from '@/components/ScrollReveal';
import CustomCursor from '@/components/CustomCursor';
import UserCarousel from '@/components/UserCarousel';
import UserProfileHeader from '@/components/UserProfileHeader';
import { Cake } from 'lucide-react';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [uniqueCode, setUniqueCode] = useState('');
  const [userIp, setUserIp] = useState('...');
  const [avatarGlow, setAvatarGlow] = useState(false);
  
  useEffect(() => {
    setMounted(true);
    // Generate unique code
    setUniqueCode(Math.floor(1000 + Math.random() * 9000).toString());
    
    // Get user IP
    fetch('https://api.ipify.org?format=json')
      .then(res => res.json())
      .then(data => setUserIp(data.ip))
      .catch(() => setUserIp('Hidden'));
  }, []);

  useEffect(() => {
    const timer1 = setTimeout(() => setIsLoaded(true), 100);
    const timer2 = setTimeout(() => setShowContent(true), 600);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const kyivTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Europe/Kiev',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setCurrentTime(kyivTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-black" />;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <VideoBackground />
      <MouseParticles />
      <CustomCursor />
      <UserProfileHeader />

      {!isLoaded && <CustomLoader />}

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12 pb-32">
        <div
          className="max-w-3xl w-full space-y-6 transition-opacity duration-1000"
          style={{ opacity: showContent ? 1 : 0 }}
        >
          {/* Main Heading with Disintegrating Animation */}
          <div className="text-center space-y-6">
            {showContent && (
              <>
                <div className="flex flex-col items-center justify-center space-y-3 animate-in fade-in zoom-in duration-1000 relative">
                  {avatarGlow && (
                    <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[300px] h-[400px] pointer-events-none z-0">
                      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-transparent"
                           style={{
                             clipPath: 'polygon(40% 0%, 60% 0%, 100% 100%, 0% 100%)',
                             filter: 'blur(20px)',
                             animation: 'fadeOut 2s ease-out forwards'
                           }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-yellow-200/60 via-white/30 to-transparent"
                           style={{
                             clipPath: 'polygon(35% 0%, 65% 0%, 95% 100%, 5% 100%)',
                             filter: 'blur(15px)',
                             animation: 'fadeOut 2s ease-out forwards'
                           }}
                      />
                    </div>
                  )}
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/485907700_image.png"
                    alt="Avatar"
                    onClick={() => {
                      setAvatarGlow(true);
                      setTimeout(() => setAvatarGlow(false), 2000);
                    }}
                    className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover shadow-2xl hover:scale-110 hover:rotate-6 transition-all duration-700 animate-float cursor-pointer relative z-10 ${avatarGlow ? 'brightness-125' : ''}`}
                    style={{
                      transition: 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                  />
                  <a
                    href="https://t.me/botnet_society"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block group"
                  >
                    <h1 
                      className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight transition-all duration-500 group-hover:scale-105 group-hover:tracking-wider cursor-pointer"
                      style={{ 
                        textShadow: '0 0 20px rgba(255,255,255,0.3)',
                        background: 'linear-gradient(180deg, #ffffff 0%, #888888 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
                      }}
                    >
                      <TypingText text="Замерзающий 056" delay={300} className="inline-block" />
                    </h1>
                  </a>
                  <div className="text-white/40 text-xs sm:text-sm animate-in fade-in duration-1000 delay-1000 space-y-1">
                    <p className="animate-pulse hover:text-white/60 transition-colors duration-300">{currentTime} · Kyiv, Ukraine</p>
                    <p className="flex items-center justify-center gap-2 hover:text-white/60 transition-all duration-300 hover:scale-105">
                      <Cake className="w-3 h-3 hover:rotate-12 transition-transform duration-300" />
                      <span>03.02</span>
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Map */}
          {showContent && (
            <div className="hover-lift overflow-hidden rounded-xl">
              <UkraineMap />
            </div>
          )}

          {/* Bio Description */}
          <div
            className="space-y-3 transition-all duration-800 animate-in fade-in duration-1000 delay-900 blur-in"
            style={{ 
              opacity: showContent ? 1 : 0,
              transform: showContent ? 'translateY(0)' : 'translateY(20px)'
            }}
          >
            <ScrollReveal delay={100}>
              <div className="relative group cursor-default transition-all duration-300">
                <div className="flex flex-wrap items-center gap-2 text-white/60 font-mono text-xs sm:text-sm">
                  <span className="text-white/80 group-hover:text-white transition-all duration-300">Backend Dev:</span>
                  <Tooltip content="JavaScript & Node.js">
                    <span className="text-white/80 hover:text-white hover:scale-110 hover:-translate-y-0.5 transition-all duration-200 inline-block cursor-help hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">JS</span>
                  </Tooltip>
                  <span className="text-white/30">|</span>
                  <Tooltip content="Python & Django">
                    <span className="text-white/80 hover:text-white hover:scale-110 hover:-translate-y-0.5 transition-all duration-200 inline-block cursor-help hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">Python</span>
                  </Tooltip>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <div className="relative group cursor-default transition-all duration-300">
                <div className="flex flex-wrap items-center gap-2 text-white/60 font-mono text-xs sm:text-sm">
                  <span className="text-white/80 group-hover:text-white transition-all duration-300">Frontend:</span>
                  <Tooltip content="React & Next.js">
                    <span className="text-white/80 hover:text-white hover:scale-110 hover:-translate-y-0.5 transition-all duration-200 inline-block cursor-help hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">React</span>
                  </Tooltip>
                  <span className="text-white/30">,</span>
                  <Tooltip content="Material-UI">
                    <span className="text-white/80 hover:text-white hover:scale-110 hover:-translate-y-0.5 transition-all duration-200 inline-block cursor-help hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">MUI</span>
                  </Tooltip>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="relative pt-2 group cursor-default transition-all duration-300">
                <div className="text-white/40 text-xs sm:text-sm tracking-wide group-hover:text-white/50 transition-colors duration-300">
                  Ex: 
                  <span className="text-white/60 hover:text-white/80 hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 inline-block cursor-help hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">Ayugram</span>
                  <span className="text-white/20">•</span>
                  <Tooltip content="VPS/VDS hosting provider">
                    <span className="text-white/60 hover:text-white/80 hover:scale-105 hover:-translate-y-0.5 transition-all duration-200 inline-block cursor-help hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">Zetanodes</span>
                  </Tooltip>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Divider Line */}
          <div className="flex items-center justify-center py-6 group">
            <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-white/30 to-transparent shadow-lg shadow-white/20 transition-all duration-500 group-hover:via-white/50" 
                 style={{
                   boxShadow: '0 0 10px rgba(255,255,255,0.3), 0 0 20px rgba(255,255,255,0.1)'
                 }}
            />
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <ScrollReveal delay={100}>
              <div className="animate-in fade-in zoom-in duration-700 delay-1000 blur-in">
                <Tooltip content="Contact support bot">
                  <SocialButton 
                    href="https://t.me/zamerzBot"
                    icon={
                      <img 
                        src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6953bc54784b7217dd345af4/485907700_image.png" 
                        alt="Bot" 
                        className="w-5 h-5 rounded-full object-cover group-hover:rotate-[360deg] transition-transform duration-500"
                      />
                    }
                  >
                    Spam block? Click
                  </SocialButton>
                </Tooltip>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="animate-in fade-in zoom-in duration-700 blur-in" style={{ animationDelay: '1150ms' }}>
                <Tooltip content="Join my Telegram channel">
                  <SocialButton 
                    href="https://t.me/zamerz_typing" 
                    icon={<TelegramIcon />}
                  >
                    Telegram Channel
                  </SocialButton>
                </Tooltip>
              </div>
            </ScrollReveal>
          </div>

          {/* User Carousel */}
          <div
            className="transition-opacity duration-800 animate-in fade-in duration-1000 delay-1500"
            style={{ opacity: showContent ? 1 : 0 }}
          >
            <UserCarousel />
          </div>

          {/* Footer */}
          <div
            className="pt-6 text-center transition-opacity duration-800 space-y-3 animate-in fade-in duration-1000 delay-1400"
            style={{ opacity: showContent ? 1 : 0 }}
          >
            <div className="flex items-center justify-center gap-4 text-white/15 text-[10px] sm:text-xs font-mono">
              <span className="hover:text-white/30 hover:scale-105 transition-all duration-300 cursor-default hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.4)]">Your IP: {userIp}</span>
              <span className="text-white/10">|</span>
              <span className="hover:text-white/30 hover:scale-105 transition-all duration-300 cursor-default hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.4)]">Code: {uniqueCode}</span>
            </div>
            <div className="flex justify-center animate-pulse">
              <img 
                src="https://i.gifer.com/5UKD.gif" 
                alt="Animation" 
                className="w-12 h-12 opacity-40 animate-float hover:opacity-60 hover:scale-110 transition-all duration-300 cursor-pointer"
              />
            </div>
          </div>
          </div>
          </div>




    </div>
  );
}
import React from 'react';

export default function CustomLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="relative">
        {/* Outer rotating ring */}
        <svg className="w-32 h-32" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeDasharray="60 200"
            strokeLinecap="round"
            className="origin-center"
            style={{
              animation: 'rotate 2s linear infinite',
              transformOrigin: '50% 50%'
            }}
          />
        </svg>
        
        {/* Inner pulsing circle */}
        <div 
          className="absolute inset-0 flex items-center justify-center"
          style={{
            animation: 'pulse 2s ease-in-out infinite'
          }}
        >
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm" />
        </div>

        {/* Center dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="w-3 h-3 rounded-full bg-white"
            style={{
              boxShadow: '0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(255,255,255,0.4)'
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
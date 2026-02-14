import React from 'react';

export default function Tooltip({ children, content }) {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <div 
      className="relative inline-block"
      onClick={() => setIsVisible(!isVisible)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && content && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-3 py-1.5 bg-white/90 text-black text-xs rounded-lg shadow-lg whitespace-nowrap z-50 animate-in fade-in duration-200">
          {content}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-full w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-white/90" />
        </div>
      )}
    </div>
  );
}
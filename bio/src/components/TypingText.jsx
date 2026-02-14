import React, { useState, useEffect } from 'react';

export default function TypingText({ text, className, delay }) {
  const safeText = text ? String(text) : '';
  const safeClassName = className ? String(className) : '';
  const safeDelay = typeof delay === 'number' && !isNaN(delay) ? delay : 0;
  
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  if (!safeText) {
    return null;
  }

  useEffect(() => {
    let timeout;
    let index = 0;

    const startTyping = () => {
      const typeChar = () => {
        if (index < safeText.length) {
          setDisplayText(safeText.slice(0, index + 1));
          index++;
          timeout = setTimeout(typeChar, 80 + Math.random() * 50);
        }
      };
      typeChar();
    };

    const delayTimeout = setTimeout(startTyping, safeDelay);

    return () => {
      clearTimeout(timeout);
      clearTimeout(delayTimeout);
    };
  }, [safeText, safeDelay]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);
  
  return (
    <span className={safeClassName}>
      {displayText}
      <span 
        className="inline-block w-[3px] h-[1em] bg-white ml-1 align-middle"
        style={{ 
          opacity: showCursor ? 1 : 0,
          transition: 'opacity 0.1s',
          marginBottom: '0.1em'
        }}
      />
    </span>
  );
}
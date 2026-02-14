import React from 'react';

export default function VideoBackground() {
  return (
    <>
      <div 
        className="fixed inset-0 z-0 bg-center"
        style={{
          backgroundImage: 'url("https://i.gifer.com/DO5.gif")',
          backgroundSize: '60%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      <div className="fixed inset-0 z-[1] bg-black/40 pointer-events-none" />
    </>
  );
}
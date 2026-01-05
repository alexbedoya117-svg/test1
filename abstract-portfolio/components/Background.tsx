import React from 'react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#E0F7FA]">
      {/* Big Yellow Sun/Submarine abstract */}
      <div 
        className="blob-shape w-96 h-96 bg-[#FFD600] rounded-full border-4 border-black top-[-50px] left-[-50px] opacity-80"
        style={{ animationDelay: '0s' }}
      ></div>

      {/* Pink Cloud */}
      <div 
        className="blob-shape w-80 h-64 bg-[#FF4081] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] border-4 border-black bottom-[10%] left-[10%] opacity-60"
        style={{ animationDelay: '2s' }}
      ></div>

      {/* Cyan Bubble */}
      <div 
        className="blob-shape w-72 h-72 bg-[#00E5FF] rounded-full border-4 border-black top-[20%] right-[5%] opacity-70"
        style={{ animationDelay: '4s' }}
      ></div>
      
      {/* Orange Flower-ish shape */}
      <div 
        className="blob-shape w-64 h-64 bg-[#FF6D00] rounded-[50%_20%_50%_20%] border-4 border-black bottom-[20%] right-[20%] rotate-45 opacity-60"
        style={{ animationDelay: '1s' }}
      ></div>

      {/* Polka Dot Overlay */}
      <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: 'radial-gradient(#000 2px, transparent 2px)',
          backgroundSize: '30px 30px'
      }}></div>
    </div>
  );
};
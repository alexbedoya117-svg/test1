import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-6 text-center z-10">
        <div className="relative inline-block group rotate-[-2deg] hover:rotate-[2deg] transition-transform duration-300">
          <span className="relative px-6 py-2 bg-[#FF4081] text-white font-bold rounded-full border-2 border-black shadow-hard mb-8 inline-block text-lg tracking-wider uppercase">
            ★ 接受自由职业委托 ★
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tight leading-none drop-shadow-[4px_4px_0_rgba(0,0,0,1)] text-[#FFD600] text-stroke-black">
          <span className="text-black block md:inline">设计未来的</span> <br/>
          <span className="text-[#00E5FF] [-webkit-text-stroke:2px_black] bg-white px-4 border-2 border-black inline-block transform -rotate-2 hover:rotate-2 transition-transform">幻想乡</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-800 font-medium max-w-2xl mx-auto mb-12 bg-white/80 p-4 border-2 border-black rounded-xl shadow-hard rotate-1">
          一个展示平面、媒体和品牌设计的数字游乐场。
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button 
             onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
             className="px-8 py-4 bg-[#FFD600] text-black font-black text-xl rounded-lg border-2 border-black shadow-hard transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          >
            浏览作品
          </button>
          <button 
             onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
             className="px-8 py-4 bg-white text-black font-black text-xl rounded-lg border-2 border-black shadow-hard transition-all hover:bg-[#FF4081] hover:text-white hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          >
            打个招呼!
          </button>
        </div>
      </div>
      
      {/* Decorative Geometric Element */}
      <div className="absolute bottom-20 left-20 animate-bounce">
          <div className="w-24 h-24 bg-[#76FF03] border-2 border-black rounded-full flex items-center justify-center shadow-hard">
             <div className="text-4xl">⚓</div>
          </div>
      </div>
    </section>
  );
};
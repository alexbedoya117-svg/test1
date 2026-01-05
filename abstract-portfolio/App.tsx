import React, { useState } from 'react';
import { Background } from './components/Background';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Resume } from './components/Resume';
import { Portfolio } from './components/Portfolio';
import { Assistant } from './components/Assistant';
import { ProjectCategory } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [portfolioFilter, setPortfolioFilter] = useState<ProjectCategory | 'ALL'>('ALL');

  const handleNavigate = (id: string, filter?: ProjectCategory | 'ALL') => {
    setActiveSection(id);
    if (filter) {
      setPortfolioFilter(filter);
    }
    if (id === 'resume' || id === 'home') {
       setPortfolioFilter('ALL');
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navigation onNavigate={handleNavigate} activeSection={activeSection} />
      
      <main className="relative z-10">
        <Hero />
        <Resume />
        <Portfolio externalFilter={portfolioFilter} />
        
        <section id="contact" className="py-24 text-center">
          <div className="container mx-auto px-6 bg-white border-4 border-black rounded-3xl p-12 max-w-3xl shadow-hard-lg rotate-1">
            <h2 className="text-4xl font-black mb-6 text-black">让我们创造一些 <span className="text-[#FF4081]">超酷</span> 的东西</h2>
            <p className="text-slate-800 mb-8 text-lg font-medium">
              目前开放品牌和媒体设计合作机会。
            </p>
            <a href="mailto:hello@creative.iso" className="inline-block px-8 py-4 bg-[#FFD600] hover:bg-[#FFEA00] text-black font-black text-xl rounded-full transition-all border-2 border-black shadow-hard hover:shadow-none hover:translate-x-1 hover:translate-y-1">
              hello@creative.iso
            </a>
          </div>
        </section>
        
        <footer className="py-8 text-center text-black font-bold text-sm relative z-10 bg-[#00E5FF] border-t-2 border-black">
          <p>© {new Date().getFullYear()} Creative.Iso. 用爱与代码构建。</p>
        </footer>
      </main>

      <Assistant />
    </div>
  );
};

export default App;
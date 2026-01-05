import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../constants';
import { ProjectCategory, Project } from '../types';

interface PortfolioProps {
  externalFilter: ProjectCategory | 'ALL';
}

export const Portfolio: React.FC<PortfolioProps> = ({ externalFilter }) => {
  const [filter, setFilter] = useState<ProjectCategory | 'ALL'>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    setFilter(externalFilter);
  }, [externalFilter]);

  const filteredProjects = filter === 'ALL' 
    ? PORTFOLIO_DATA 
    : PORTFOLIO_DATA.filter(p => p.category === filter);

  const categories = ['ALL', ...Object.values(ProjectCategory)];

  // Mapping categories back to English keys strictly for color logic if needed, 
  // or just styling based on the Chinese string which works fine as a unique key.
  
  const getCategoryLabel = (cat: string) => {
      if (cat === 'ALL') return '全部';
      return cat;
  };

  return (
    <section id="work" className="py-24 bg-[#76FF03] border-y-2 border-black min-h-screen relative pattern-dots">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <h2 className="text-5xl md:text-6xl font-black mb-8 md:mb-0 text-black drop-shadow-md">
            精选 <span className="text-white [-webkit-text-stroke:2px_black]">作品</span>
          </h2>

          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as ProjectCategory | 'ALL')}
                className={`px-6 py-2 rounded-full text-sm font-black tracking-wider transition-all duration-300 border-2 border-black ${
                  filter === cat 
                    ? 'bg-[#FF4081] text-white shadow-hard scale-110' 
                    : 'bg-white text-black hover:bg-[#E0F7FA] hover:shadow-hard'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              onClick={() => setSelectedProject(project)}
              className="group relative bg-white p-3 rounded-xl border-2 border-black shadow-hard-lg cursor-pointer h-80 md:h-96 transform transition-all duration-300 hover:rotate-2 hover:scale-105"
            >
              <div className="w-full h-full rounded-lg overflow-hidden border-2 border-black relative">
                 <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                />
                 {/* Color Overlay on Hover */}
                 <div className="absolute inset-0 bg-[#FFD600] mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-white px-4 py-2 border-2 border-black rounded shadow-hard z-10 transform group-hover:scale-110 transition-transform">
                <h3 className="text-xl font-black text-black">{project.title}</h3>
                <span className="text-[#FF4081] text-xs font-bold uppercase">{project.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div 
            className="absolute inset-0 bg-[#00E5FF]/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          ></div>

          <div className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-hard-lg flex flex-col md:flex-row max-h-[90vh] border-4 border-black animate-[fadeIn_0.3s_ease-out]">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-[#FF4081] rounded-full border-2 border-black text-white font-bold hover:scale-110 transition-transform flex items-center justify-center shadow-hard"
            >
              ✕
            </button>

            {/* Image Side */}
            <div className="w-full md:w-1/2 h-64 md:h-auto border-b-4 md:border-b-0 md:border-r-4 border-black">
              <img 
                src={selectedProject.imageUrl} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info Side */}
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto bg-[#FFF9C4]">
              <span className="inline-block px-4 py-1 bg-black text-white rounded-full text-sm font-bold tracking-wider mb-6 border-2 border-white shadow-md transform -rotate-2">
                {selectedProject.category.toUpperCase()}
              </span>
              <h2 className="text-4xl font-black mb-4 text-black">{selectedProject.title}</h2>
              <p className="text-slate-600 font-bold mb-8 font-mono border-b-2 border-black inline-block pb-1">{selectedProject.date}</p>
              
              <div className="space-y-6 text-black leading-relaxed">
                <p className="text-xl font-medium bg-white p-4 border-2 border-black rounded shadow-hard transform rotate-1">
                  {selectedProject.description}
                </p>
                <p className="font-medium text-slate-800">
                  {selectedProject.longDescription}
                </p>
              </div>

              <div className="mt-12 pt-8 border-t-4 border-dotted border-black">
                <h4 className="text-lg font-black text-black uppercase tracking-widest mb-4">画廊</h4>
                <div className="grid grid-cols-3 gap-4">
                   <div className="aspect-square bg-[#00E5FF] rounded-lg border-2 border-black hover:bg-white transition-colors cursor-pointer shadow-hard"></div>
                   <div className="aspect-square bg-[#FF4081] rounded-lg border-2 border-black hover:bg-white transition-colors cursor-pointer shadow-hard"></div>
                   <div className="aspect-square bg-[#FFD600] rounded-lg border-2 border-black hover:bg-white transition-colors cursor-pointer shadow-hard"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
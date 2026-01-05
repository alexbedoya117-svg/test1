import React from 'react';
import { RESUME_DATA, SKILLS_DATA, ABOUT_ME } from '../constants';

export const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-black mb-12 text-center text-black drop-shadow-[3px_3px_0_#fff]">
          关于 <span className="text-[#FF4081]">&</span> 经历
        </h2>

        {/* About Me Section - Pop Art Card */}
        <div className="max-w-4xl mx-auto mb-20 relative transform hover:-rotate-1 transition-transform duration-500">
           <div className="absolute -inset-2 bg-[#FFD600] rounded-3xl border-4 border-black rotate-2 -z-10 shadow-hard-lg"></div>
           <div className="bg-white border-4 border-black rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden">
              
              {/* Decorative Circle */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00E5FF] rounded-bl-full border-b-4 border-l-4 border-black -mr-2 -mt-2"></div>

              {/* Avatar Placeholder */}
              <div className="w-40 h-40 md:w-48 md:h-48 shrink-0 bg-[#FF4081] rounded-full border-4 border-black overflow-hidden shadow-hard relative group">
                  <div className="absolute inset-0 flex items-center justify-center text-6xl group-hover:scale-125 transition-transform duration-300">
                     👨‍🚀
                  </div>
              </div>

              <div className="flex-1 text-center md:text-left z-10">
                 <div className="inline-block px-4 py-1 bg-black text-white font-bold rounded-full mb-4 transform -rotate-2">
                    {ABOUT_ME.title}
                 </div>
                 <h3 className="text-3xl font-black mb-4 text-[#FF6D00]">{ABOUT_ME.subtitle}</h3>
                 <p className="text-lg font-medium text-slate-800 leading-relaxed mb-6">
                    {ABOUT_ME.description}
                 </p>
                 <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                    {ABOUT_ME.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-[#76FF03] border-2 border-black rounded-lg font-bold text-sm shadow-[2px_2px_0_0_#000]">
                        #{tag}
                      </span>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Experience Timeline */}
          <div className="relative bg-white border-2 border-black p-8 rounded-2xl shadow-hard">
             <h3 className="text-3xl font-bold mb-12 text-black flex items-center gap-3">
               <span className="text-4xl">🚀</span>
               工作经历
             </h3>
             <div className="relative pl-8 border-l-4 border-dashed border-black space-y-12">
                {RESUME_DATA.map((job, index) => (
                  <div key={job.id} className="relative group">
                    {/* Node on line */}
                    <div className={`absolute -left-[44px] top-0 w-6 h-6 rounded-full border-2 border-black transition-all duration-300 z-10 ${['bg-[#FFD600]', 'bg-[#00E5FF]', 'bg-[#FF4081]'][index % 3]}`}></div>
                    
                    {/* Content */}
                    <div className="relative transform group-hover:translate-x-2 transition-transform">
                      <span className="inline-block px-3 py-1 bg-black text-white rounded font-bold text-xs mb-2 border border-black -rotate-1">
                        {job.period}
                      </span>
                      <h4 className="text-2xl font-black text-[#FF6D00]">
                        {job.role}
                      </h4>
                      <h5 className="text-lg text-black font-bold mb-2">{job.company}</h5>
                      <p className="text-slate-800 leading-relaxed font-medium">
                        {job.description}
                      </p>
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Skills Universe */}
          <div className="relative min-h-[500px] flex items-center justify-center bg-[#FFF9C4] rounded-2xl border-2 border-black p-8 shadow-hard">
             <h3 className="absolute top-8 left-8 text-3xl font-bold text-black flex items-center gap-3">
               <span className="text-4xl">🧠</span>
               技能雷达
             </h3>

             <div className="relative w-full h-full flex flex-wrap justify-center items-center content-center gap-4 mt-8">
               {SKILLS_DATA.map((skill, index) => {
                 // Calculate size based on skill level (1-10)
                 const size = 60 + (skill.level * 8); 
                 const colors = {
                   design: 'bg-[#00E5FF]', // Cyan
                   tech: 'bg-[#FFD600]',   // Yellow
                   soft: 'bg-[#FF4081]'    // Pink
                 };
                 
                 return (
                   <div 
                     key={skill.name}
                     className={`
                       relative rounded-full flex items-center justify-center text-center p-2
                       ${colors[skill.category]}
                       border-2 border-black
                       shadow-hard hover:shadow-none hover:translate-x-1 hover:translate-y-1
                       transition-all duration-300 cursor-default
                       animate-float
                     `}
                     style={{
                       width: `${size}px`,
                       height: `${size}px`,
                       animationDelay: `${index * 0.5}s`,
                       animationDuration: `${3 + Math.random() * 4}s`
                     }}
                   >
                     <span className="text-black font-black text-xs md:text-sm pointer-events-none transform -rotate-3">
                       {skill.name}
                     </span>
                   </div>
                 );
               })}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
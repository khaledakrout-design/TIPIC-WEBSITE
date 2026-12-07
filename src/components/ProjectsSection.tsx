import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/tipicData';
import { getVisibleCarouselWindow, nextCarouselIndex } from '../utils/tipicLogic';
import { MaritimeImage } from './MaritimeImage';

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onInspectProject }) => {
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState<'prev' | 'next'>('next');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const visibleProjects = getVisibleCarouselWindow(PROJECTS, startIndex, 3);

  const handlePrev = () => {
    setDirection('prev');
    setStartIndex((prev) => nextCarouselIndex(prev, 'prev', PROJECTS.length));
  };

  const handleNext = () => {
    setDirection('next');
    setStartIndex((prev) => nextCarouselIndex(prev, 'next', PROJECTS.length));
  };

  return (
    <section id="projects" className="relative pt-14 lg:pt-20 pb-8 lg:pb-12 bg-white">
      {/* Subtle lower pale grey band transitioning seamlessly into FAQ */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-[#f8f9fb]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with interactive rectangular carousel controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#fe5624] mb-2">Portfolio</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl tracking-tight">
              Featured Project
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              type="button"
              onClick={handlePrev}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous maritime projects"
              className="w-11 h-11 rounded-none border border-[#dbdfe2] bg-white hover:border-[#63c6e4] text-[#8197a5] hover:text-[#084681] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              onClick={handleNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next maritime projects"
              className="w-11 h-11 rounded-none bg-[#63c6e4] hover:bg-[#4db7d8] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        {/* 3-Column Sharp Rectangular Maritime Project Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          onMouseLeave={() => setHoveredIdx(null)}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {visibleProjects.map((project, idx) => {
            const isHighlighted = hoveredIdx !== null ? hoveredIdx === idx : idx === 1;

            return (
              <motion.button
                key={`${project.id}-${startIndex}`}
                type="button"
                onClick={() => onInspectProject(project)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                initial={{ opacity: 0, x: direction === 'next' ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative h-[290px] sm:h-[310px] rounded-none overflow-hidden text-left shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4]"
              >
                <MaritimeImage
                  src={project.image}
                  alt={`${project.title} at ${project.port}`}
                  objectPosition={project.imagePosition}
                  className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                  fallbackTitle={project.title}
                />

                {/* Bottom scrim: always subtle on mobile touchscreens, appears cleanly on featured/hovered card on desktop */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#062445]/85 via-[#062445]/15 to-transparent transition-opacity duration-300 ${
                    isHighlighted ? 'opacity-100' : 'opacity-85 md:opacity-0'
                  }`}
                />

                {/* Top-left sharp rectangular white arrow box matching reference */}
                <div
                  className={`absolute top-5 left-5 w-12 h-12 rounded-none bg-white text-[#084681] group-hover:bg-[#63c6e4] group-hover:text-white flex items-center justify-center shadow-md transition-all duration-200 ${
                    isHighlighted
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-100 md:opacity-0 md:-translate-y-1'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>

                {/* Bottom caption */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 transition-all duration-200 ${
                    isHighlighted
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-100 md:opacity-0 md:translate-y-1'
                  }`}
                >
                  <p className="text-xs font-medium text-white/85 mb-1">
                    {project.category}
                  </p>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white leading-snug">
                    {project.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

import React, { useRef } from 'react';
import { Star } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { IMAGES, TESTIMONIALS } from '../data/tipicData';
import { MaritimeImage } from './MaritimeImage';

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 24,
    mass: 0.9,
  });

  const bgY = useTransform(smoothProgress, [0, 1], ['-14%', '14%']);

  return (
    <section
      ref={sectionRef}
      aria-label="Client and P&I Club Testimonials"
      className="relative py-20 lg:py-28 bg-[#084681] overflow-hidden"
    >
      {/* Full-width Indigo Dye tinted aerial container ship backdrop with parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          style={{ y: bgY, scale: 1.18 }}
          className="absolute -inset-y-20 inset-x-0 will-change-transform"
        >
          <MaritimeImage
            src={IMAGES.heroVessel}
            alt="Aerial container vessel in open sea"
            className="w-full h-full opacity-35"
            objectPosition="center center"
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,70,129,0.84) 0%, rgba(8,70,129,0.72) 50%, rgba(8,70,129,0.9) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold text-[#63c6e4] mb-2">Testimonials</p>
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl leading-tight tracking-tight [text-wrap:balance]">
            What Partners and Clients Think About Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-white p-7 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-amber-500 mb-4"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-amber-500 text-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="text-sm text-[#4a6275] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#dbdfe2]/60 flex items-center gap-3.5">
                <div
                  className="w-11 h-11 rounded-full bg-[#084681] text-white font-display font-bold text-xs flex items-center justify-center shrink-0 border-2 border-[#63c6e4]"
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-[#084681] truncate">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#8197a5] truncate">
                    {item.role} · {item.organization}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

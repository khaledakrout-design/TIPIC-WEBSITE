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
      {/* Vivid Aerial Container Ship Backdrop with Parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#061f38]">
        <motion.div
          style={{ y: bgY, scale: 1.18 }}
          className="absolute -inset-y-20 inset-x-0 will-change-transform"
        >
          <MaritimeImage
            src={IMAGES.heroVessel}
            alt="Aerial container vessel in open sea"
            className="w-full h-full opacity-80"
            objectPosition="center center"
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,28,52,0.52) 0%, rgba(6,28,52,0.38) 50%, rgba(6,28,52,0.62) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-white/90 mb-2">Testimonials</p>
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl leading-tight tracking-tight [text-wrap:balance]">
            What Partners and Clients Think About Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-none bg-white p-8 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div
                  className="flex items-center gap-1.5 mb-5"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => {
                    const filled = starIdx < item.rating;
                    return (
                      <Star
                        key={starIdx}
                        className={`w-4 h-4 ${
                          filled
                            ? 'fill-[#fe5624] text-[#fe5624]'
                            : 'fill-[#fe5624]/20 text-[#fe5624]/20'
                        }`}
                        aria-hidden="true"
                      />
                    );
                  })}
                </div>

                <p className="text-sm text-[#5f7283] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-[#edf2f7]">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <p
                    className={`font-display font-bold text-[15px] truncate ${
                      item.featured ? 'text-[#63c6e4]' : 'text-[#084681]'
                    }`}
                  >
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

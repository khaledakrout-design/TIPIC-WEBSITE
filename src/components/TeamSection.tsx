import React from 'react';
import { Mail, Phone, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { TEAM_MEMBERS } from '../data/tipicData';
import { MaritimeImage } from './MaritimeImage';

interface TeamSectionProps {
  onContactMember: (memberName: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onContactMember }) => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-sm font-semibold text-[#fe5624] mb-2">Dedicated Team</p>
          <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl tracking-tight">
            Our Expert Team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.45, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className={`group rounded-none bg-white overflow-hidden transition-shadow duration-300 flex flex-col ${
                member.featured
                  ? 'shadow-[0_20px_48px_rgba(8,70,129,0.12)] border border-transparent'
                  : 'shadow-[0_6px_20px_rgba(8,70,129,0.03)] border border-[#eceff2] hover:shadow-lg'
              }`}
            >
              <div className="aspect-[370/320] overflow-hidden bg-[#f1f4f6]">
                <MaritimeImage
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  className="w-full h-full transition-transform duration-500 group-hover:scale-103"
                  objectPosition="center 15%"
                  fallbackTitle={member.name}
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3
                    className={`font-display font-bold text-lg ${
                      member.featured ? 'text-[#63c6e4]' : 'text-[#084681]'
                    }`}
                  >
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#8197a5]">{member.role}</p>
                  <p className="mt-0.5 text-xs text-[#8197a5]/90">{member.portFocus}</p>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onContactMember(member.name)}
                    aria-label={`Email ${member.name}`}
                    className="w-9 h-9 rounded-none border border-[#dbdfe2] hover:border-[#63c6e4] hover:bg-[#63c6e4] text-[#8197a5] hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={`tel:${member.phone.replace(/\s+/g, '')}`}
                    aria-label={`Call ${member.name}`}
                    className={`w-9 h-9 rounded-none flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] ${
                      member.featured
                        ? 'bg-[#63c6e4] text-white hover:bg-[#4db7d8]'
                        : 'border border-[#dbdfe2] text-[#8197a5] hover:border-[#63c6e4] hover:bg-[#63c6e4] hover:text-white'
                    }`}
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onContactMember(member.name)}
                    aria-label={`Assign case to ${member.name}`}
                    className="w-9 h-9 rounded-none border border-[#dbdfe2] hover:border-[#63c6e4] hover:bg-[#63c6e4] text-[#8197a5] hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4]"
                  >
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

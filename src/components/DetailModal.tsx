import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type NewsArticle, type ProjectItem } from '../data/tipicData';
import { MaritimeImage } from './MaritimeImage';

type DetailPayload =
  | { type: 'project'; item: ProjectItem }
  | { type: 'article'; item: NewsArticle }
  | null;

interface DetailModalProps {
  detail: DetailPayload;
  onClose: () => void;
  onContactForDetail: (contextTitle: string) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  detail,
  onClose,
  onContactForDetail,
}) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && detail) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [detail, onClose]);

  return (
    <AnimatePresence>
      {detail && (
        <div
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#084681]/65 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-[#dbdfe2] overflow-hidden my-8"
          >
            <div className="relative h-56 sm:h-64 bg-[#084681]">
              <MaritimeImage
                src={detail.item.image}
                alt={detail.item.title}
                objectPosition={detail.item.imagePosition}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#084681]/85 via-[#084681]/25 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail view"
                className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/95 text-[#084681] hover:bg-[#63c6e4] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-semibold text-[#63c6e4] mb-1">
                  {detail.type === 'project'
                    ? `${detail.item.category} · ${detail.item.port} · ${detail.item.year}`
                    : `${detail.item.category} · ${detail.item.date} · ${detail.item.readTime}`}
                </p>
                <h2 id="detail-modal-title" className="font-display font-bold text-xl sm:text-2xl">
                  {detail.item.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              {detail.type === 'project' ? (
                <>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#084681] mb-1">
                      Incident &amp; Survey Scope
                    </h3>
                    <p className="text-sm sm:text-base text-[#4a6275] leading-relaxed">
                      {detail.item.summary}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#f7f9fb] border border-[#dbdfe2] p-4">
                    <h3 className="font-display font-bold text-sm text-[#084681] mb-1">
                      Resolution &amp; Outcome
                    </h3>
                    <p className="text-sm text-[#2a5f92] leading-relaxed">
                      {detail.item.outcome}
                    </p>
                  </div>
                </>
              ) : (
                <div className="space-y-3.5 text-sm sm:text-base text-[#4a6275] leading-relaxed">
                  {detail.item.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-[#dbdfe2]/70 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-[#dbdfe2] text-sm font-medium text-[#8197a5] hover:text-[#084681] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => onContactForDetail(detail.item.title)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm cursor-pointer transition-colors"
                >
                  Request Related Support
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect } from 'react';
import {
  X,
  ArrowRight,
  AlertTriangle,
  Syringe,
  Users,
  ClipboardCheck,
  CheckCircle2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type NewsArticle, type ProjectItem, type ServiceItem } from '../data/tipicData';
import { MaritimeImage } from './MaritimeImage';

type DetailPayload =
  | { type: 'project'; item: ProjectItem }
  | { type: 'article'; item: NewsArticle }
  | { type: 'service'; item: ServiceItem }
  | null;

interface DetailModalProps {
  detail: DetailPayload;
  onClose: () => void;
  onContactForDetail: (contextTitle: string, isService?: boolean) => void;
}

const SERVICE_MODAL_ICON: Record<ServiceItem['icon'], React.ReactNode> = {
  pollution: <AlertTriangle className="w-8 h-8 text-white stroke-[1.5]" aria-hidden="true" />,
  medical: <Syringe className="w-8 h-8 text-white stroke-[1.5]" aria-hidden="true" />,
  stowaway: <Users className="w-8 h-8 text-white stroke-[1.5]" aria-hidden="true" />,
  survey: <ClipboardCheck className="w-8 h-8 text-white stroke-[1.5]" aria-hidden="true" />,
};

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
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#031d38]/70 backdrop-blur-sm overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl rounded-none bg-white shadow-2xl border border-[#dbdfe2] overflow-hidden my-8"
          >
            {detail.type === 'service' ? (
              <div className="relative bg-[#084681] px-6 py-6 sm:px-8 sm:py-7 text-white flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-none bg-[#45bde4] flex items-center justify-center shrink-0 shadow-md">
                    {SERVICE_MODAL_ICON[detail.item.icon]}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#63c6e4] mb-1">
                      {detail.item.responseTime}
                    </p>
                    <h2 id="detail-modal-title" className="font-display font-bold text-xl sm:text-2xl leading-tight">
                      {detail.item.title}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close detail view"
                  className="w-9 h-9 rounded-none bg-white/95 text-[#084681] hover:bg-[#63c6e4] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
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
                  className="absolute top-4 right-4 w-9 h-9 rounded-none bg-white/95 text-[#084681] hover:bg-[#63c6e4] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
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
            )}

            <div className="p-6 sm:p-8 space-y-5">
              {detail.type === 'service' ? (
                <>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#084681] mb-1.5">
                      Operational Scope
                    </h3>
                    <p className="text-sm sm:text-base text-[#4a6275] leading-relaxed">
                      {detail.item.fullDesc}
                    </p>
                  </div>
                  <div className="rounded-none bg-[#f7f8f9] border border-[#e5e9ee] p-5">
                    <h3 className="font-display font-bold text-sm text-[#084681] mb-3">
                      Key Deliverables &amp; Support
                    </h3>
                    <ul className="space-y-2.5">
                      {detail.item.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#084681]">
                          <CheckCircle2
                            className="w-4 h-4 text-[#63c6e4] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : detail.type === 'project' ? (
                <>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#084681] mb-1">
                      Incident &amp; Survey Scope
                    </h3>
                    <p className="text-sm sm:text-base text-[#4a6275] leading-relaxed">
                      {detail.item.summary}
                    </p>
                  </div>
                  <div className="rounded-none bg-[#f7f9fb] border border-[#dbdfe2] p-4">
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
                  className="px-4 py-2 rounded-none border border-[#dbdfe2] text-sm font-medium text-[#8197a5] hover:text-[#084681] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => onContactForDetail(detail.item.title, detail.type === 'service')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm cursor-pointer transition-colors"
                >
                  {detail.type === 'service'
                    ? `Instruct ${detail.item.title}`
                    : 'Request Related Support'}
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

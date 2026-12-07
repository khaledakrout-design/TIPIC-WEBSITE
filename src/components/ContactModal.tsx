import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, PhoneCall, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, TUNISIAN_PORTS } from '../data/tipicData';
import {
  generateDispatchReference,
  validateInquiryForm,
  type InquiryFormInput,
} from '../utils/tipicLogic';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  defaultAttention?: string;
}

const INITIAL_FORM: InquiryFormInput = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  port: 'Rades',
  serviceType: SERVICES[0].title,
  urgency: 'urgent-24-7',
  vesselName: '',
  message: '',
};

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  defaultService,
  defaultAttention,
}) => {
  const [form, setForm] = useState<InquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSubmittedRef(null);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        serviceType: defaultService || prev.serviceType,
        message: defaultAttention
          ? `Attention: ${defaultAttention} — `
          : prev.message,
      }));
    }
  }, [isOpen, defaultService, defaultAttention]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    const refCode = generateDispatchReference(form.port, form.urgency);
    setErrors({});
    setSubmittedRef(refCode);
  };

  const handleResetAndClose = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#084681]/65 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl rounded-none bg-white shadow-2xl border border-[#dbdfe2] overflow-hidden my-8"
          >
            {/* Modal Header */}
            <div className="bg-[#084681] px-6 py-5 flex items-center justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-semibold text-[#63c6e4]">
                  24/7 Duty Desk · All Tunisian Ports
                </p>
                <h2 id="contact-modal-title" className="font-display font-bold text-xl mt-0.5">
                  Appoint TIPIC or Request Immediate Assistance
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close contact dialog"
                className="w-9 h-9 rounded-none bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-[#63c6e4]/15 text-[#084681] mx-auto flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#63c6e4]" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#084681]">
                  Dispatch Notice Logged
                </h3>
                <p className="mt-2 text-sm text-[#8197a5] max-w-md mx-auto leading-relaxed">
                  Our duty correspondent for <strong className="text-[#084681]">{form.port}</strong> has received your instructions and will contact <strong className="text-[#084681]">{form.email}</strong> shortly.
                </p>
                <div className="mt-5 inline-block rounded-xl bg-[#f7f9fb] border border-[#dbdfe2] px-5 py-3">
                  <p className="text-xs text-[#8197a5]">Case Reference Number</p>
                  <p className="font-display font-bold text-lg text-[#084681] tabular-nums">
                    {submittedRef}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="tel:+21671950741"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none border border-[#dbdfe2] text-sm font-semibold text-[#084681] hover:border-[#63c6e4]"
                  >
                    <PhoneCall className="w-4 h-4 text-[#63c6e4]" aria-hidden="true" />
                    Call Duty Desk: +216 71 950 741
                  </a>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-6 py-2.5 rounded-none bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="tipic-full-name"
                      className="block text-xs font-semibold text-[#084681] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="tipic-full-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Capt. / Claims Handler Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] focus:outline-none focus:border-[#63c6e4] focus:ring-2 focus:ring-[#63c6e4]/25"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="tipic-org"
                      className="block text-xs font-semibold text-[#084681] mb-1.5"
                    >
                      P&amp;I Club / Shipowner / Agency
                    </label>
                    <input
                      id="tipic-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Organization name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] focus:outline-none focus:border-[#63c6e4] focus:ring-2 focus:ring-[#63c6e4]/25"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="tipic-email"
                      className="block text-xs font-semibold text-[#084681] mb-1.5"
                    >
                      Corporate Email *
                    </label>
                    <input
                      id="tipic-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="claims@maritimeclub.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] focus:outline-none focus:border-[#63c6e4] focus:ring-2 focus:ring-[#63c6e4]/25"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="tipic-phone"
                      className="block text-xs font-semibold text-[#084681] mb-1.5"
                    >
                      Phone / 24/7 Contact *
                    </label>
                    <input
                      id="tipic-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+216 71 950 741"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] focus:outline-none focus:border-[#63c6e4] focus:ring-2 focus:ring-[#63c6e4]/25"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="tipic-port"
                      className="block text-xs font-semibold text-[#084681] mb-1.5"
                    >
                      Tunisian Port *
                    </label>
                    <select
                      id="tipic-port"
                      value={form.port}
                      onChange={(e) => setForm({ ...form, port: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] bg-white focus:outline-none focus:border-[#63c6e4]"
                    >
                      {TUNISIAN_PORTS.map((p) => (
                        <option key={p} value={p}>
                          Port of {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="tipic-service"
                      className="block text-xs font-semibold text-[#084681] mb-1.5"
                    >
                      Service Scope
                    </label>
                    <select
                      id="tipic-service"
                      value={form.serviceType}
                      onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] bg-white focus:outline-none focus:border-[#63c6e4]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="tipic-vessel"
                      className="block text-xs font-semibold text-[#084681] mb-1.5"
                    >
                      Vessel Name / IMO
                    </label>
                    <input
                      id="tipic-vessel"
                      type="text"
                      value={form.vesselName}
                      onChange={(e) => setForm({ ...form, vesselName: e.target.value })}
                      placeholder="MV Horizon"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] focus:outline-none focus:border-[#63c6e4]"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#084681] mb-1.5">
                    Response Priority
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, urgency: 'urgent-24-7' })}
                      className={`py-2.5 px-3 rounded-none text-xs font-semibold border transition-colors cursor-pointer ${
                        form.urgency === 'urgent-24-7'
                          ? 'bg-[#084681] text-white border-[#084681]'
                          : 'bg-white text-[#8197a5] border-[#dbdfe2] hover:border-[#63c6e4]'
                      }`}
                    >
                      24/7 Urgent Dispatch
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, urgency: 'standard' })}
                      className={`py-2.5 px-3 rounded-none text-xs font-semibold border transition-colors cursor-pointer ${
                        form.urgency === 'standard'
                          ? 'bg-[#084681] text-white border-[#084681]'
                          : 'bg-white text-[#8197a5] border-[#dbdfe2] hover:border-[#63c6e4]'
                      }`}
                    >
                      Planned Attendance / Quote
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="tipic-message"
                    className="block text-xs font-semibold text-[#084681] mb-1.5"
                  >
                    Case Details &amp; Instructions *
                  </label>
                  <textarea
                    id="tipic-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe vessel ETA, berth, incident nature, or survey scope..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbdfe2] text-sm text-[#084681] focus:outline-none focus:border-[#63c6e4] focus:ring-2 focus:ring-[#63c6e4]/25"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#8197a5]">
                    Direct hotline: <strong className="text-[#084681] tabular-nums">+216 71 950 741</strong>
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="px-4 py-2.5 rounded-none border border-[#dbdfe2] text-sm font-medium text-[#8197a5] hover:text-[#084681] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-none bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm shadow-sm cursor-pointer transition-colors"
                    >
                      Submit Dispatch Request
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React from 'react';
import { ServiceItem } from '../types';
import { X, CheckCircle2, ArrowRight, Award, BarChart3, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestProposal: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onRequestProposal,
}) => {
  if (!service) return null;

  const details = service.fullDetails;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 bg-black/50 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-white border border-[#E5E5E5] shadow-2xl rounded-2xl my-auto text-[#111111] overflow-hidden max-h-[90vh] flex flex-col transition-colors duration-300"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 lg:p-8 border-b border-[#E5E5E5] bg-[#FAFAFA] shrink-0">
            <div className="flex items-center gap-3">
              <span className="p-2 sm:p-2.5 bg-[#D71920] text-white rounded-lg">
                <Layers className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#111111]">
                  {service.title}
                </h3>
                <span className="text-[9px] sm:text-[10px] font-mono text-[#777777] uppercase tracking-widest block">
                  CORNERPOINT EDITORIAL CAPABILITIES
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 text-[#555555] hover:text-[#111111] hover:bg-[#E5E5E5] transition-colors border border-[#E5E5E5] rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-5 sm:p-8 space-y-6 sm:space-y-8 overflow-y-auto">
            
            {/* Overview */}
            <div>
              <span className="text-xs font-mono text-[#D71920] uppercase tracking-widest block mb-2 font-bold">
                SERVICE OVERVIEW
              </span>
              <p className="text-[#555555] text-sm sm:text-base leading-relaxed font-light">
                {details?.overview || service.description}
              </p>
            </div>

            {/* Metrics Callout */}
            {details?.metrics && (
              <div className="bg-[#FAFAFA] p-5 border border-[#E5E5E5] rounded-xl flex items-center gap-4">
                <div className="p-3 bg-red-50 text-[#D71920] border border-red-200 rounded-lg">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#777777] uppercase tracking-widest block">
                    FEATURED BENCHMARK METRIC
                  </span>
                  <span className="font-serif text-xl sm:text-2xl font-bold text-[#111111]">
                    {details.metrics}
                  </span>
                </div>
              </div>
            )}

            {/* Deliverables Grid */}
            {details?.keyDeliverables && (
              <div>
                <span className="text-xs font-mono text-[#777777] uppercase tracking-widest block mb-4 font-bold">
                  KEY DELIVERABLES & OUTCOMES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {details.keyDeliverables.map((item) => (
                    <div
                      key={item}
                      className="p-3.5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg flex items-center gap-3 text-xs text-[#111111] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Case Example */}
            {details?.featuredClientCase && (
              <div className="p-4 bg-[#FAFAFA] border-l-2 border-[#D71920] space-y-1 rounded-r-lg">
                <span className="text-[10px] font-mono text-[#777777] uppercase tracking-widest flex items-center gap-1.5 font-bold">
                  <Award className="w-3.5 h-3.5 text-[#D71920]" />
                  CASE STUDY HIGHLIGHT
                </span>
                <p className="text-xs text-[#555555] italic">
                  "{details.featuredClientCase}"
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 border border-[#E5E5E5] hover:border-[#111111] text-xs font-semibold tracking-wider uppercase text-[#555555] hover:text-[#111111] transition-colors cursor-pointer rounded-lg"
              >
                CLOSE INSPECTOR
              </button>

              <button
                onClick={() => {
                  onClose();
                  onRequestProposal(service.title);
                }}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-lg"
              >
                <span>REQUEST SERVICE PROPOSAL</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

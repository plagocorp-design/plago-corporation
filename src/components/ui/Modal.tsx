import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-neutral-900 border border-neon-red/30 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-[0_0_50px_rgba(255,0,51,0.2)]"
          >
            {/* Header */}
            <div className="sticky top-0 bg-neutral-900/95 backdrop-blur border-b border-white/10 p-6 flex justify-between items-center z-10">
              <h3 className="text-2xl font-black uppercase text-white tracking-wide">
                {title} <span className="text-neon-red">.</span>
              </h3>
              <button 
                onClick={onClose}
                className="p-2 bg-white/5 hover:bg-neon-red hover:text-white rounded-full transition-colors text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-8">
              {children}
            </div>
            
            {/* Decoration Lines */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-red via-transparent to-neon-red opacity-50"></div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, MessageCircle, Book, Shield, Zap } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HelpModal = ({ isOpen, onClose }: HelpModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>

              {/* Header */}
              <div className="text-center mb-8">
                <HelpCircle className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Help Center</h2>
                <p className="text-gray-400">Find answers to common questions and get support</p>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2 text-purple-500" />
                    Getting Started
                  </h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong>How do I sign up?</strong> Click "Get Started Free" and choose your preferred sign-in method.</p>
                    <p><strong>Is there a free plan?</strong> Yes! Get 30 AI generations and basic features for free.</p>
                    <p><strong>What is KiloCode?</strong> An AI-powered workspace that transforms your ideas into production-ready code in minutes.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <Book className="w-5 h-5 mr-2 text-blue-500" />
                    Features & Usage
                  </h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong>AI Code Generation:</strong> Describe what you want in plain English, and our AI generates production-ready code.</p>
                    <p><strong>Real-time Collaboration:</strong> See cursors, leave comments, and work together seamlessly.</p>
                    <p><strong>Instant Deployment:</strong> One-click deploy to production with SSL, CDN, and monitoring included.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-green-500" />
                    Security & Privacy
                  </h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong>Data Security:</strong> All code and data is encrypted and stored securely.</p>
                    <p><strong>Privacy:</strong> We never share your code or personal information with third parties.</p>
                    <p><strong>Compliance:</strong> SOC 2 Type II certified with regular security audits.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                    Power Hours
                  </h3>
                  <div className="space-y-3 text-gray-300">
                    <p><strong>What are Power Hours?</strong> 2x faster AI generation when you need it most.</p>
                    <p><strong>How do I get them?</strong> Included in Pro and Team plans, or purchase separately.</p>
                    <p><strong>Do they expire?</strong> Power Hours refresh monthly and expire at the end of each billing cycle.</p>
                  </div>
                </div>
              </div>

              {/* Contact CTA */}
              <div className="mt-8 p-6 bg-zinc-800/50 rounded-2xl text-center">
                <h4 className="text-white font-semibold mb-2">Still need help?</h4>
                <p className="text-gray-400 mb-4">Our support team is here to help you succeed.</p>
                <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300">
                  Contact Support
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HelpModal;
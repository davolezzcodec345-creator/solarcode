'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, MessageCircle, Code, Trophy, Heart } from 'lucide-react';

interface CommunityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CommunityModal = ({ isOpen, onClose }: CommunityModalProps) => {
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
                <Users className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Join Our Community</h2>
                <p className="text-gray-400">Connect with developers, share projects, and get help</p>
              </div>

              {/* Community Platforms */}
              <div className="space-y-6">
                <div className="bg-zinc-800/50 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <MessageCircle className="w-8 h-8 text-indigo-500 mr-3" />
                    <div>
                      <h3 className="text-lg font-semibold text-white">Discord Community</h3>
                      <p className="text-gray-400">Real-time chat, support, and project showcases</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>10,000+ members</span>
                    <span>24/7 active</span>
                  </div>
                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    Join Discord
                  </button>
                </div>

                <div className="bg-zinc-800/50 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <Code className="w-8 h-8 text-green-500 mr-3" />
                    <div>
                      <h3 className="text-lg font-semibold text-white">GitHub Discussions</h3>
                      <p className="text-gray-400">Technical discussions, bug reports, and feature requests</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>Open source</span>
                    <span>Community driven</span>
                  </div>
                  <button className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    View Discussions
                  </button>
                </div>

                <div className="bg-zinc-800/50 rounded-2xl p-6">
                  <div className="flex items-center mb-4">
                    <Trophy className="w-8 h-8 text-yellow-500 mr-3" />
                    <div>
                      <h3 className="text-lg font-semibold text-white">Showcase Gallery</h3>
                      <p className="text-gray-400">Share your projects and get featured</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>Featured projects</span>
                    <span>Monthly winners</span>
                  </div>
                  <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    View Gallery
                  </button>
                </div>
              </div>

              {/* Community Guidelines */}
              <div className="mt-8 p-6 bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-2xl border border-purple-500/20">
                <div className="flex items-center mb-3">
                  <Heart className="w-5 h-5 text-pink-500 mr-2" />
                  <h4 className="text-white font-semibold">Community Guidelines</h4>
                </div>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• Be respectful and inclusive</li>
                  <li>• Help others learn and grow</li>
                  <li>• Share your knowledge and projects</li>
                  <li>• Follow our code of conduct</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CommunityModal;
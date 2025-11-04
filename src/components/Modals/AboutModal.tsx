'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Target, Award, TrendingUp } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal = ({ isOpen, onClose }: AboutModalProps) => {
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
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">KC</span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">About KiloCode</h2>
                <p className="text-gray-400">Building the future of software development</p>
              </div>

              {/* Mission */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-purple-500 mr-3" />
                  <h3 className="text-lg font-semibold text-white">Our Mission</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  We believe developers should spend time creating, not configuring. KiloCode is an AI-powered workspace that transforms your ideas into production-ready code in minutes, not weeks. We're democratizing software development by making it accessible to everyone, from solo developers to large teams.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-zinc-800/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">2024</div>
                  <div className="text-gray-400 text-sm">Founded</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">8</div>
                  <div className="text-gray-400 text-sm">Team Members</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">10K+</div>
                  <div className="text-gray-400 text-sm">Users</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">50K+</div>
                  <div className="text-gray-400 text-sm">Components Generated</div>
                </div>
              </div>

              {/* Values */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-yellow-500 mr-3" />
                  <h3 className="text-lg font-semibold text-white">Our Values</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-zinc-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-2">Innovation First</h4>
                    <p className="text-gray-400 text-sm">We push the boundaries of what's possible with AI and developer tools.</p>
                  </div>
                  <div className="bg-zinc-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-2">Developer Experience</h4>
                    <p className="text-gray-400 text-sm">Every feature we build is designed with developers in mind.</p>
                  </div>
                  <div className="bg-zinc-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-2">Transparency</h4>
                    <p className="text-gray-400 text-sm">We believe in open communication and building in public.</p>
                  </div>
                  <div className="bg-zinc-800/30 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-2">Quality</h4>
                    <p className="text-gray-400 text-sm">We never compromise on code quality or user experience.</p>
                  </div>
                </div>
              </div>

              {/* Team */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-green-500 mr-3" />
                  <h3 className="text-lg font-semibold text-white">Our Team</h3>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Founded by a team of experienced developers and AI engineers, KiloCode brings together expertise in machine learning, full-stack development, and user experience design. We're backed by leading investors and committed to building tools that make a real difference.
                </p>
                <div className="flex items-center justify-center">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <div key={i} className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full border-2 border-zinc-800"></div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <TrendingUp className="w-5 h-5 text-green-500 mr-2" />
                  <span className="text-green-400 font-medium">Growing rapidly</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">
                  Join thousands of developers who trust KiloCode for their projects
                </p>
                <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25">
                  Start Building Today
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AboutModal;
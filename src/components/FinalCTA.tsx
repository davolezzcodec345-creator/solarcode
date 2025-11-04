import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const FinalCTA = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Background gradient spotlight */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-pink-900/20 to-blue-900/20"></div>
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Build Something{' '}
            <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
              AMAZING?
            </span>
          </h2>

          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join 10,000+ developers turning ideas into reality
          </p>

          <motion.a
            href="/auth/signup"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white text-xl font-bold py-6 px-12 rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105 mb-6 inline-block"
          >
            Get Started Free
            <ArrowRight className="inline ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </motion.a>

          <p className="text-gray-400 text-sm">
            No credit card required • Cancel anytime • 30 AI generations free
          </p>
        </motion.div>

        {/* Floating code snippets effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100 }}
              animate={{
                opacity: [0, 0.3, 0],
                y: [-100, -200, -300],
                x: Math.random() * 200 - 100,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "linear",
              }}
              className="absolute text-xs text-gray-600 font-mono"
            >
              {['const app =', 'function build()', 'export default', 'import React', 'useState(()', 'const data ='][i]}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
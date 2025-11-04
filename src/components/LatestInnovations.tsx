import { motion } from 'framer-motion';
import { innovationsData } from '../data/innovationsData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const badgeColors = {
  NEW: 'from-green-500 to-emerald-500',
  IMPROVED: 'from-blue-500 to-cyan-500',
  FEATURE: 'from-purple-500 to-pink-500',
};

const LatestInnovations = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Always Improving
          </h2>
          <p className="text-gray-400 text-lg">
            We ship fast. You build faster.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {innovationsData.map((innovation, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${badgeColors[innovation.badge]}`}>
                  {innovation.badge}
                </div>
                <span className="text-gray-500 text-sm">{innovation.date}</span>
              </div>

              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors">
                {innovation.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {innovation.preview}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <button className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
            View All Updates →
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default LatestInnovations;
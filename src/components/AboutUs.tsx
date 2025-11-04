import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AboutUs = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-20 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Built by Developers, for Developers
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              We believe developers should spend time creating, not configuring. That's why we built KiloCode - an AI-powered workspace that transforms your ideas into production-ready code in minutes, not weeks.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Founded in 2024, our team of 8 passionate developers has already helped thousands build faster and ship better products.
            </p>
            <button className="text-purple-400 hover:text-purple-300 transition-colors font-medium">
              Learn More About Our Story →
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { label: "Founded", value: "2024" },
              { label: "Team Size", value: "8" },
              { label: "Users", value: "10,000+" },
              { label: "Uptime", value: "99.9%" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-2xl p-6 text-center"
              >
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
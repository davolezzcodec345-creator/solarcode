import { motion } from 'framer-motion';
import { ArrowRight, Code, Zap, Rocket } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    number: 1,
    title: "Describe Your Idea",
    description: "Use plain English. Our AI understands context.",
    icon: Code,
    visual: "Animated text cursor typing",
  },
  {
    number: 2,
    title: "AI Generates Code",
    description: "Production-ready React, Next.js, and backend in seconds.",
    icon: Zap,
    visual: "Code editor with typing animation",
  },
  {
    number: 3,
    title: "Customize & Iterate",
    description: "Refine with AI or edit manually. Full control, zero limits.",
    icon: ArrowRight,
    visual: "Split-screen (design canvas | code editor)",
  },
  {
    number: 4,
    title: "Deploy Instantly",
    description: "One click. Live URL. SSL certificate. CDN. Done.",
    icon: Rocket,
    visual: "Rocket launching animation",
  },
];

const HowItWorks = () => {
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
            Ship Faster Than Ever
          </h2>
          <p className="text-gray-400 text-lg">
            What used to take days now takes minutes
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isVisible ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full h-1 bg-zinc-800 rounded-full mb-16 origin-left"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {/* Step Number Circle */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {step.number}
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <step.icon className="w-8 h-8 text-purple-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 mb-4">
                  {step.description}
                </p>
                <div className="text-sm text-gray-500 italic">
                  {step.visual}
                </div>
              </div>

              {/* Arrow between steps (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 text-purple-500">
                  <ArrowRight size={24} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
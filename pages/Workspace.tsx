import { motion } from 'framer-motion';

const Workspace = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
            KiloCode
          </span>{' '}
          Workspace
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Your AI-powered development environment. Build faster, ship better.
        </p>
        <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8 max-w-md mx-auto">
          <p className="text-gray-400">
            Workspace functionality coming soon...
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Workspace;
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Code, Eye, Smartphone, Monitor, Tablet } from 'lucide-react';

const InteractiveDemo = () => {
  const [currentView, setCurrentView] = useState<'code' | 'preview' | 'mobile'>('preview');
  const [isPlaying, setIsPlaying] = useState(false);

  const views = {
    code: {
      icon: Code,
      title: 'Code Editor',
      description: 'Real-time code generation',
    },
    preview: {
      icon: Eye,
      title: 'Live Preview',
      description: 'See changes instantly',
    },
    mobile: {
      icon: Smartphone,
      title: 'Mobile View',
      description: 'Responsive design testing',
    },
  };

  const demoSteps = [
    {
      code: 'function App() {\n  return (\n    <div className="hero">\n      <h1>Hello World</h1>\n    </div>\n  );\n}',
      preview: '<div class="hero"><h1>Hello World</h1></div>',
      mobile: 'Mobile responsive view',
    },
    {
      code: 'function App() {\n  return (\n    <div className="hero bg-blue-500">\n      <h1 className="text-white">Hello World</h1>\n      <button>Click me</button>\n    </div>\n  );\n}',
      preview: '<div class="hero bg-blue-500"><h1 class="text-white">Hello World</h1><button>Click me</button></div>',
      mobile: 'Interactive button added',
    },
    {
      code: 'function App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div className="hero bg-gradient-to-r from-blue-500 to-purple-600">\n      <h1 className="text-white">Counter: {count}</h1>\n      <button onClick={() => setCount(count + 1)}>Increment</button>\n    </div>\n  );\n}',
      preview: '<div class="hero bg-gradient-to-r from-blue-500 to-purple-600"><h1 class="text-white">Counter: 5</h1><button onClick="...">Increment</button></div>',
      mobile: 'State management working',
    },
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => (prev + 1) % demoSteps.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, demoSteps.length]);

  const CurrentIcon = views[currentView].icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-800">
        <div className="flex items-center space-x-2">
          <CurrentIcon className="w-5 h-5 text-purple-500" />
          <span className="text-white font-medium">{views[currentView].title}</span>
        </div>

        {/* View Toggle */}
        <div className="flex items-center space-x-1 bg-zinc-800 rounded-lg p-1">
          {Object.entries(views).map(([key, view]) => {
            const Icon = view.icon;
            return (
              <button
                key={key}
                onClick={() => setCurrentView(key as typeof currentView)}
                className={`p-2 rounded-md transition-colors ${
                  currentView === key
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* Play Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`p-2 rounded-lg transition-colors ${
            isPlaying
              ? 'bg-green-600 text-white'
              : 'bg-zinc-700 text-gray-400 hover:text-white'
          }`}
        >
          <Play className={`w-4 h-4 ${isPlaying ? 'text-white' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="relative h-64 bg-zinc-950">
        <AnimatePresence mode="wait">
          {currentView === 'code' && (
            <motion.div
              key="code"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full p-4 font-mono text-sm text-green-400 overflow-auto"
            >
              <pre>{demoSteps[currentStep].code}</pre>
            </motion.div>
          )}

          {currentView === 'preview' && (
            <motion.div
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex items-center justify-center"
            >
              <div className="text-center">
                <Monitor className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                <div className="bg-white rounded-lg p-4 shadow-lg max-w-xs">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
                    <h1 className="text-2xl font-bold mb-4">Counter: {currentStep + 1}</h1>
                    <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                      Increment
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {currentView === 'mobile' && (
            <motion.div
              key="mobile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex items-center justify-center"
            >
              <div className="text-center">
                <Smartphone className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                <div className="bg-gray-800 rounded-2xl p-2 shadow-2xl">
                  <div className="bg-black rounded-xl p-4 w-48 h-96 flex flex-col">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-lg flex-1 flex flex-col justify-center">
                      <h1 className="text-lg font-bold mb-3">Counter</h1>
                      <div className="text-3xl font-bold mb-4">{currentStep + 1}</div>
                      <button className="bg-white text-purple-600 px-3 py-2 rounded-lg text-sm font-medium">
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {demoSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentStep ? 'bg-purple-500' : 'bg-zinc-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Rainbow border glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </motion.div>
  );
};

export default InteractiveDemo;
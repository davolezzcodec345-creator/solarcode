import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';
import { featuresData } from '../../src/data/featuresData';
import { Sparkles, Users, Rocket, Database, Code, Zap } from 'lucide-react';

const additionalFeatures = [
  {
    icon: Database,
    title: "Smart Database Management",
    description: "AI-powered database design with automatic schema generation, relationships, and optimization.",
  },
  {
    icon: Code,
    title: "Multi-Language Support",
    description: "Generate code in React, Next.js, Vue, Angular, Node.js, Python, and more with framework-specific best practices.",
  },
  {
    icon: Zap,
    title: "Real-Time Preview",
    description: "See your application come to life instantly as you build, with hot-reload and live updates.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Powerful Features for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
                Modern Development
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to build, deploy, and scale applications with AI assistance.
            </p>
          </div>

          {/* Main Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {featuresData.map((feature, index) => (
              <div
                key={index}
                className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
              >
                <div className="mb-6">
                  <feature.icon className="w-12 h-12 text-purple-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Additional Features */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">More Powerful Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {additionalFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10"
                >
                  <div className="mb-6">
                    <feature.icon className="w-12 h-12 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Comparison */}
          <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8 mb-20">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose SolarCode?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-green-400 mb-4">With SolarCode</h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    AI generates production-ready code
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Real-time collaboration
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    One-click deployment
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    Built-in database management
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-red-400 mb-4">Traditional Development</h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    Manual coding from scratch
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    Complex collaboration setup
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    Manual deployment process
                  </li>
                  <li className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    Separate database tools needed
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Experience the Future?</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of developers who have transformed their workflow with SolarCode.
            </p>
            <a
              href="/auth/signup"
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 inline-block"
            >
              Start Building Free
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
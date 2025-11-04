import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';
import { Book, Code, Zap, Database, Rocket, Users } from 'lucide-react';

const docsSections = [
  {
    icon: Book,
    title: "Getting Started",
    description: "Quick start guide for new users",
    items: ["Account Setup", "First Project", "Basic Navigation"],
  },
  {
    icon: Code,
    title: "Code Generation",
    description: "Learn how to generate code with AI",
    items: ["Natural Language Prompts", "Code Customization", "Best Practices"],
  },
  {
    icon: Zap,
    title: "AI Features",
    description: "Advanced AI capabilities",
    items: ["Claude Integration", "GPT Collaboration", "Context Understanding"],
  },
  {
    icon: Database,
    title: "Database Management",
    description: "Working with databases",
    items: ["Schema Generation", "Data Relationships", "Query Building"],
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Team collaboration features",
    items: ["Real-time Editing", "Team Management", "Role Permissions"],
  },
  {
    icon: Rocket,
    title: "Deployment",
    description: "Deploy your applications",
    items: ["Vercel Integration", "Custom Domains", "Environment Setup"],
  },
];

export default function DocumentationPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
                SolarCode
              </span>{' '}
              Documentation
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to know about building with SolarCode's AI-powered development platform.
            </p>
          </div>

          {/* Quick Start */}
          <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">🚀 Quick Start</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">1</span>
                </div>
                <h3 className="font-semibold mb-2">Sign Up</h3>
                <p className="text-gray-400 text-sm">Create your free account</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">2</span>
                </div>
                <h3 className="font-semibold mb-2">Describe Your Idea</h3>
                <p className="text-gray-400 text-sm">Use natural language</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">3</span>
                </div>
                <h3 className="font-semibold mb-2">Deploy</h3>
                <p className="text-gray-400 text-sm">Launch in minutes</p>
              </div>
            </div>
          </div>

          {/* Documentation Sections */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {docsSections.map((section, index) => (
              <div
                key={index}
                className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10 cursor-pointer"
              >
                <div className="mb-4">
                  <section.icon className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {section.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {section.description}
                </p>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-gray-300 text-sm flex items-center">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* API Reference */}
          <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">🔧 API Reference</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">REST API</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Authentication endpoints</li>
                  <li>• Project management</li>
                  <li>• Code generation</li>
                  <li>• Deployment hooks</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">WebSocket API</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Real-time collaboration</li>
                  <li>• Live code updates</li>
                  <li>• Team chat</li>
                  <li>• Status notifications</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Help & Support */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Need Help?</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-zinc-700 hover:bg-zinc-600 text-white px-6 py-3 rounded-full font-medium transition-colors"
              >
                Contact Support
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
              >
                Join Community
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
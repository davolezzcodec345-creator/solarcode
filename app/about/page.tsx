import Navbar from '../../src/components/Navbar';
import Footer from '../../src/components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">SolarCode</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're building the future of software development with AI-powered tools that make coding accessible to everyone.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                SolarCode was founded with a simple belief: everyone should be able to bring their ideas to life through code.
                We combine cutting-edge AI technology with intuitive design to create tools that empower developers,
                entrepreneurs, and creators to build amazing software faster than ever before.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Our platform transforms natural language descriptions into production-ready code,
                handles complex database relationships, and deploys applications with a single click.
              </p>
            </div>
            <div className="bg-zinc-900/50 backdrop-blur border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-6">Key Milestones</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <div>
                    <div className="font-semibold">2024 - Founded</div>
                    <div className="text-gray-400 text-sm">Started with a vision to democratize coding</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <div>
                    <div className="font-semibold">2025 - AI Integration</div>
                    <div className="text-gray-400 text-sm">Integrated Claude and GPT for advanced code generation</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <div>
                    <div className="font-semibold">2025 - Platform Launch</div>
                    <div className="text-gray-400 text-sm">Full platform with collaboration and deployment features</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Mission</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              We're just getting started. Help us build the future of software development.
            </p>
            <a
              href="/auth/signup"
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 inline-block"
            >
              Start Building Today
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
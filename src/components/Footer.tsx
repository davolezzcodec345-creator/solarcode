'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import HelpModal from './Modals/HelpModal';
import CommunityModal from './Modals/CommunityModal';
import AboutModal from './Modals/AboutModal';

const Footer = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [communityModalOpen, setCommunityModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);

  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Changelog', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Press Kit', href: '#' },
      { name: 'Brand Assets', href: '#' },
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Contact Us', href: '#contact' },
      { name: 'Status Page', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer ref={ref} className="bg-black border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
                ⚡
              </span>
              <span className="text-white">olar</span>
              <span>Code</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Ideas to reality, in minutes.
            </p>
            <div className="flex space-x-4">
              {['Discord', 'Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-400 hover:text-purple-400 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Product Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => {
                      if (link.name === 'Documentation') setHelpModalOpen(true);
                      else if (link.name === 'API Reference') setHelpModalOpen(true);
                      else if (link.name === 'Changelog') setHelpModalOpen(true);
                    }}
                    className="text-gray-400 hover:text-white transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => {
                      if (link.name === 'About Us') setAboutModalOpen(true);
                      else if (link.name === 'Careers') setHelpModalOpen(true);
                      else if (link.name === 'Blog') setHelpModalOpen(true);
                      else if (link.name === 'Press Kit') setHelpModalOpen(true);
                      else if (link.name === 'Brand Assets') setHelpModalOpen(true);
                    }}
                    className="text-gray-400 hover:text-white transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => {
                      if (link.name === 'Help Center') setHelpModalOpen(true);
                      else if (link.name === 'Community') setCommunityModalOpen(true);
                      else if (link.name === 'Contact Us') window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                      else if (link.name === 'Status Page') setHelpModalOpen(true);
                      else if (link.name === 'Privacy Policy') setHelpModalOpen(true);
                      else if (link.name === 'Terms of Service') setHelpModalOpen(true);
                    }}
                    className="text-gray-400 hover:text-white transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-zinc-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full"></div>
              <span className="text-gray-400 text-sm">
                Built with SolarCode
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2025 SolarCode. All Rights Reserved.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <HelpModal
        isOpen={helpModalOpen}
        onClose={() => setHelpModalOpen(false)}
      />
      <CommunityModal
        isOpen={communityModalOpen}
        onClose={() => setCommunityModalOpen(false)}
      />
      <AboutModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />
    </footer>
  );
};

export default Footer;
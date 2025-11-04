'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Zap, Coins, Star } from 'lucide-react';
import { pricingData } from '../../data/pricingData';

interface PricingComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PricingComparisonModal = ({ isOpen, onClose }: PricingComparisonModalProps) => {
  const features = [
    'AI Generations',
    'Projects',
    'Team Collaboration',
    'Custom Domains',
    'Analytics Dashboard',
    'Priority Support',
    'API Access',
    'Power Hours',
    'Marketplace Credits',
    'Dedicated Manager',
    'Custom Integrations',
    'SLA Guarantee',
  ];

  const getFeatureValue = (plan: any, feature: string) => {
    switch (feature) {
      case 'AI Generations':
        return plan.name === 'Free' ? '30/month' :
               plan.name === 'Pro' ? '500/month' :
               plan.name === 'Team' ? 'Unlimited' : 'Unlimited';
      case 'Projects':
        return plan.name === 'Free' ? '1' :
               plan.name === 'Pro' ? '5' :
               plan.name === 'Team' ? 'Unlimited' : 'Unlimited';
      case 'Team Collaboration':
        return plan.name === 'Free' ? '❌' : '✅';
      case 'Custom Domains':
        return plan.name === 'Free' ? '❌' : '✅';
      case 'Analytics Dashboard':
        return plan.name === 'Free' || plan.name === 'Pro' ? '❌' : '✅';
      case 'Priority Support':
        return plan.name === 'Free' ? '❌' : '✅';
      case 'API Access':
        return plan.name === 'Free' || plan.name === 'Pro' ? '❌' : '✅';
      case 'Power Hours':
        return plan.powerHours ? `${plan.powerHours}/month` : '❌';
      case 'Marketplace Credits':
        return plan.marketplaceCredits ? `${plan.marketplaceCredits}/month` : '❌';
      case 'Dedicated Manager':
        return plan.name === 'Enterprise' ? '✅' : '❌';
      case 'Custom Integrations':
        return plan.name === 'Enterprise' ? '✅' : '❌';
      case 'SLA Guarantee':
        return plan.name === 'Enterprise' ? '✅' : '❌';
      default:
        return '❌';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-white z-10"
              >
                <X size={24} />
              </button>

              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">Compare All Plans</h2>
                <p className="text-gray-400">Find the perfect plan for your needs</p>
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  {/* Header Row */}
                  <thead>
                    <tr className="border-b border-zinc-700">
                      <th className="text-left py-4 px-4 text-white font-semibold">Features</th>
                      {pricingData.map((plan, index) => (
                        <th key={plan.name} className="text-center py-4 px-4 min-w-[150px]">
                          <div className="relative">
                            {plan.popular && (
                              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                  Most Popular
                                </span>
                              </div>
                            )}
                            <div className="text-white font-bold text-lg mb-1">{plan.name}</div>
                            <div className="text-2xl font-bold text-white mb-1">
                              ${plan.price.monthly}
                              <span className="text-sm text-gray-400">/mo</span>
                            </div>
                            <div className="text-sm text-gray-400 mb-3">{plan.description}</div>
                            <button className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                              plan.name === 'Free'
                                ? 'bg-zinc-700 hover:bg-zinc-600 text-white'
                                : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white'
                            }`}>
                              {plan.cta}
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Feature Rows */}
                  <tbody>
                    {features.map((feature, index) => (
                      <tr key={feature} className={`border-b border-zinc-800 ${index % 2 === 0 ? 'bg-zinc-900/30' : ''}`}>
                        <td className="py-4 px-4 text-white font-medium">{feature}</td>
                        {pricingData.map((plan) => (
                          <td key={`${plan.name}-${feature}`} className="text-center py-4 px-4 text-gray-300">
                            {getFeatureValue(plan, feature)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Special Features */}
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <Zap className="w-6 h-6 text-yellow-500 mr-3" />
                    <h4 className="text-white font-semibold">Power Hours</h4>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Get 2x faster AI generation when you need it most. Perfect for urgent deadlines and complex projects.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <Coins className="w-6 h-6 text-purple-500 mr-3" />
                    <h4 className="text-white font-semibold">Marketplace Credits</h4>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Access premium components and templates. Use it or lose it - credits refresh monthly.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl p-6">
                  <div className="flex items-center mb-3">
                    <Star className="w-6 h-6 text-green-500 mr-3" />
                    <h4 className="text-white font-semibold">Enterprise Benefits</h4>
                  </div>
                  <p className="text-gray-300 text-sm">
                    Dedicated support, custom integrations, and SLA guarantees for mission-critical applications.
                  </p>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-8 text-center">
                <p className="text-gray-400 mb-4">Need help choosing the right plan?</p>
                <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25">
                  Contact Sales Team
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PricingComparisonModal;
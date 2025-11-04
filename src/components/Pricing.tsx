'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Coins } from 'lucide-react';
import { pricingData } from '../data/pricingData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import PricingComparisonModal from './Modals/PricingComparisonModal';

const Pricing = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [isYearly, setIsYearly] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const handlePayment = async (planName: string, isYearly: boolean) => {
    try {
      // Create Stripe checkout session
      const response = await fetch('/api/payment/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          plan: planName,
          billingInterval: isYearly ? 'yearly' : 'monthly',
        }),
      });

      const { url } = await response.json();
      window.location.href = url; // Redirect to Stripe Checkout
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment processing failed. Please try again.');
    }
  };

  return (
    <section ref={ref} className="py-20 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Choose Your Plan
          </h2>
          <p className="text-gray-400 text-lg">
            Pay for what you need. Scale when you grow.
          </p>
        </motion.div>

        {/* Toggle Switch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center items-center mb-12"
        >
          <span className={`mr-4 ${!isYearly ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${
              isYearly ? 'bg-purple-500' : 'bg-zinc-700'
            }`}
          >
            <motion.div
              animate={{ x: isYearly ? 32 : 4 }}
              className="absolute top-1 w-6 h-6 bg-white rounded-full"
            />
          </button>
          <span className={`ml-4 ${isYearly ? 'text-white' : 'text-gray-400'}`}>Yearly</span>
          {isYearly && (
            <span className="ml-2 bg-green-500 text-white text-sm px-2 py-1 rounded-full">
              💰 Save up to 21%
            </span>
          )}
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {pricingData.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-zinc-900/80 border rounded-3xl p-8 backdrop-blur-sm transition-all duration-300 hover:shadow-lg ${
                plan.popular
                  ? 'border-purple-500 shadow-purple-500/20 scale-105'
                  : 'border-zinc-800 hover:border-purple-500/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-sm px-4 py-2 rounded-full font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-white mb-1">
                  ${isYearly ? plan.price.yearly : plan.price.monthly}
                  <span className="text-lg text-gray-400">
                    /{isYearly ? 'yr' : 'mo'}
                  </span>
                </div>
                {isYearly && plan.price.yearly > 0 && (
                  <div className="text-sm text-green-400 mb-2">
                    Save ${(plan.price.monthly * 12) - plan.price.yearly} vs monthly
                  </div>
                )}
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300">
                    <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
                {plan.powerHours && (
                  <li className="flex items-center text-gray-300">
                    <Zap className="w-4 h-4 text-yellow-500 mr-3 flex-shrink-0" />
                    <span className="text-sm">{plan.powerHours} Power Hours/mo</span>
                  </li>
                )}
                {plan.marketplaceCredits && (
                  <li className="flex items-center text-gray-300">
                    <Coins className="w-4 h-4 text-purple-500 mr-3 flex-shrink-0" />
                    <span className="text-sm">{plan.marketplaceCredits} Marketplace Credits</span>
                  </li>
                )}
              </ul>

              <button
                onClick={() => {
                  if (plan.name === 'Free') {
                    // Redirect to signup
                    window.location.href = '/auth/signup';
                  } else {
                    // Integrate with Stripe/PayPal
                    handlePayment(plan.name, isYearly);
                  }
                }}
                className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
                  plan.name === 'Free'
                    ? 'bg-zinc-700 hover:bg-zinc-600 text-white'
                    : 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 text-white hover:shadow-lg hover:shadow-purple-500/25'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <button
            onClick={() => setShowComparison(true)}
            className="text-purple-400 hover:text-purple-300 transition-colors font-medium"
          >
            Compare all features →
          </button>
        </motion.div>
      </div>

      {/* Comparison Modal */}
      <PricingComparisonModal
        isOpen={showComparison}
        onClose={() => setShowComparison(false)}
      />
    </section>
  );
};

export default Pricing;
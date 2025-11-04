'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export default function AuthErrorPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl shadow-red-500/10 text-center">
        {/* Error Icon */}
        <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>

        {/* Error Message */}
        <h1 className="text-2xl font-bold text-white mb-4">
          Authentication Error
        </h1>
        <p className="text-gray-400 mb-8">
          Something went wrong during sign in. This could be due to an expired link or a configuration issue.
        </p>

        {/* Actions */}
        <div className="space-y-4">
          <button
            onClick={() => router.push('/auth/signup')}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/50"
          >
            Try Again
          </button>

          <button
            onClick={() => router.push('/')}
            className="w-full py-4 rounded-2xl border border-zinc-700 bg-transparent text-white hover:border-zinc-600 hover:bg-zinc-800/50 transition-all flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
        </div>

        {/* Help Text */}
        <p className="text-gray-500 text-sm mt-6">
          Need help? Contact our support team at{' '}
          <a href="mailto:support@kilocode.com" className="text-blue-400 hover:underline">
            support@kilocode.com
          </a>
        </p>
      </div>
    </div>
  );
}
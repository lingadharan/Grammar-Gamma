'use client';

import { useState } from 'react';

export default function LoginComponent() {
  const [mobileNumber, setMobileNumber] = useState('');

  const handleGoogleLogin = () => {
    console.log('Mock Google login');
  };

  const handleAppleLogin = () => {
    console.log('Mock Apple login');
  };

  const handleMobileLogin = () => {
    console.log('Mock mobile login:', mobileNumber);
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-emerald-50 px-4 py-10 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100vh-160px)] max-w-md items-center justify-center">
        <div className="w-full rounded-2xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8">

          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
              Welcome to{' '}
              <span className="text-emerald-600">GrammarGamma</span>
            </h1>

            <p className="mt-2 text-sm text-emerald-700/70">
              Sign in to continue your learning journey
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-lg border border-emerald-200 bg-white px-4 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
            >
              <span className="text-lg font-bold">G</span>
              Continue with Google
            </button>

            <button
              type="button"
              onClick={handleAppleLogin}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-emerald-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
            >
              <span className="text-lg">●</span>
              Continue with Apple
            </button>
          </div>

          <div className="my-7 flex items-center gap-3">
            <div className="h-px flex-1 bg-emerald-100" />

            <span className="text-xs font-medium uppercase tracking-wider text-emerald-600/60">
              or
            </span>

            <div className="h-px flex-1 bg-emerald-100" />
          </div>

          <div>
            <label
              htmlFor="mobile"
              className="mb-2 block text-sm font-semibold text-emerald-950"
            >
              Mobile number
            </label>

            <div className="flex overflow-hidden rounded-lg border border-emerald-200 bg-white focus-within:ring-2 focus-within:ring-emerald-400">
              <span className="flex items-center border-r border-emerald-100 bg-emerald-50 px-3 text-sm font-medium text-emerald-800">
                +91
              </span>

              <input
                id="mobile"
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="Enter mobile number"
                maxLength={10}
                className="min-w-0 flex-1 px-3 py-3 text-sm text-emerald-950 outline-none placeholder:text-emerald-900/30"
              />
            </div>

            <button
              type="button"
              onClick={handleMobileLogin}
              disabled={!mobileNumber}
              className="mt-4 w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-200"
            >
              Continue with Mobile
            </button>
          </div>

          {/* Terms */}
          <p className="mt-7 text-center text-xs leading-5 text-emerald-900/50">
            By continuing, you agree to our{' '}
            <button
              type="button"
              className="font-medium text-emerald-700 hover:text-emerald-900"
            >
              Terms of Service
            </button>{' '}
            and{' '}
            <button
              type="button"
              className="font-medium text-emerald-700 hover:text-emerald-900"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
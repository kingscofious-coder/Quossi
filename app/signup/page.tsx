'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Lock, User, ArrowLeft, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ParticlesBackground from '../ParticlesBackground';

export default function SignUpPage() {
  const [showLogo, setShowLogo] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLogo((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Add signup logic here
    console.log('Sign up:', { name, email, password });
    setTimeout(() => {
      setIsLoading(false);
      router.push('/pricing');
    }, 2000); // 2 second delay for demo
  };

  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="w-[500px] h-[400px] bg-yellow-500/20 blur-[120px] rounded-full animate-breathe" />
      </div>

      {/* Background Floating Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
        <div className="opacity-10 blur-3xl" style={{ animation: 'float-logo 8s ease-in-out infinite' }}>
          <Image
            src="/image-removebg-preview.png"
            alt="Background Logo"
            width={800}
            height={800}
            className="w-[600px] h-[600px] md:w-[800px] md:h-[800px] object-contain"
          />
        </div>
      </div>
      <style>{`
        @keyframes float-logo {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-40px); }
        }
      `}</style>

      <ParticlesBackground />
      
      <div className="w-full max-w-md relative z-10 animate-fade-in-up">
        <Link href="/" className="inline-flex items-center text-gray-400 hover:text-yellow-500 transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        
                <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl p-8 shadow-2xl shadow-yellow-500/5">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="relative h-[130px] mb-0 flex items-center justify-center">
                      {/* Text Version */}
                      <h1 
                        className={`absolute transition-all duration-1000 transform ${
                          !showLogo ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-90 blur-sm translate-y-4'
                        } text-yellow-500 text-5xl font-black tracking-tighter drop-shadow-2xl`}
                      >
                        QUOSSI
                      </h1>
                      
                      {/* Logo Version */}
                      <div 
                        className={`absolute transition-all duration-1000 transform ${
                          showLogo ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-90 blur-sm -translate-y-4'
                        }`}
                      >
                        <Image
                          src="/image-removebg-preview.png"
                          alt="Quossi Logo"
                          width={150}
                          height={150}
                          className="w-32 h-32 object-contain drop-shadow-2xl"
                        />
                      </div>
                    </div>
            <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-gray-400 text-sm">Join Quossi and start your journey</p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Name Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <User className="w-5 h-5 text-gray-500 group-focus-within:text-yellow-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/50 text-white placeholder-gray-500 pl-12 pr-4 py-3.5 rounded-xl border border-zinc-800 focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 focus:outline-none transition-all"
                required
              />
            </div>

            {/* Email Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <Mail className="w-5 h-5 text-gray-500 group-focus-within:text-yellow-500 transition-colors" />
              </div>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/50 text-white placeholder-gray-500 pl-12 pr-4 py-3.5 rounded-xl border border-zinc-800 focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 focus:outline-none transition-all"
                required
              />
            </div>

            {/* Password Input */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <Lock className="w-5 h-5 text-gray-500 group-focus-within:text-yellow-500 transition-colors" />
              </div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/50 text-white placeholder-gray-500 pl-12 pr-4 py-3.5 rounded-xl border border-zinc-800 focus:border-yellow-500/50 focus:ring-1 focus:ring-yellow-500/50 focus:outline-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-yellow-500 hover:bg-yellow-400 disabled:bg-yellow-600 disabled:cursor-not-allowed text-black font-bold py-3.5 rounded-xl transition-all transform active:scale-[0.98] hover:shadow-lg hover:shadow-yellow-500/20 mt-2 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="text-center mt-6 text-sm">
            <span className="text-gray-400">Already have an account? </span>
            <Link href="/signin" className="text-yellow-500 hover:text-yellow-400 font-medium transition-colors hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
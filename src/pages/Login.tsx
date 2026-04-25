import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogIn, Mail, GraduationCap, ShieldCheck } from 'lucide-react';
import { auth, googleProvider, signInWithPopup } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { userData } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans selection:bg-blue-100 selection:text-blue-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.05),transparent)] pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-[48px] p-10 sm:p-14 border border-slate-100 shadow-[0_45px_100px_-25px_rgba(0,0,0,0.08)] relative overflow-hidden text-center">
          <header className="mb-12">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-200 group transition-transform hover:scale-110">
              <GraduationCap className="text-white w-10 h-10" />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-3 leading-tight">
              Welcome to Smart School Notes
            </h1>
            <p className="text-slate-500 font-medium tracking-tight px-4">
              Login to access your curated class notes and study materials instantly
            </p>
          </header>

          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 text-xs rounded-2xl font-bold uppercase tracking-widest shadow-inner">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-4 bg-slate-900 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-blue-600 active:scale-[0.98] transition-all group"
            >
              <div className="bg-white p-1 rounded-md shadow-sm group-hover:scale-110 transition-transform">
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
              </div>
              Continue with Google
            </button>

            <div className="relative py-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-[0.3em] font-black"><span className="bg-white px-4 text-slate-300">Authorized Access</span></div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 font-bold text-sm transition-colors py-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
              School Administrative Login
            </button>
          </div>

          <footer className="mt-14 pt-8 border-t border-slate-50 flex flex-col items-center">
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">Secure Access</span>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
              Only authorized students and teachers<br/>can access this platform
            </p>
          </footer>
        </div>
        
        <div className="text-center mt-8">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-extrabold text-blue-600 tracking-tighter">smart learning</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-bold mt-1">get smart with us</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

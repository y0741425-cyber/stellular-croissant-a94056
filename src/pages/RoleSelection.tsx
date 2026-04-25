import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RoleSelection() {
  const { setRole } = useAuth();
  const navigate = useNavigate();

  const handleSelectRole = async (role: 'student' | 'teacher') => {
    await setRole(role);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.05),transparent)] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white rounded-[48px] p-10 sm:p-14 border border-slate-100 shadow-[0_45px_100px_-25px_rgba(0,0,0,0.08)] text-center">
          <header className="mb-12">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-3 leading-tight">
              One more step...
            </h1>
            <p className="text-slate-500 font-medium tracking-tight">
              How will you be using Smart Learning today?
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.button
              whileHover={{ y: -4 }}
              onClick={() => handleSelectRole('student')}
              className="p-10 rounded-[32px] border-2 border-slate-50 bg-slate-50 hover:bg-white hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10 transition-all group text-left"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                <GraduationCap className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-1 tracking-tight">Student</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">Access notes & materials</p>
            </motion.button>

            <motion.button
              whileHover={{ y: -4 }}
              onClick={() => handleSelectRole('teacher')}
              className="p-10 rounded-[32px] border-2 border-slate-50 bg-slate-50 hover:bg-white hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10 transition-all group text-left"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                <User className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-1 tracking-tight">Teacher</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest leading-relaxed">Upload & manage modules</p>
            </motion.button>
          </div>

          <div className="mt-12 p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center gap-4 text-left">
            <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
              Your role determines your permissions. This choice is persistent and verified by administrative audit.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

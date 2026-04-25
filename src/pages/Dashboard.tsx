import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, GraduationCap } from 'lucide-react';
import { CLASSES } from '../constants';
import Layout from '../components/Layout';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Choose Your Class</h1>
          <p className="text-slate-500 font-medium">Select your grade level to access curated study materials</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLASSES.map((className, index) => (
            <motion.button
              key={className}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => navigate(`/class/${encodeURIComponent(className)}`)}
              className="bg-white p-8 rounded-[32px] border border-slate-200 flex flex-col items-center justify-center text-center group transition-all hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4">
                <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </div>
              
              <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-inner">
                <span className="font-black text-3xl tracking-tighter">{className.split(' ')[1]}</span>
              </div>
              
              <h3 className="font-bold text-slate-800 text-xl tracking-tight mb-1">{className}</h3>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Grade Syllabus</p>
            </motion.button>
          ))}
        </div>

        <div className="mt-16 glass-card p-10 rounded-[40px] flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          <div className="bg-blue-600 p-4 rounded-3xl shadow-xl shadow-blue-200 animate-pulse">
            <GraduationCap className="text-white w-10 h-10" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Ready to master your curriculum?</h2>
            <p className="text-slate-500 font-medium">Smart Learning provides real-time access to notes verified by your school teachers. Search for specific chapters once you enter your class.</p>
          </div>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-sm tracking-wide hover:bg-slate-800 transition-colors shadow-lg active:scale-95 whitespace-nowrap">
            View All Notes
          </button>
        </div>
      </div>
    </Layout>
  );
}

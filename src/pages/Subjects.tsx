import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, FlaskConical, Calculator, Languages, Book, Globe } from 'lucide-react';
import { SUBJECTS } from '../constants';
import Layout from '../components/Layout';

const SUBJECT_ICONS: Record<string, any> = {
  'Mathematics': Calculator,
  'Science': FlaskConical,
  'English': Languages,
  'Hindi': Book,
  'Social Science': Globe
};

const SUBJECT_COLORS: Record<string, string> = {
  'Mathematics': 'text-blue-600 bg-blue-50',
  'Science': 'text-emerald-600 bg-emerald-50',
  'English': 'text-purple-600 bg-purple-50',
  'Hindi': 'text-orange-600 bg-orange-50',
  'Social Science': 'text-cyan-600 bg-cyan-50'
};

export default function Subjects() {
  const { className } = useParams();
  const navigate = useNavigate();

  if (!className) return null;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-4 bg-slate-100 w-fit px-3 py-1 rounded-md">
            <span>Classes</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-blue-600 font-black">{className}</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Select Subject</h1>
          <p className="text-slate-500 font-medium">Dive into your academic modules and learning resources</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SUBJECTS.map((subject, index) => {
            const Icon = SUBJECT_ICONS[subject] || Book;
            const colors = SUBJECT_COLORS[subject] || 'text-slate-600 bg-slate-50';
            
            return (
              <motion.button
                key={subject}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4, scale: 1.01 }}
                onClick={() => navigate(`/class/${encodeURIComponent(className)}/subject/${encodeURIComponent(subject)}`)}
                className="bg-white p-8 rounded-[36px] border border-slate-200 flex items-center justify-between group transition-all hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/5"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-sm ${colors}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-900 text-xl tracking-tight leading-tight mb-1">{subject}</h3>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Curriculum Details</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-3 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Upload as UploadIcon, CheckCircle, AlertCircle, FileText, Send, GraduationCap, BookOpen, User } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth, OperationType, handleFirestoreError } from '../context/AuthContext';
import { CLASSES, SUBJECTS } from '../constants';
import Layout from '../components/Layout';

export default function Upload() {
  const { userData, user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    class: '',
    subject: '',
    chapterName: '',
    content: ''
  });

  if (userData?.role !== 'teacher') {
    return (
      <Layout>
        <div className="max-w-md mx-auto text-center py-20">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900">Access Denied</h1>
          <p className="text-slate-500 mt-2">Only teachers can upload notes to this platform.</p>
          <button onClick={() => navigate('/')} className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">Go Home</button>
        </div>
      </Layout>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.class || !formData.subject || !formData.chapterName || !formData.content) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await addDoc(collection(db, 'notes'), {
        ...formData,
        teacherId: user?.uid,
        teacherName: userData?.displayName || 'Teacher',
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      setFormData({ class: '', subject: '', chapterName: '', content: '' });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      handleFirestoreError(err, OperationType.CREATE, 'notes');
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-4 bg-slate-100 w-fit px-3 py-1 rounded-md">
            <User className="w-3 h-3" />
            <span>Educator Portal</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Upload New Notes</h1>
          <p className="text-slate-500 font-medium tracking-tight">Share your knowledge with your students by publishing verified study modules</p>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[48px] p-10 sm:p-16 border border-slate-100 shadow-[0_45px_100px_-25px_rgba(0,0,0,0.06)]"
        >
          <form onSubmit={handleSubmit} className="space-y-10">
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-[32px] flex items-center gap-4 font-bold shadow-sm"
              >
                <div className="bg-emerald-500 p-2 rounded-full text-white shadow-lg shadow-emerald-200">
                  <CheckCircle className="w-6 h-6" />
                </div>
                Notes Published Successfully!
              </motion.div>
            )}

            {error && (
              <div className="p-6 bg-red-50 border border-red-100 text-red-600 rounded-[32px] flex items-center gap-4 font-bold text-sm shadow-sm">
                <div className="bg-red-500 p-2 rounded-full text-white shadow-lg shadow-red-200">
                  <AlertCircle className="w-6 h-6" />
                </div>
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Target Class</label>
                <div className="relative group">
                  <GraduationCap className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                  <select
                    required
                    value={formData.class}
                    onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                    className="w-full pl-16 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-3xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-400 transition-all font-bold text-slate-800 appearance-none shadow-inner"
                  >
                    <option value="">Select Grade</option>
                    {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Academic Subject</label>
                <div className="relative group">
                  <BookOpen className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full pl-16 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-3xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-400 transition-all font-bold text-slate-800 appearance-none shadow-inner"
                  >
                    <option value="">Select Discipline</option>
                    {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Module / Chapter Name</label>
              <div className="relative group">
                <FileText className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                <input
                  required
                  type="text"
                  placeholder="e.g., Chapter 1: Introduction to Calculus"
                  value={formData.chapterName}
                  onChange={(e) => setFormData({ ...formData, chapterName: e.target.value })}
                  className="w-full pl-16 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-3xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-400 transition-all font-bold text-slate-800 shadow-inner placeholder:text-slate-300"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center ml-4 mr-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Scientific Content (Markdown Supported)</label>
                <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">Verified Format</span>
              </div>
              <textarea
                required
                rows={12}
                placeholder="Compose your notes here using Markdown for advanced formatting..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full p-8 bg-slate-50 border border-slate-100 rounded-[40px] focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white focus:border-blue-400 transition-all font-medium text-slate-700 shadow-inner placeholder:text-slate-300 leading-relaxed min-h-[300px]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white py-6 rounded-[32px] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-blue-500/10 hover:bg-blue-600 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4 group"
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Publishing Module...
                </>
              ) : (
                <>
                  <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Publish To Students
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </Layout>
  );
}

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { ChevronLeft, User, Calendar, FileText, Download, Share2 } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Note } from '../constants';
import { OperationType, handleFirestoreError } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function Notes() {
  const { noteId } = useParams();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      if (!noteId) return;
      try {
        const docRef = doc(db, 'notes', noteId);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          setNote({ id: snapshot.id, ...snapshot.data() } as Note);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `notes/${noteId}`);
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [noteId]);

  if (loading) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-40">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-500 font-medium font-sans">Preparing notes...</p>
        </div>
      </Layout>
    );
  }

  if (!note) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto py-20 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Notes not found</h1>
          <p className="text-slate-500 mt-2">The requested notes could not be found or you don't have access.</p>
          <Link to="/" className="mt-6 inline-block bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold">Return Home</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <article className="max-w-3xl mx-auto pb-20">
        <header className="mb-10">
          <button 
            onClick={() => window.history.back()}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 hover:text-blue-800 transition-colors mb-8 group bg-blue-50 px-4 py-2 rounded-lg border border-blue-100"
          >
            <ChevronLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
            Return to Curriculum
          </button>

          <div className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 mb-10 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="bg-slate-900 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                {note.class}
              </span>
              <span className="bg-blue-50 text-blue-600 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-blue-100">
                {note.subject}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter">
              {note.chapterName}
            </h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-50">
              <div className="flex items-center gap-4">
                <div className="bg-slate-50 p-3 rounded-2xl text-blue-600 shadow-inner">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-black mb-0.5">Authoring Mentor</p>
                  <p className="text-base font-bold text-slate-800 tracking-tight">{note.teacherName}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-slate-50 p-3 rounded-2xl text-slate-400 shadow-inner">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-black mb-0.5">Publish Date</p>
                  <p className="text-base font-bold text-slate-800 tracking-tight">
                    {new Date(note.createdAt?.seconds * 1000).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
              <FileText className="w-4 h-4 text-blue-400" />
              Reading Preview Mode
            </div>
            <div className="flex gap-2">
              <button className="p-2.5 hover:bg-white/10 rounded-xl text-white transition-all">
                <Download className="w-5 h-5 text-blue-400" />
              </button>
              <button className="p-2.5 hover:bg-white/10 rounded-xl text-white transition-all">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="bg-white p-10 sm:p-16 rounded-[60px] border border-slate-100 shadow-[0_45px_100px_-25px_rgba(0,0,0,0.06)] prose prose-slate max-w-none font-sans"
        >
          <div className="prose-headings:text-slate-900 prose-headings:font-black prose-headings:tracking-tight prose-p:text-slate-600 prose-p:text-lg prose-p:leading-relaxed prose-li:text-slate-600 prose-strong:text-slate-900 prose-code:text-blue-600 prose-code:bg-blue-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md">
            <ReactMarkdown>
              {note.content}
            </ReactMarkdown>
          </div>
        </motion.div>

        <footer className="mt-12 text-center">
          <p className="text-sm text-slate-400 italic">
            This section contains complete notes for the selected chapter. Please contact {note.teacherName} for queries.
          </p>
        </footer>
      </article>
    </Layout>
  );
}

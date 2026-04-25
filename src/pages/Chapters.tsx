import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, BookOpen, Clock, User, Search, Filter } from 'lucide-react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Note } from '../constants';
import { OperationType, handleFirestoreError } from '../context/AuthContext';
import Layout from '../components/Layout';

export default function Chapters() {
  const { className, subjectName } = useParams();
  const navigate = useNavigate();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchChapters = async () => {
      if (!className || !subjectName) return;
      setLoading(true);
      try {
        const q = query(
          collection(db, 'notes'),
          where('class', '==', className),
          where('subject', '==', subjectName),
          orderBy('createdAt', 'desc')
        );
        const snapshot = await getDocs(q);
        const fetchedNotes = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Note[];
        setNotes(fetchedNotes);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'notes');
      } finally {
        setLoading(false);
      }
    };

    fetchChapters();
  }, [className, subjectName]);

  const filteredNotes = notes.filter(note => 
    note.chapterName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!className || !subjectName) return null;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-6 bg-slate-100 w-fit px-3 py-1 rounded-md">
            <Link to="/" className="hover:text-blue-600 transition-colors">Classes</Link>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            <Link to={`/class/${encodeURIComponent(className)}`} className="hover:text-blue-600 transition-colors">{className}</Link>
            <ChevronRight className="w-3 h-3 text-slate-300" />
            <span className="text-blue-600">{subjectName}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Chapters List</h1>
              <p className="text-slate-500 font-medium whitespace-pre-line tracking-tight">Access all verified study materials for {subjectName}</p>
            </div>
            
            <div className="relative flex-grow max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="text"
                placeholder="Search modules..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-400 transition-all font-medium text-slate-800 shadow-sm"
              />
            </div>
          </div>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[40px] border border-slate-100">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-6 text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Filtering Chapters</p>
          </div>
        ) : filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredNotes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-6 rounded-[32px] border border-slate-100 hover:border-blue-300 transition-all group shadow-sm hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-start gap-6">
                    <div className="bg-blue-50 w-16 h-16 rounded-[24px] flex items-center justify-center text-blue-600 shrink-0 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <BookOpen className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex gap-2 mb-2">
                        <span className="bg-blue-50 text-blue-600 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-blue-100">New Module</span>
                        <span className="bg-slate-50 text-slate-400 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-slate-100">Verified</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-xl leading-tight mb-2 group-hover:text-blue-600 transition-colors">
                        {note.chapterName}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                          <User className="w-3.5 h-3.5 text-blue-400" />
                          <span className="text-slate-600">{note.teacherName}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold">
                          <Clock className="w-3.5 h-3.5 text-slate-300" />
                          <span>{new Date(note.createdAt?.seconds * 1000).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/notes/${note.id}`)}
                    className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg hover:bg-blue-600 transition-all active:scale-95 w-full sm:w-auto text-center"
                  >
                    Open Notes
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-[40px] p-20 text-center shadow-inner">
            <div className="bg-slate-50 w-20 h-20 rounded-3xl flex items-center justify-center text-slate-200 mx-auto mb-6 shadow-sm">
              <BookOpen className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">No chapters found</h3>
            <p className="text-slate-400 font-medium max-w-sm mx-auto leading-relaxed">
              Our teachers are currently preparing materials for this module. Please check back soon.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}

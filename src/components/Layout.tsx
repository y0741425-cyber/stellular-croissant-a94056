import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogOut, BookOpen, User, Home, GraduationCap, ChevronRight, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { signOut } from '../lib/firebase';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { userData } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Fixed Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-8 flex flex-col gap-1">
          <Link to="/" className="group">
            <h1 className="text-2xl font-bold text-blue-600 tracking-tight">smart learning</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">get smart with us</p>
          </Link>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1.5 font-medium">
          <Link
            to="/"
            className={`flex items-center px-4 py-3 text-sm rounded-xl transition-all duration-200 group ${
              isActive('/') 
                ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
            }`}
          >
            <Home className={`w-5 h-5 mr-3 transition-transform group-hover:scale-110 ${isActive('/') ? 'text-blue-600' : 'text-slate-400'}`} />
            Home
          </Link>

          <Link
            to="/"
            className={`flex items-center px-4 py-3 text-sm rounded-xl transition-all duration-200 group ${
              location.pathname.includes('/class') 
                ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
            }`}
          >
            <GraduationCap className={`w-5 h-5 mr-3 transition-transform group-hover:scale-110 ${location.pathname.includes('/class') ? 'text-blue-600' : 'text-slate-400'}`} />
            Classes
          </Link>

          {userData?.role === 'teacher' && (
            <Link
              to="/upload"
              className={`flex items-center px-4 py-3 text-sm rounded-xl transition-all duration-200 group ${
                isActive('/upload') 
                  ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              <BookOpen className={`w-5 h-5 mr-3 transition-transform group-hover:scale-110 ${isActive('/upload') ? 'text-blue-600' : 'text-slate-400'}`} />
              Upload Notes
            </Link>
          )}
        </nav>

        <div className="p-4 border-t border-slate-100 mb-4">
          <div className="flex items-center p-3 mb-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold mr-3 shadow-inner">
              {userData?.displayName?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-800 truncate">{userData?.displayName || 'User'}</p>
              <p className="text-[10px] uppercase font-extrabold text-blue-600 tracking-wider">
                {userData?.role}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-slate-500 hover:text-red-500 bg-slate-50 hover:bg-red-50 rounded-xl transition-all border border-slate-200 shadow-sm"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header/Breadcrumbs */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center text-sm text-slate-400 space-x-2 font-medium">
            <Link to="/" className="hover:text-blue-600 transition-colors">Smart Learning</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="font-bold text-slate-800">
              {location.pathname === '/' ? 'Dashboard' : 
               location.pathname.includes('/upload') ? 'Teachers' :
               location.pathname.includes('/class') ? 'Curriculum' : 'Notes'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
              <div className="px-3 py-1 bg-white shadow-sm rounded-md text-[10px] font-bold text-slate-600 uppercase">
                Active Session
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </main>

        <footer className="px-8 py-6 border-t border-slate-200 bg-white">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
            <p>Only authorized students and teachers can access this platform</p>
            <div className="flex gap-6">
              <span>Smart Learning v2.0</span>
              <span>Updated: Today</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import {
  Menu,
  X,
  BookOpen,
  Users,
  Info,
  Newspaper,
  PhoneCall,
  LogIn,
  UserPlus,
  LayoutDashboard,
  LogOut,
  ChevronDown,
  Shield,
  GraduationCap
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    activeView,
    setActiveView,
    setAuthModalOpen,
    setAuthModalTab,
    registrations,
    setRegistrationsModalOpen,
    logout
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Accueil' },
    { id: 'courses', label: 'Formations', icon: BookOpen },
    { id: 'trainers', label: 'Formateurs', icon: Users },
    { id: 'about', label: 'À Propos', icon: Info },
    { id: 'news', label: 'Actualités', icon: Newspaper },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  const handleNavClick = (viewId: string) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  };

  const getDashboardView = () => {
    if (!currentUser) return 'home';
    if (currentUser.role === 'student') return 'student-dashboard';
    if (currentUser.role === 'trainer') return 'trainer-dashboard';
    return 'admin-dashboard';
  };

  const getDashboardLabel = () => {
    if (!currentUser) return '';
    if (currentUser.role === 'student') return 'Espace Étudiant';
    if (currentUser.role === 'trainer') return 'Espace Formateur';
    return 'Administration';
  };

  return (
    <header className="sticky top-[33px] z-40 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <Logo showSlogan size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map(link => {
              const isActive = activeView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* Fenêtre des Inscrits Live Button */}
            <button
              onClick={() => setRegistrationsModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-950/90 to-cyan-950/90 border border-emerald-500/50 text-emerald-300 hover:text-white hover:border-emerald-400 transition text-xs font-bold shadow-sm cursor-pointer ml-1"
              title="Ouvrir la fenêtre de la liste des inscrits en temps réel"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>📋 Inscrits Live</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] border border-emerald-500/30">
                {registrations.length}
              </span>
            </button>
          </nav>

          {/* Right Action / Auth */}
          <div className="hidden sm:flex items-center gap-3">
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all text-left"
                >
                  {currentUser.avatar && currentUser.role !== 'student' ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-cyan-500/40"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-cyan-500/40 shrink-0">
                      <GraduationCap className="w-4 h-4 text-cyan-200" />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-white leading-tight">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-cyan-400 font-medium">
                      {currentUser.role === 'student' ? 'Étudiant' : currentUser.role === 'trainer' ? 'Formateur' : 'Admin'}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-slate-800 shadow-2xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div className="px-4 py-2 border-b border-slate-800">
                      <p className="text-xs text-slate-400">Connecté avec</p>
                      <p className="text-xs font-semibold text-white truncate">{currentUser.email}</p>
                    </div>

                    <button
                      onClick={() => handleNavClick(getDashboardView())}
                      className="w-full text-left px-4 py-2.5 text-sm text-cyan-400 hover:bg-slate-800/80 font-medium flex items-center gap-2.5 transition"
                    >
                      <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                      <span>{getDashboardLabel()}</span>
                    </button>

                    <button
                      onClick={() => handleNavClick('courses')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800/80 flex items-center gap-2.5 transition"
                    >
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span>Catalogue Formations</span>
                    </button>

                    <div className="border-t border-slate-800 my-1" />

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-rose-400 hover:bg-rose-950/30 flex items-center gap-2.5 transition"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Se déconnecter</span>
                    </button>
                  </div>
                )}

                <button
                  onClick={() => handleNavClick(getDashboardView())}
                  className="ml-2 hidden xl:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 hover:brightness-110 shadow-lg shadow-cyan-500/20 transition-all"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Mon Espace</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    setAuthModalTab('login');
                    setAuthModalOpen(true);
                  }}
                  className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition flex items-center gap-1.5"
                >
                  <LogIn className="w-4 h-4 text-cyan-400" />
                  <span>Se connecter</span>
                </button>

                <button
                  onClick={() => {
                    setAuthModalTab('register');
                    setAuthModalOpen(true);
                  }}
                  className="px-4 py-2 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-xl shadow-lg shadow-cyan-500/20 transition flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>S'inscrire maintenant</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden items-center gap-2">
            {currentUser && (
              <button
                onClick={() => handleNavClick(getDashboardView())}
                className="p-2 rounded-lg bg-cyan-950/80 border border-cyan-800 text-cyan-400"
                title="Mon Espace"
              >
                <LayoutDashboard className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between ${
                activeView === link.id
                  ? 'bg-cyan-950/70 text-cyan-400 border border-cyan-800/40'
                  : 'text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>{link.label}</span>
              {link.icon && <link.icon className="w-4 h-4 text-slate-400" />}
            </button>
          ))}

          {/* Mobile Inscrits Button */}
          <button
            onClick={() => {
              setRegistrationsModalOpen(true);
              setMobileMenuOpen(false);
            }}
            className="w-full py-2.5 px-4 mb-2 rounded-xl bg-gradient-to-r from-emerald-950 to-cyan-950 border border-emerald-500/50 text-emerald-300 font-bold text-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>📋 Fenêtre des Inscrits Live</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs border border-emerald-500/30">
              {registrations.length} inscrits
            </span>
          </button>

          <div className="border-t border-slate-800 pt-3 mt-2">
            {currentUser ? (
              <div className="space-y-2">
                <button
                  onClick={() => handleNavClick(getDashboardView())}
                  className="w-full py-3 px-4 rounded-xl bg-cyan-500 text-slate-950 font-bold flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Accéder à {getDashboardLabel()}</span>
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-rose-400 text-sm font-medium hover:bg-rose-950/30 rounded-xl"
                >
                  Se déconnecter ({currentUser.name})
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalTab('login');
                    setAuthModalOpen(true);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-slate-900 text-slate-200 border border-slate-800 text-sm font-medium text-center"
                >
                  Se connecter
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalTab('register');
                    setAuthModalOpen(true);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-cyan-400 text-slate-950 text-sm font-bold text-center"
                >
                  S'inscrire
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

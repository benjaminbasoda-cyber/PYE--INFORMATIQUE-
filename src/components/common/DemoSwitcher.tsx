import React from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, GraduationCap, Users, UserCheck, RefreshCw, Award, Sparkles } from 'lucide-react';

export const DemoSwitcher: React.FC = () => {
  const {
    currentUser,
    loginAsRole,
    activeView,
    setActiveView,
    resetAllData,
    registrations,
    setRegistrationsModalOpen
  } = useApp();

  return (
    <div className="bg-slate-900/90 backdrop-blur-md border-b border-cyan-500/20 text-xs px-3 py-1.5 sticky top-0 z-50 text-slate-300">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-semibold text-cyan-400">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Mode Démo PYE :</span>
          </span>
          <span className="text-slate-400 text-[11px]">
            Connecté en tant que :{' '}
            <strong className="text-white font-medium">
              {currentUser ? `${currentUser.name} (${currentUser.role === 'student' ? 'Étudiant' : currentUser.role === 'trainer' ? 'Formateur' : 'Admin'})` : 'Visiteur'}
            </strong>
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => loginAsRole('student')}
            className={`px-2.5 py-1 rounded-md font-medium transition-all flex items-center gap-1 ${
              currentUser?.role === 'student'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
            title="Tester l'Espace Étudiant"
          >
            <GraduationCap className="w-3 h-3" />
            <span>Étudiant (Jean-Luc)</span>
          </button>

          <button
            onClick={() => loginAsRole('trainer')}
            className={`px-2.5 py-1 rounded-md font-medium transition-all flex items-center gap-1 ${
              currentUser?.role === 'trainer'
                ? 'bg-purple-500 text-white font-bold shadow-sm'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
            title="Tester l'Espace Formateur"
          >
            <Users className="w-3 h-3" />
            <span>Formateur (Benjamin Basoda)</span>
          </button>

          <button
            onClick={() => loginAsRole('admin')}
            className={`px-2.5 py-1 rounded-md font-medium transition-all flex items-center gap-1 ${
              currentUser?.role === 'admin'
                ? 'bg-rose-500 text-white font-bold shadow-sm'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
            }`}
            title="Tester l'Administration"
          >
            <Shield className="w-3 h-3" />
            <span>Admin (Justin P.)</span>
          </button>

          <button
            onClick={() => loginAsRole('guest')}
            className={`px-2 py-1 rounded-md transition-all flex items-center gap-1 ${
              !currentUser
                ? 'bg-slate-700 text-white font-semibold'
                : 'hover:bg-slate-800 text-slate-400'
            }`}
            title="Passer en mode visiteur public"
          >
            <UserCheck className="w-3 h-3" />
            <span>Visiteur</span>
          </button>

          <div className="h-4 w-px bg-slate-700 mx-1 hidden md:block" />

          <button
            onClick={() => setRegistrationsModalOpen(true)}
            className="px-2 py-1 rounded-md transition-all flex items-center gap-1 text-[11px] bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300"
            title="Ouvrir la fenêtre des inscrits en direct"
          >
            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>📋 Inscrits ({registrations.length})</span>
          </button>

          <button
            onClick={() => setActiveView('verify-certificate')}
            className={`px-2 py-1 rounded-md transition-all flex items-center gap-1 text-[11px] ${
              activeView === 'verify-certificate'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'hover:bg-slate-800 text-amber-400'
            }`}
            title="Vérifier l'authenticité d'un certificat"
          >
            <Award className="w-3 h-3 text-amber-400" />
            <span className="hidden lg:inline">Vérifier Certificat</span>
          </button>

          <button
            onClick={() => {
              if (confirm('Voulez-vous réinitialiser toutes les données de démonstration ?')) {
                resetAllData();
              }
            }}
            className="p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition"
            title="Réinitialiser les données"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  GraduationCap,
  Users,
  Award,
  Laptop
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const {
    settings,
    setActiveView,
    setAuthModalOpen,
    setAuthModalTab,
    registrations,
    setRegistrationsModalOpen
  } = useApp();

  return (
    <div className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Glows and Circuit Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-cyan-600/20 via-blue-600/15 to-purple-600/20 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading and CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Top pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-300 text-xs font-semibold shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Centre de Formation Agréé à Goma – Nord-Kivu</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Développez vos <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">compétences numériques</span> avec PYE
            </h1>

            {/* Slogan & Description */}
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              « <strong className="text-cyan-300">{settings.slogan}</strong> ». PYE – COMPUTER SCIENCE forme la nouvelle génération en <strong className="text-white">Design Graphique</strong>, <strong className="text-white">Collecte de Données</strong> (KoboToolbox & ODK), Réseaux Informatiques, Bureautique et Intelligence Artificielle à Goma.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <button
                onClick={() => setActiveView('courses')}
                className="px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-xl shadow-cyan-500/25 transition-all flex items-center gap-2 group cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Découvrir nos formations</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  setAuthModalTab('register');
                  setAuthModalOpen(true);
                }}
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>S'inscrire maintenant</span>
              </button>

              {/* Bouton direct vers la Fenêtre des Inscrits */}
              <button
                onClick={() => setRegistrationsModalOpen(true)}
                className="px-5 py-3.5 rounded-xl text-sm font-bold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-500/50 hover:border-emerald-400 transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-950/50"
              >
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>📋 Liste des Inscrits Live ({registrations.length})</span>
              </button>
            </div>

            {/* Value bullets */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-300 border-t border-slate-800/80">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Cours Pratiques 100%</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Certificats Vérifiables</span>
              </div>
              <div className="flex items-center gap-2">
                <Laptop className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Présentiel & En ligne</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Graphic / Hero Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 opacity-30 blur-xl animate-tilt" />

              {/* Main Card */}
              <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl backdrop-blur-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
                      PYE
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Campus Numérique de Goma</h4>
                      <p className="text-[11px] text-slate-400">{settings.address}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                    Ouvert
                  </span>
                </div>

                {/* Live Training Spotlight */}
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">Session en cours :</span>
                    <span className="text-cyan-400 font-mono text-[11px]">Novembre 2026</span>
                  </div>
                  <h5 className="text-sm font-semibold text-white">
                    Design Graphique & Collecte de Données Mobile
                  </h5>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full w-4/5 animate-pulse" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-0.5">
                    <span>94 Inscrits ce mois</span>
                    <span className="text-emerald-400 font-semibold">Places limitées</span>
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="flex items-center gap-2 text-cyan-400 mb-1">
                      <GraduationCap className="w-4 h-4" />
                      <span className="text-xs font-semibold">Apprenants</span>
                    </div>
                    <div className="text-xl font-black text-white">
                      {settings.stats.studentsTrained}+
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">Formés avec succès à Goma</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="flex items-center gap-2 text-purple-400 mb-1">
                      <Award className="w-4 h-4" />
                      <span className="text-xs font-semibold">Taux Réussite</span>
                    </div>
                    <div className="text-xl font-black text-white">
                      {settings.stats.successRate}%
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5">Validation des projets</p>
                  </div>
                </div>

                {/* Mini testimonial pill */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-950/40 to-blue-950/40 border border-cyan-800/40 text-xs text-slate-300 italic flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-cyan-600/30 text-cyan-300 font-bold flex items-center justify-center shrink-0 text-[11px]">
                    JL
                  </div>
                  <p className="line-clamp-2 text-[11px]">
                    « Grâce à PYE, j'ai maîtrisé le Design Graphique et la Collecte de Données KoboToolbox pour mon travail à Goma ! »
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

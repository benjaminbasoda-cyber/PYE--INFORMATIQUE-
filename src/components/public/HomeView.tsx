import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HeroSection } from './HeroSection';
import { FAQSection } from './FAQSection';
import { CourseDetailModal } from './CourseDetailModal';
import { Course } from '../../types';
import {
  Sparkles,
  BookOpen,
  Users,
  ShieldCheck,
  Award,
  Clock,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Laptop,
  Wifi,
  FileDown,
  Quote,
  Star,
  MapPin,
  MessageCircle
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const {
    courses,
    settings,
    currentUser,
    enrollments,
    setActiveView,
    setAuthModalOpen,
    setAuthModalTab,
    setPaymentModalOpen,
    setPendingPaymentCourse
  } = useApp();

  const [activeModalCourse, setActiveModalCourse] = useState<Course | null>(null);

  const popularCourses = courses.filter(c => c.isPopular || c.category.includes('Web') || c.category.includes('IA')).slice(0, 4);

  const handleEnrollClick = (course: Course) => {
    if (!currentUser) {
      setAuthModalTab('register');
      setAuthModalOpen(true);
      return;
    }
    const isEnrolled = enrollments.some(
      e => e.studentId === currentUser.id && e.courseId === course.id
    );
    if (isEnrolled) {
      setActiveView('student-dashboard');
    } else {
      setPendingPaymentCourse(course);
      setPaymentModalOpen(true);
    }
  };

  return (
    <div className="space-y-16 lg:space-y-24">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Configurable Statistics Counter Ribbon */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 border border-slate-800 p-6 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-cyan-400">
                {settings.stats.studentsTrained}+
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white">Apprenants Formés</p>
              <p className="text-[11px] text-slate-400">À Goma et dans la région</p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-purple-400">
                {settings.stats.successRate}%
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white">Taux de Réussite</p>
              <p className="text-[11px] text-slate-400">Aux projets et évaluations</p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-amber-400">
                {settings.stats.certifiedGraduates}+
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white">Diplômés Certifiés</p>
              <p className="text-[11px] text-slate-400">Certificats sécurisés délivrés</p>
            </div>

            <div className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400">
                {settings.stats.partnerCompanies}+
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white">Entreprises Partenaires</p>
              <p className="text-[11px] text-slate-400">ONG, PME & FAI à Goma</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Courses Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Programmes Phares</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Formations les Plus <span className="text-cyan-400">Demandées</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Sélectionnées pour répondre aux besoins urgents de digitalisation des entreprises en RDC.
            </p>
          </div>

          <button
            onClick={() => setActiveView('courses')}
            className="px-4 py-2 rounded-xl border border-slate-800 hover:border-cyan-400 text-xs font-bold text-slate-200 hover:text-white transition flex items-center gap-2 shrink-0"
          >
            <span>Voir les 15 formations</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularCourses.map(course => (
            <div
              key={course.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-lg group hover:-translate-y-1"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-slate-950">
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500 text-slate-950">
                    {course.level}
                  </span>
                  <span className="absolute bottom-2.5 left-2.5 text-[11px] font-medium text-cyan-300 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
                    {course.format}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition line-clamp-2 leading-snug">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {course.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-3">
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-lg font-black text-white">
                    {course.priceUSD} $
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {course.durationWeeks} sem. ({course.hoursTotal}h)
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setActiveModalCourse(course)}
                    className="py-2 rounded-xl border border-slate-800 hover:border-cyan-400 text-xs text-slate-300 font-medium transition text-center"
                  >
                    Détails
                  </button>
                  <button
                    onClick={() => handleEnrollClick(course)}
                    className="py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-bold transition text-center"
                  >
                    S'inscrire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Advantages of Online & Campus Learning at PYE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Pourquoi choisir <span className="text-cyan-400">PYE – COMPUTER SCIENCE</span> ?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Une infrastructure pensée pour surmonter les défis locaux (électricité, connectivité) et maximiser l'apprentissage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <FileDown className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Supports Téléchargeables Hors-Ligne</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Téléchargez les cours PDF, résumés et banques d'exercices pour continuer d'étudier chez vous, même sans connexion Internet permanente.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Wifi className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Campus Équipé en Énergie Solaire</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Situé à {settings.address}, notre centre dispose d'onduleurs et de panneaux solaires garantissant zéro interruption de cours.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Certificats Numériques Vérifiables</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Chaque diplôme est doté d'un numéro d'enregistrement et d'un QR code pour permettre aux recruteurs de valider immédiatement son authenticité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Student Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-semibold">
            <Quote className="w-3.5 h-3.5 text-cyan-400" />
            <span>Témoignages & Réussites</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ce que disent nos <span className="text-cyan-400">anciens étudiants</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Découvrez comment nos formations ont transformé leur trajectoire professionnelle à Goma et au-delà.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed">
                « La formation en Programmation Web chez PYE a été le tremplin de ma carrière. En seulement 2 mois, j'ai acquis les réflexes pour coder des sites réactifs et j'ai décroché un stage dans une agence de Goma. »
              </p>
            </div>
            <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 font-bold flex items-center justify-center text-xs">
                AK
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Amani Kambale</h4>
                <p className="text-[10px] text-cyan-400">Développeur Frontend Junior à Goma</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed">
                « J'ai suivi le module Bureautique Avancée (Excel et tableaux croisés). Cela m'a permis d'automatiser entièrement la gestion de stock et les états financiers de mon commerce à Katindo. »
              </p>
            </div>
            <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-rose-600 text-white font-bold flex items-center justify-center text-xs">
                NM
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Nathalie Masika</h4>
                <p className="text-[10px] text-purple-400">Gestionnaire Commerciale</p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-300 italic leading-relaxed">
                « Le cours sur l'Intelligence Artificielle et le codage assisté est d'une modernité incroyable ! Les formateurs Patrick et Sarah sont toujours disponibles pour répondre à nos blocages. »
              </p>
            </div>
            <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-600 text-slate-950 font-bold flex items-center justify-center text-xs">
                EB
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Espoir Bisimwa</h4>
                <p className="text-[10px] text-emerald-400">Étudiant en Génie Informatique</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <FAQSection />

      {/* Course Detail Modal */}
      <CourseDetailModal
        course={activeModalCourse}
        onClose={() => setActiveModalCourse(null)}
      />
    </div>
  );
};

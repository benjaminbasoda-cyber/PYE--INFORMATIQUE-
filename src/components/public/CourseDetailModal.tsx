import React from 'react';
import { useApp } from '../../context/AppContext';
import { Course } from '../../types';
import {
  X,
  Clock,
  Calendar,
  Layers,
  Award,
  BookOpen,
  CheckCircle,
  Video,
  FileText,
  User,
  ArrowRight,
  ShieldCheck,
  Tag
} from 'lucide-react';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({ course, onClose }) => {
  const {
    currentUser,
    enrollments,
    setPaymentModalOpen,
    setPendingPaymentCourse,
    setAuthModalOpen,
    setAuthModalTab,
    setActiveView
  } = useApp();

  if (!course) return null;

  const isEnrolled = currentUser
    ? enrollments.some(e => e.studentId === currentUser.id && e.courseId === course.id)
    : false;

  const handleEnrollClick = () => {
    onClose();
    if (!currentUser) {
      setAuthModalTab('register');
      setAuthModalOpen(true);
    } else if (isEnrolled) {
      setActiveView('student-dashboard');
    } else {
      setPendingPaymentCourse(course);
      setPaymentModalOpen(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Cover Image & Header Overlay */}
        <div className="relative h-56 sm:h-64 w-full shrink-0">
          <img
            src={course.coverImage}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Pill */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/90 text-slate-950 backdrop-blur-md">
              {course.category}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-900/80 text-cyan-300 border border-cyan-800">
              {course.format}
            </span>
          </div>

          {/* Title on image */}
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1 block">
              Niveau : {course.level} • {course.durationWeeks} semaines ({course.hoursTotal}h)
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              {course.title}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {/* Quick info row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Durée totale</span>
              <strong className="text-white font-semibold flex items-center gap-1 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                {course.durationWeeks} semaines ({course.hoursTotal}h)
              </strong>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Prochaine rentrée</span>
              <strong className="text-white font-semibold flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                {course.startDate}
              </strong>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Format pédagogique</span>
              <strong className="text-cyan-400 font-semibold flex items-center gap-1 mt-0.5">
                <Layers className="w-3.5 h-3.5" />
                {course.format}
              </strong>
            </div>

            <div>
              <span className="text-slate-400 block text-[11px]">Frais de formation</span>
              <strong className="text-emerald-400 font-bold flex items-center gap-1 mt-0.5 text-sm">
                {course.priceUSD} $ <span className="text-[10px] text-slate-400 font-mono">({course.priceCDF.toLocaleString()} CDF)</span>
              </strong>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400 mb-2">
              Présentation de la Formation
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {course.fullDescription}
            </p>
          </div>

          {/* Objectifs pédagogiques */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400 mb-2">
              Objectifs Pédagogiques
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {course.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compétences acquises */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400 mb-2">
              Compétences à Acquérir
            </h3>
            <div className="flex flex-wrap gap-2">
              {course.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 flex items-center gap-1.5"
                >
                  <Tag className="w-3 h-3 text-cyan-400" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Programme complet des cours */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400 mb-2 flex items-center justify-between">
              <span>Programme & Syllabus des Cours</span>
              <span className="text-xs text-slate-400 font-normal">
                {course.modules.length > 0 ? `${course.modules.length} Modules détaillés` : 'Programme disponible au centre'}
              </span>
            </h3>

            {course.modules.length > 0 ? (
              <div className="space-y-3">
                {course.modules.map((mod, index) => (
                  <div key={mod.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                    <h4 className="font-semibold text-white text-xs sm:text-sm mb-1 text-cyan-300">
                      {mod.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 mb-2">{mod.description}</p>
                    <div className="space-y-1.5 pl-2 border-l border-slate-800">
                      {mod.lessons.map(lesson => (
                        <div key={lesson.id} className="flex items-center justify-between text-xs text-slate-300 py-1">
                          <span className="flex items-center gap-2">
                            {lesson.type === 'video' ? (
                              <Video className="w-3.5 h-3.5 text-cyan-400" />
                            ) : lesson.type === 'quiz' ? (
                              <Award className="w-3.5 h-3.5 text-purple-400" />
                            ) : (
                              <FileText className="w-3.5 h-3.5 text-amber-400" />
                            )}
                            <span className="line-clamp-1">{lesson.title}</span>
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono shrink-0 pl-2">
                            {lesson.durationMinutes} min
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
                Le syllabus complet de cette formation est remis aux étudiants lors de la séance d'orientation au campus PYE de Goma.
              </div>
            )}
          </div>

          {/* Formateur */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-4">
            <img
              src={course.trainerAvatar}
              alt={course.trainerName}
              className="w-14 h-14 rounded-xl object-cover ring-2 ring-cyan-500/40 shrink-0"
            />
            <div>
              <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-semibold">
                Formateur Responsable
              </span>
              <h4 className="text-sm font-bold text-white">{course.trainerName}</h4>
              <p className="text-xs text-slate-400">{course.trainerRole}</p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="text-lg font-black text-cyan-400">
              {course.priceUSD} USD <span className="text-xs text-slate-400 font-mono">({course.priceCDF.toLocaleString()} CDF)</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Paiement via M-Pesa, Airtel, Orange ou Guichet PYE à Goma
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-xs text-slate-300 font-medium"
            >
              Fermer
            </button>
            <button
              onClick={handleEnrollClick}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2"
            >
              <span>{isEnrolled ? 'Accéder à mes cours' : 'S\'inscrire à cette formation'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course, Lesson, Module } from '../../types';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  CheckCircle,
  Circle,
  Video,
  FileText,
  Award,
  ChevronRight,
  ChevronLeft,
  Download,
  Upload,
  Send,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Clock
} from 'lucide-react';

interface LMSPlayerProps {
  course: Course;
  onBack: () => void;
}

export const LMSPlayer: React.FC<LMSPlayerProps> = ({ course, onBack }) => {
  const {
    currentUser,
    enrollments,
    updateLessonProgress,
    submitQuizScore,
    submitExerciseWork,
    submissions,
    issueCertificateForStudent,
    setSelectedCertificate,
    setCertificateModalOpen
  } = useApp();

  // Find user's enrollment
  const enrollment = enrollments.find(
    e => e.studentId === currentUser?.id && e.courseId === course.id
  );

  const completedLessonIds = enrollment?.completedLessonIds || [];

  // Flatten lessons for easy indexing
  const allLessons: { lesson: Lesson; moduleTitle: string; moduleId: string }[] = [];
  course.modules.forEach(m => {
    m.lessons.forEach(l => {
      allLessons.push({ lesson: l, moduleTitle: m.title, moduleId: m.id });
    });
  });

  // Current lesson state
  const [currentLessonIndex, setCurrentLessonIndex] = useState(() => {
    if (enrollment?.lastAccessedLessonId) {
      const idx = allLessons.findIndex(item => item.lesson.id === enrollment.lastAccessedLessonId);
      if (idx !== -1) return idx;
    }
    return 0;
  });

  const currentItem = allLessons[currentLessonIndex] || allLessons[0];
  const currentLesson = currentItem?.lesson;

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  // Exercise submission state
  const [exerciseText, setExerciseText] = useState('');
  const [exerciseSubmittedNotice, setExerciseSubmittedNotice] = useState(false);

  // Sidebar toggle for mobile
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  if (!currentLesson) {
    return (
      <div className="p-12 text-center text-slate-400">
        <p>Aucune leçon n'est encore configurée pour cette formation.</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 bg-slate-800 rounded-lg text-white text-xs"
        >
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  const isCurrentLessonCompleted = completedLessonIds.includes(currentLesson.id);

  const handleToggleComplete = () => {
    updateLessonProgress(course.id, currentLesson.id, !isCurrentLessonCompleted);
  };

  const handleNextLesson = () => {
    if (currentLessonIndex < allLessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
      setQuizSubmitted(false);
      setQuizAnswers({});
      setExerciseSubmittedNotice(false);
    }
  };

  const handlePrevLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
      setQuizSubmitted(false);
      setQuizAnswers({});
      setExerciseSubmittedNotice(false);
    }
  };

  const handleQuizAnswer = (questionId: string, optionIndex: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLesson.quiz) return;

    let correctCount = 0;
    currentLesson.quiz.questions.forEach(q => {
      if (quizAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / currentLesson.quiz.questions.length) * 100);
    setQuizScore(percent);
    setQuizSubmitted(true);
    submitQuizScore(course.id, currentLesson.quiz.id, percent);

    if (percent >= currentLesson.quiz.passingScore) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleExerciseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exerciseText.trim() || !currentLesson.exercise) return;
    submitExerciseWork(course.id, currentLesson.id, currentLesson.exercise.id, exerciseText);
    setExerciseSubmittedNotice(true);
    setExerciseText('');
  };

  // Find if current lesson has a submission
  const existingSubmission = submissions.find(
    s => s.courseId === course.id && s.lessonId === currentLesson.id && s.studentId === currentUser?.id
  );

  // Overall course progress
  const totalLessons = allLessons.length || 1;
  const progressPercent = Math.min(100, Math.round((completedLessonIds.length / totalLessons) * 100));

  const handleClaimCertificate = () => {
    if (!currentUser) return;
    const cert = issueCertificateForStudent(
      currentUser.id,
      course.id,
      progressPercent === 100 ? 'Mention Très Honorable (100% Complété)' : 'Formation Validée'
    );
    setSelectedCertificate(cert);
    setCertificateModalOpen(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.5 }
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top LMS Classroom Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
            title="Retour au tableau de bord"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-xs sm:text-sm font-bold text-white line-clamp-1">{course.title}</h2>
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <span>{currentItem.moduleTitle}</span>
              <span>•</span>
              <span className="text-cyan-400 font-semibold">{progressPercent}% terminé</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {progressPercent >= 100 && (
            <button
              onClick={handleClaimCertificate}
              className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-amber-400/20 transition animate-bounce"
            >
              <Award className="w-4 h-4" />
              <span className="hidden sm:inline">Mon Certificat</span>
            </button>
          )}

          <button
            onClick={handleToggleComplete}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
              isCurrentLessonCompleted
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                : 'bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400'
            }`}
          >
            {isCurrentLessonCompleted ? (
              <>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Terminé</span>
              </>
            ) : (
              <>
                <Circle className="w-3.5 h-3.5" />
                <span>Marquer comme terminé</span>
              </>
            )}
          </button>

          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="md:hidden px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-medium"
          >
            Syllabus
          </button>
        </div>
      </div>

      {/* Main LMS Split Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Lesson Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 max-w-4xl mx-auto space-y-6">
          {/* Lesson Header */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold">
              <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 uppercase text-[10px]">
                {currentLesson.type}
              </span>
              <span>Leçon {currentLessonIndex + 1} sur {allLessons.length}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-400">
                <Clock className="w-3 h-3 text-cyan-400" />
                {currentLesson.durationMinutes} min
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {currentLesson.title}
            </h1>
          </div>

          {/* Media Display: Video / PDF / Exercise / Quiz */}
          {currentLesson.type === 'video' && (
            <div className="rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl aspect-video relative flex items-center justify-center">
              {currentLesson.videoUrl ? (
                <iframe
                  src={currentLesson.videoUrl}
                  title={currentLesson.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-6 space-y-2">
                  <Play className="w-12 h-12 text-cyan-400 mx-auto opacity-70" />
                  <p className="text-sm font-semibold text-white">Vidéo de cours PYE – Laboratoire Goma</p>
                  <p className="text-xs text-slate-400">Chargement du flux d'enregistrement sécurisé...</p>
                </div>
              )}
            </div>
          )}

          {/* PDF Download Guide Card */}
          {currentLesson.pdfFileName && (
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-rose-950/60 border border-rose-800 text-rose-400 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">{currentLesson.pdfFileName}</h4>
                  <p className="text-[10px] text-slate-400">Support de cours imprimable et téléchargeable pour étude hors-ligne</p>
                </div>
              </div>
              <button
                onClick={() => {
                  alert('Téléchargement du support de cours démarré : ' + currentLesson.pdfFileName);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-700 text-cyan-300 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Télécharger</span>
              </button>
            </div>
          )}

          {/* Lesson Text Explanation / Course Notes */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-2">
              Résumé et Notes de Cours
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentLesson.contentSummary}
            </p>
            {currentLesson.textContent && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {currentLesson.textContent}
              </div>
            )}
          </div>

          {/* INTERACTIVE QUIZ SECTION */}
          {currentLesson.quiz && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-purple-500/30 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  <h3 className="text-base font-bold text-white">{currentLesson.quiz.title}</h3>
                </div>
                <span className="text-xs px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800 font-semibold">
                  Score de validation : {currentLesson.quiz.passingScore}%
                </span>
              </div>

              <p className="text-xs text-slate-300">{currentLesson.quiz.description}</p>

              <form onSubmit={handleQuizSubmit} className="space-y-6">
                {currentLesson.quiz.questions.map((q, qIndex) => {
                  const userAnswer = quizAnswers[q.id];
                  const isCorrect = userAnswer === q.correctAnswer;

                  return (
                    <div
                      key={q.id}
                      className={`p-4 rounded-xl border transition-all ${
                        quizSubmitted
                          ? isCorrect
                            ? 'bg-emerald-950/40 border-emerald-700'
                            : 'bg-rose-950/40 border-rose-700'
                          : 'bg-slate-950 border-slate-800'
                      }`}
                    >
                      <h4 className="text-xs sm:text-sm font-semibold text-white mb-3">
                        {qIndex + 1}. {q.question}
                      </h4>

                      <div className="space-y-2">
                        {q.options.map((option, optIdx) => (
                          <label
                            key={optIdx}
                            className={`flex items-center gap-3 p-2.5 rounded-lg border text-xs cursor-pointer transition ${
                              userAnswer === optIdx
                                ? 'bg-cyan-950/60 border-cyan-500 text-white font-medium'
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={userAnswer === optIdx}
                              onChange={() => handleQuizAnswer(q.id, optIdx)}
                              disabled={quizSubmitted}
                              className="text-cyan-400 focus:ring-0"
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>

                      {/* Explanation after submission */}
                      {quizSubmitted && (
                        <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] leading-relaxed">
                          {isCorrect ? (
                            <span className="text-emerald-400 font-medium">
                              ✓ Correct ! {q.explanation}
                            </span>
                          ) : (
                            <span className="text-rose-400 font-medium">
                              ✗ Incorrect. {q.explanation}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {quizSubmitted ? (
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">Résultat du Quiz :</p>
                      <p className="text-lg font-bold text-white">
                        Votre Score : <span className={quizScore && quizScore >= currentLesson.quiz.passingScore ? 'text-emerald-400' : 'text-rose-400'}>{quizScore}%</span>
                      </p>
                      <p className="text-xs text-slate-400">
                        {quizScore && quizScore >= currentLesson.quiz.passingScore
                          ? '🎉 Félicitations ! Vous avez validé ce palier avec succès.'
                          : 'Le score minimal requis est de ' + currentLesson.quiz.passingScore + '%. Vous pouvez recommencer pour améliorer votre note.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setQuizSubmitted(false);
                        setQuizAnswers({});
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Recommencer</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-purple-400 to-cyan-400 hover:brightness-110 shadow-lg shadow-purple-500/20 text-xs transition"
                  >
                    Valider mes réponses au Quiz
                  </button>
                )}
              </form>
            </div>
          )}

          {/* PRACTICAL EXERCISE SUBMISSION SECTION */}
          {currentLesson.exercise && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-cyan-800/60 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-400" />
                  <span>{currentLesson.exercise.title}</span>
                </h3>
                <span className="text-xs px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-semibold">
                  Barème : {currentLesson.exercise.maxScore} points
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                <strong className="text-cyan-400 block mb-1">Consignes du Formateur :</strong>
                {currentLesson.exercise.instructions}
              </div>

              {/* Existing submission status if any */}
              {existingSubmission ? (
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white">Votre Travail Déposé :</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      existingSubmission.status === 'graded'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {existingSubmission.status === 'graded' ? `Noté : ${existingSubmission.score} / ${existingSubmission.maxScore}` : 'En attente de correction'}
                    </span>
                  </div>

                  <p className="text-xs font-mono text-slate-300 bg-slate-900 p-2.5 rounded border border-slate-800">
                    {existingSubmission.fileOrText}
                  </p>

                  {existingSubmission.trainerFeedback && (
                    <div className="p-3 rounded-lg bg-cyan-950/60 border border-cyan-800 text-xs text-cyan-300">
                      <strong className="block text-[11px] text-cyan-400 mb-0.5">
                        Remarques de {existingSubmission.gradedBy} :
                      </strong>
                      {existingSubmission.trainerFeedback}
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleExerciseSubmit} className="space-y-3">
                  {exerciseSubmittedNotice && (
                    <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
                      Votre devoir a été envoyé au formateur avec succès !
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Déposez votre code, lien GitHub, ou compte-rendu :
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={exerciseText}
                      onChange={e => setExerciseText(e.target.value)}
                      placeholder="Collez ici votre code source, vos réponses ou votre lien GitHub/Google Drive..."
                      className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 text-xs flex items-center gap-1.5 transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Soumettre mon devoir au formateur</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Bottom navigation between lessons */}
          <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={handlePrevLesson}
              disabled={currentLessonIndex === 0}
              className="px-4 py-2 rounded-xl border border-slate-800 hover:bg-slate-800 text-xs font-medium text-slate-300 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Leçon précédente</span>
            </button>

            <span className="text-xs text-slate-500 font-mono">
              {currentLessonIndex + 1} / {allLessons.length}
            </span>

            <button
              onClick={handleNextLesson}
              disabled={currentLessonIndex === allLessons.length - 1}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5"
            >
              <span>Leçon suivante</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Desktop Syllabus Navigation Sidebar */}
        <aside
          className={`w-80 bg-slate-900 border-l border-slate-800 flex flex-col shrink-0 ${
            mobileSidebarOpen ? 'fixed inset-y-0 right-0 z-40 block shadow-2xl' : 'hidden md:flex'
          }`}
        >
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Plan de la formation
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {completedLessonIds.length} / {totalLessons} leçons terminées
              </p>
            </div>
            {mobileSidebarOpen && (
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                Fermer
              </button>
            )}
          </div>

          <div className="p-3 border-b border-slate-800">
            <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {course.modules.map(mod => (
              <div key={mod.id} className="space-y-1">
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                  {mod.title}
                </h4>

                <div className="space-y-1">
                  {mod.lessons.map(lesson => {
                    const idx = allLessons.findIndex(item => item.lesson.id === lesson.id);
                    const isActive = idx === currentLessonIndex;
                    const isCompleted = completedLessonIds.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          setCurrentLessonIndex(idx);
                          setMobileSidebarOpen(false);
                          setQuizSubmitted(false);
                        }}
                        className={`w-full text-left p-2.5 rounded-xl text-xs flex items-center gap-2.5 transition ${
                          isActive
                            ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-700/60 font-semibold shadow'
                            : 'text-slate-300 hover:bg-slate-850 hover:text-white'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                        <span className="truncate flex-1">{lesson.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

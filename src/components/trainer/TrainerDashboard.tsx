import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course, Lesson, Module, ExerciseSubmission } from '../../types';
import {
  BookOpen,
  Users,
  CheckCircle,
  FileCheck,
  Bell,
  MessageSquare,
  Video,
  Plus,
  Send,
  Calendar,
  Award,
  Sparkles,
  Link,
  Layers,
  GraduationCap
} from 'lucide-react';

export const TrainerDashboard: React.FC = () => {
  const {
    currentUser,
    courses,
    users,
    enrollments,
    submissions,
    gradeStudentSubmission,
    addAnnouncement,
    messages,
    sendMessage,
    addLessonToCourse
  } = useApp();

  const [activeTab, setActiveTab] = useState<'courses' | 'grading' | 'students' | 'announcements' | 'live'>('courses');

  // Course editing state
  const [selectedCourseForLesson, setSelectedCourseForLesson] = useState<string>(courses[0]?.id || '');
  const [targetModuleId, setTargetModuleId] = useState<string>('mod-1');
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonType, setNewLessonType] = useState<Lesson['type']>('video');
  const [newLessonDuration, setNewLessonDuration] = useState(45);
  const [newLessonSummary, setNewLessonSummary] = useState('');
  const [lessonAddedSuccess, setLessonAddedSuccess] = useState(false);

  // Homework grading state
  const [selectedSubmission, setSelectedSubmission] = useState<ExerciseSubmission | null>(null);
  const [gradingScore, setGradingScore] = useState<number>(18);
  const [gradingFeedback, setGradingFeedback] = useState('Excellent travail, continuez ainsi !');
  const [gradeSuccess, setGradeSuccess] = useState(false);

  // Announcement state
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annSuccess, setAnnSuccess] = useState(false);

  // Live session state
  const [liveTitle, setLiveTitle] = useState('Session Live : Pratique & Résolution de Problèmes');
  const [liveDate, setLiveDate] = useState('2026-10-25T15:00');
  const [liveLink, setLiveLink] = useState('https://meet.google.com/pye-goma-live');
  const [liveNotice, setLiveNotice] = useState(false);

  // Assigned courses for this trainer (or all if admin)
  const myCourses = courses.filter(
    c => c.trainerId === currentUser?.id || currentUser?.role === 'admin'
  );

  const pendingSubmissions = submissions.filter(s => s.status === 'pending');
  const gradedSubmissions = submissions.filter(s => s.status === 'graded');

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLessonTitle.trim()) return;

    const newLesson: Lesson = {
      id: `les-${Date.now()}`,
      title: newLessonTitle,
      durationMinutes: Number(newLessonDuration),
      type: newLessonType,
      contentSummary: newLessonSummary || 'Leçon ajoutée par le formateur responsable.',
      videoUrl: newLessonType === 'video' ? 'https://www.youtube.com/embed/mU6anWqZJcc' : undefined,
      pdfFileName: newLessonType === 'pdf' ? `Support_${newLessonTitle.replace(/\s+/g, '_')}.pdf` : undefined
    };

    addLessonToCourse(selectedCourseForLesson, targetModuleId, newLesson);
    setNewLessonTitle('');
    setNewLessonSummary('');
    setLessonAddedSuccess(true);
    setTimeout(() => setLessonAddedSuccess(false), 3000);
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSubmission) return;

    gradeStudentSubmission(selectedSubmission.id, Number(gradingScore), gradingFeedback);
    setGradeSuccess(true);
    setTimeout(() => {
      setGradeSuccess(false);
      setSelectedSubmission(null);
    }, 1500);
  };

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;

    addAnnouncement({
      title: annTitle,
      content: annContent,
      trainerId: currentUser?.id || 'trainer',
      trainerName: currentUser?.name || 'Formateur PYE'
    });

    setAnnTitle('');
    setAnnContent('');
    setAnnSuccess(true);
    setTimeout(() => setAnnSuccess(false), 3000);
  };

  const handleScheduleLive = (e: React.FormEvent) => {
    e.preventDefault();
    addAnnouncement({
      title: `🔴 Session en Direct Planifiée : ${liveTitle}`,
      content: `Rendez-vous le ${liveDate.replace('T', ' à ')} via le lien : ${liveLink}. Préparez vos questions !`,
      trainerId: currentUser?.id || 'trainer',
      trainerName: currentUser?.name || 'Formateur PYE',
      isImportant: true
    });
    setLiveNotice(true);
    setTimeout(() => setLiveNotice(false), 3500);
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-purple-950/40 border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4 text-center sm:text-left">
          {currentUser?.avatar ? (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-purple-500/50 shadow-lg"
            />
          ) : (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-purple-700 via-indigo-700 to-cyan-600 flex items-center justify-center text-white text-xl font-bold ring-2 ring-purple-500/50 shadow-lg">
              {currentUser?.name
                ?.split(' ')
                .map(w => w[0])
                .slice(0, 2)
                .join('') || 'DA'}
            </div>
          )}
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-950 text-purple-400 border border-purple-800 uppercase tracking-wider">
                Espace Formateur Expert
              </span>
              <span className="text-xs text-slate-400 font-mono">Goma • {currentUser?.specialty || 'Ingénieur'}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Tableau de Bord Enseignant : {currentUser?.name}
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Gestion des cours, validation des devoirs et suivi des étudiants.
            </p>
          </div>
        </div>

        {/* Quick metrics */}
        <div className="grid grid-cols-3 gap-3 w-full sm:w-auto text-center">
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Mes Cours</span>
            <span className="text-base font-black text-purple-400">{myCourses.length}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Devoirs à Noter</span>
            <span className="text-base font-black text-rose-400">{pendingSubmissions.length}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Inscrits Totaux</span>
            <span className="text-base font-black text-cyan-400">{enrollments.length}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 text-xs font-semibold scrollbar-thin">
        <button
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'courses'
              ? 'bg-purple-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Gestion des Formations & Leçons</span>
        </button>

        <button
          onClick={() => setActiveTab('grading')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'grading'
              ? 'bg-purple-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>Correction des Devoirs ({pendingSubmissions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('students')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'students'
              ? 'bg-purple-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Suivi des Étudiants</span>
        </button>

        <button
          onClick={() => setActiveTab('announcements')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'announcements'
              ? 'bg-purple-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Publier une Annonce</span>
        </button>

        <button
          onClick={() => setActiveTab('live')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'live'
              ? 'bg-purple-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Video className="w-4 h-4" />
          <span>Séance Live / Visioconférence</span>
        </button>
      </div>

      {/* TAB 1: COURSES & LESSON BUILDER */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Course List */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-base font-bold text-white">Formations Sous Ma Responsabilité</h2>
            <div className="space-y-4">
              {myCourses.map(c => (
                <div key={c.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 font-semibold">
                      {c.category}
                    </span>
                    <span className="text-xs font-bold text-emerald-400">{c.priceUSD} USD</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{c.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{c.shortDescription}</p>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span>{c.modules.length} Modules configurés</span>
                    <span>{c.durationWeeks} semaines ({c.hoursTotal}h)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Quick Add Lesson to Module */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Ajouter une Leçon / Ressource</span>
            </h3>

            {lessonAddedSuccess && (
              <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
                Leçon ajoutée avec succès au programme du cours !
              </div>
            )}

            <form onSubmit={handleAddLesson} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Choisir la formation</label>
                <select
                  value={selectedCourseForLesson}
                  onChange={e => setSelectedCourseForLesson(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400"
                >
                  {myCourses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Titre de la leçon</label>
                <input
                  type="text"
                  required
                  value={newLessonTitle}
                  onChange={e => setNewLessonTitle(e.target.value)}
                  placeholder="ex: 2.3 Atelier Pratique : Déploiement en Ligne"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Type de contenu</label>
                  <select
                    value={newLessonType}
                    onChange={e => setNewLessonType(e.target.value as any)}
                    className="w-full px-2 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                  >
                    <option value="video">Vidéo explicative</option>
                    <option value="pdf">Document PDF</option>
                    <option value="exercise">Exercice pratique</option>
                    <option value="quiz">Quiz évaluatif</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Durée (minutes)</label>
                  <input
                    type="number"
                    value={newLessonDuration}
                    onChange={e => setNewLessonDuration(Number(e.target.value))}
                    className="w-full px-2 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Description / Résumé pédagogique</label>
                <textarea
                  rows={3}
                  value={newLessonSummary}
                  onChange={e => setNewLessonSummary(e.target.value)}
                  placeholder="Objectif de la leçon et instructions..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold text-white bg-purple-600 hover:bg-purple-500 transition shadow"
              >
                Publier la leçon pour les étudiants
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: GRADING & HOMEWORK REVIEW */}
      {activeTab === 'grading' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Devoirs Soumis par les Étudiants</h2>
            <span className="text-xs text-slate-400 font-mono">
              {pendingSubmissions.length} en attente • {gradedSubmissions.length} corrigés
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* List */}
            <div className="lg:col-span-6 space-y-3">
              {submissions.map(sub => (
                <div
                  key={sub.id}
                  onClick={() => setSelectedSubmission(sub)}
                  className={`p-4 rounded-xl border text-xs cursor-pointer transition ${
                    selectedSubmission?.id === sub.id
                      ? 'bg-purple-950/40 border-purple-500 shadow-md'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-white">{sub.studentName}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      sub.status === 'graded'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-rose-950 text-rose-400 border border-rose-800'
                    }`}>
                      {sub.status === 'graded' ? `Noté : ${sub.score} / ${sub.maxScore}` : 'À corriger'}
                    </span>
                  </div>

                  <p className="text-slate-300 font-mono text-[11px] line-clamp-2 bg-slate-950 p-2 rounded">
                    {sub.fileOrText}
                  </p>

                  <div className="mt-2 text-[10px] text-slate-400 flex items-center justify-between">
                    <span>Exercice : {sub.exerciseId}</span>
                    <span>Déposé le {sub.submittedAt.split('T')[0]}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Grading Form Pane */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-900 border border-slate-800">
              {selectedSubmission ? (
                <form onSubmit={handleGradeSubmit} className="space-y-4 text-xs">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-purple-400" />
                    <span>Correction : {selectedSubmission.studentName}</span>
                  </h3>

                  {gradeSuccess && (
                    <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
                      Note enregistrée et transmise à l'étudiant !
                    </div>
                  )}

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <span className="text-slate-400 text-[10px] uppercase font-bold">Travail de l'étudiant :</span>
                    <p className="text-xs text-slate-200 font-mono whitespace-pre-wrap">
                      {selectedSubmission.fileOrText}
                    </p>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      Attribuer une note (sur {selectedSubmission.maxScore}) :
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={selectedSubmission.maxScore}
                      value={gradingScore}
                      onChange={e => setGradingScore(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold text-sm focus:outline-none focus:border-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">
                      Commentaires pédagogiques & Remarques :
                    </label>
                    <textarea
                      rows={3}
                      value={gradingFeedback}
                      onChange={e => setGradingFeedback(e.target.value)}
                      placeholder="Donnez un retour constructif à l'étudiant..."
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl font-bold text-white bg-purple-600 hover:bg-purple-500 transition shadow"
                  >
                    Valider la note et notifier l'étudiant
                  </button>
                </form>
              ) : (
                <div className="p-8 text-center text-xs text-slate-400">
                  Sélectionnez un devoir dans la colonne de gauche pour l'évaluer et lui attribuer une note.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STUDENTS PROGRESS TRACKING */}
      {activeTab === 'students' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white">Progression des Étudiants Inscrits</h2>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-4">Apprenant</th>
                  <th className="p-4">Formation</th>
                  <th className="p-4">Date Inscription</th>
                  <th className="p-4">Progression</th>
                  <th className="p-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {enrollments.length > 0 ? (
                  enrollments.map(enr => {
                    const student = users.find(u => u.id === enr.studentId);
                    const course = courses.find(c => c.id === enr.courseId);

                    return (
                      <tr key={enr.id} className="hover:bg-slate-850">
                        <td className="p-4 font-semibold text-white">
                          {student ? student.name : enr.studentId}
                          <span className="block text-[10px] text-slate-400 font-normal">{student?.email}</span>
                        </td>
                        <td className="p-4 text-cyan-300">{course?.title}</td>
                        <td className="p-4 text-slate-400 font-mono">{enr.enrolledAt}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                              <div
                                className="bg-purple-500 h-2 rounded-full"
                                style={{ width: `${enr.progressPercent}%` }}
                              />
                            </div>
                            <span className="font-bold text-white">{enr.progressPercent}%</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            enr.status === 'completed'
                              ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                              : 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                          }`}>
                            {enr.status === 'completed' ? 'Certifié' : 'En cours'}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      Aucun apprenant actuellement inscrit (0 étudiant). Les inscriptions apparaîtront automatiquement dès validation.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: PUBLISH ANNOUNCEMENT */}
      {activeTab === 'announcements' && (
        <div className="max-w-2xl p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white">Diffuser une Annonce aux Étudiants</h2>
          <p className="text-xs text-slate-400">
            Cette communication sera affichée sur le tableau de bord de tous les apprenants inscrits à vos cours.
          </p>

          {annSuccess && (
            <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
              Annonce publiée avec succès !
            </div>
          )}

          <form onSubmit={handleCreateAnnouncement} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Titre de l'annonce</label>
              <input
                type="text"
                required
                value={annTitle}
                onChange={e => setAnnTitle(e.target.value)}
                placeholder="ex: Rappel : Remise du TP Final de Web ce vendredi"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Message détaillé</label>
              <textarea
                rows={4}
                required
                value={annContent}
                onChange={e => setAnnContent(e.target.value)}
                placeholder="Détails, horaires, consignes particulières..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400 resize-none"
              />
            </div>

            <button
              type="submit"
              className="py-2.5 px-5 rounded-xl font-bold text-white bg-purple-600 hover:bg-purple-500 transition shadow"
            >
              Diffuser l'annonce
            </button>
          </form>
        </div>
      )}

      {/* TAB 5: LIVE SESSION / VISIOCONFÉRENCE */}
      {activeTab === 'live' && (
        <div className="max-w-2xl p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
            <Video className="w-5 h-5" />
            <span>Planifier une Séance en Visioconférence (Google Meet / Zoom)</span>
          </div>

          <p className="text-xs text-slate-400">
            Créez une session de questions-réponses en direct pour répondre aux blocages des étudiants à distance.
          </p>

          {liveNotice && (
            <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
              Séance en direct programmée et notification envoyée aux étudiants !
            </div>
          )}

          <form onSubmit={handleScheduleLive} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Intitulé de la session</label>
              <input
                type="text"
                required
                value={liveTitle}
                onChange={e => setLiveTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Date et Heure</label>
              <input
                type="datetime-local"
                required
                value={liveDate}
                onChange={e => setLiveDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Lien de visioconférence (Google Meet / Zoom)</label>
              <input
                type="url"
                required
                value={liveLink}
                onChange={e => setLiveLink(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-400 font-mono"
              />
            </div>

            <button
              type="submit"
              className="py-2.5 px-5 rounded-xl font-bold text-white bg-purple-600 hover:bg-purple-500 transition shadow"
            >
              Programmer la visioconférence
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

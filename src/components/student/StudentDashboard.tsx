import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course } from '../../types';
import { LMSPlayer } from './LMSPlayer';
import {
  BookOpen,
  Award,
  Calendar,
  Clock,
  CheckCircle2,
  Play,
  FileText,
  MessageSquare,
  User,
  Bell,
  ArrowRight,
  TrendingUp,
  Download,
  ShieldCheck,
  Send,
  GraduationCap,
  LogIn,
  UserPlus
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const {
    currentUser,
    courses,
    enrollments,
    certificates,
    announcements,
    submissions,
    messages,
    sendMessage,
    setSelectedCertificate,
    setCertificateModalOpen,
    updateUserProfile,
    setActiveView,
    setAuthModalOpen,
    setAuthModalTab
  } = useApp();

  const [activeTab, setActiveTab] = useState<'courses' | 'timetable' | 'grades' | 'certificates' | 'messages' | 'profile'>('courses');
  const [playingCourse, setPlayingCourse] = useState<Course | null>(null);

  // Profile edit state
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [profileBio, setProfileBio] = useState(currentUser?.bio || '');
  const [profileCity, setProfileCity] = useState(currentUser?.city || '');
  const [profileSavedNotice, setProfileSavedNotice] = useState(false);

  // Message compose state
  const [msgContent, setMsgContent] = useState('');
  const [msgSentNotice, setMsgSentNotice] = useState(false);

  if (!currentUser || currentUser.role !== 'student') {
    return (
      <div className="py-20 px-4 max-w-xl mx-auto text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-cyan-950/80 border border-cyan-800 text-cyan-400 flex items-center justify-center mx-auto shadow-xl">
          <GraduationCap className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
            Espace Étudiant • 0 Étudiant Connecté
          </span>
          <h2 className="text-2xl font-black text-white">
            Portail Apprenant PYE – COMPUTER SCIENCE
          </h2>
          <p className="text-sm text-slate-300">
            L'espace étudiant est actuellement vide (0 étudiant actif). Pour accéder à vos cours, travaux pratiques et attestations officielles, veuillez créer votre compte étudiant ou vous connecter.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              setAuthModalTab('register');
              setAuthModalOpen(true);
            }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 hover:brightness-110 transition flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>S'inscrire comme Étudiant</span>
          </button>
          <button
            onClick={() => {
              setAuthModalTab('login');
              setAuthModalOpen(true);
            }}
            className="px-5 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold text-sm transition flex items-center gap-2"
          >
            <LogIn className="w-4 h-4 text-cyan-400" />
            <span>Se connecter</span>
          </button>
        </div>
      </div>
    );
  }

  // If student is actively inside the LMS classroom viewer
  if (playingCourse) {
    return <LMSPlayer course={playingCourse} onBack={() => setPlayingCourse(null)} />;
  }

  // Enrolled courses details
  const myEnrollments = enrollments.filter(e => e.studentId === currentUser.id);
  const myEnrolledCourses = courses.filter(c =>
    myEnrollments.some(e => e.courseId === c.id)
  );

  const myCertificates = certificates.filter(c => c.studentId === currentUser.id);
  const mySubmissions = submissions.filter(s => s.studentId === currentUser.id);

  // Average progress calculation
  const totalPercent = myEnrollments.reduce((acc, curr) => acc + curr.progressPercent, 0);
  const averageProgress = myEnrollments.length > 0 ? Math.round(totalPercent / myEnrollments.length) : 0;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(currentUser.id, {
      phone: profilePhone,
      bio: profileBio,
      city: profileCity
    });
    setProfileSavedNotice(true);
    setTimeout(() => setProfileSavedNotice(false), 3000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgContent.trim()) return;

    sendMessage({
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: 'student',
      recipientId: 'u-trainer-1',
      recipientName: 'Benjamin Basoda',
      content: msgContent
    });

    setMsgContent('');
    setMsgSentNotice(true);
    setTimeout(() => setMsgSentNotice(false), 3500);
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Student Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4 text-center sm:text-left">
          {/* Student badge without photo */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20 ring-2 ring-cyan-500/40 shrink-0">
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-200" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800 uppercase tracking-wider">
                Espace Apprenant
              </span>
              <span className="text-xs text-slate-400 font-mono">ID : {currentUser.id}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Bienvenue, {currentUser.name} !
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Centre PYE – Goma • {currentUser.city || 'Goma, Nord-Kivu'}
            </p>
          </div>
        </div>

        {/* Quick overall KPI pills */}
        <div className="grid grid-cols-3 gap-3 w-full sm:w-auto text-center">
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Formations</span>
            <span className="text-base font-black text-cyan-400">{myEnrolledCourses.length}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Progression</span>
            <span className="text-base font-black text-emerald-400">{averageProgress}%</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Certificats</span>
            <span className="text-base font-black text-amber-400">{myCertificates.length}</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 text-xs font-semibold scrollbar-thin">
        <button
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'courses'
              ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Mes Formations ({myEnrolledCourses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('timetable')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'timetable'
              ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Emploi du Temps</span>
        </button>

        <button
          onClick={() => setActiveTab('grades')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'grades'
              ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Notes & Évaluations</span>
        </button>

        <button
          onClick={() => setActiveTab('certificates')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'certificates'
              ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Mes Certificats ({myCertificates.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'messages'
              ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Questions & Formateurs</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'profile'
              ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Mon Profil</span>
        </button>
      </div>

      {/* Announcements Alert Bar */}
      {announcements.length > 0 && (
        <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/60 flex items-start gap-3 text-xs">
          <Bell className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <strong className="text-white font-semibold">{announcements[0].title}</strong>
              <span className="text-[10px] text-cyan-300 font-mono">• {announcements[0].publishedAt}</span>
            </div>
            <p className="text-slate-300 leading-relaxed">{announcements[0].content}</p>
          </div>
        </div>
      )}

      {/* TAB 1: COURSES */}
      {activeTab === 'courses' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Formations Inscrites</h2>
            <button
              onClick={() => setActiveView('courses')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
            >
              <span>Parcourir d'autres cours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {myEnrolledCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myEnrolledCourses.map(course => {
                const enr = myEnrollments.find(e => e.courseId === course.id);
                const progress = enr ? enr.progressPercent : 0;
                const isCompleted = progress === 100;

                return (
                  <div
                    key={course.id}
                    className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 p-5 flex flex-col justify-between space-y-4 shadow-lg transition-all"
                  >
                    <div className="space-y-3">
                      <div className="relative h-36 rounded-xl overflow-hidden bg-slate-950">
                        <img
                          src={course.coverImage}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-950/80 text-cyan-300 border border-cyan-800">
                          {course.format}
                        </span>
                        {isCompleted && (
                          <span className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500 text-slate-950 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            Validé
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug">
                        {course.title}
                      </h3>

                      <p className="text-xs text-slate-400 line-clamp-2">
                        {course.shortDescription}
                      </p>
                    </div>

                    {/* Progress bar */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 text-[11px]">Progression du cours</span>
                        <span className="text-cyan-400 font-bold text-[11px]">{progress}%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                        <div
                          className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => setPlayingCourse(course)}
                        className="flex-1 py-2.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 text-xs flex items-center justify-center gap-1.5 shadow"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>{progress > 0 ? 'Continuer le cours' : 'Démarrer le cours'}</span>
                      </button>

                      {isCompleted && (
                        <button
                          onClick={() => {
                            const cert = certificates.find(c => c.courseId === course.id);
                            if (cert) {
                              setSelectedCertificate(cert);
                              setCertificateModalOpen(true);
                            }
                          }}
                          className="p-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-semibold"
                          title="Télécharger le certificat"
                        >
                          <Award className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <BookOpen className="w-12 h-12 text-slate-500 mx-auto" />
              <h3 className="text-base font-bold text-white">Vous n'êtes inscrit à aucun cours pour l'instant</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Explorez notre catalogue de 15 formations pour débuter votre apprentissage pratique dès aujourd'hui.
              </p>
              <button
                onClick={() => setActiveView('courses')}
                className="px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs"
              >
                Découvrir le catalogue
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TIMETABLE (EMPLOI DU TEMPS) */}
      {activeTab === 'timetable' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Emploi du Temps Hebdomadaire – Campus Goma</h2>
            <span className="text-xs text-slate-400 font-mono">Semaine en cours</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-cyan-400 pb-2 border-b border-slate-800">
                <span>Lundi & Mercredi</span>
                <span>16h00 – 18h00</span>
              </div>
              <h4 className="text-sm font-semibold text-white">
                Programmation Web : HTML5, CSS3 & JavaScript
              </h4>
              <p className="text-xs text-slate-400">
                Lieu : Campus PYE/GOMA-AFIA BORA AV.MUKALAYI ENTREE IDJWI BUSINESS • Formateur : Benjamin Basoda
              </p>
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-cyan-950 text-cyan-300 border border-cyan-800">
                Mode Hybride (Présentiel + Meet)
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-purple-400 pb-2 border-b border-slate-800">
                <span>Mardi & Jeudi</span>
                <span>14h00 – 16h00</span>
              </div>
              <h4 className="text-sm font-semibold text-white">
                Intelligence Artificielle & Outils pour Pros
              </h4>
              <p className="text-xs text-slate-400">
                Lieu : Campus PYE/GOMA-AFIA BORA • Formateur : Benjamin Basoda & Daddy Akilimali
              </p>
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-purple-950 text-purple-300 border border-purple-800">
                Atelier Prompting Pratique
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-amber-400 pb-2 border-b border-slate-800">
                <span>Samedi</span>
                <span>09h00 – 13h00</span>
              </div>
              <h4 className="text-sm font-semibold text-white">
                Séance de Projets Pratiques & Hackathon
              </h4>
              <p className="text-xs text-slate-400">
                Lieu : Grand Campus PYE Goma • Travail en équipe et encadrement libre
              </p>
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-amber-950 text-amber-300 border border-amber-800">
                Présentiel Obligatoire
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GRADES & EVALUATIONS */}
      {activeTab === 'grades' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white">Relevé de Notes & Évaluations</h2>

          {mySubmissions.length > 0 ? (
            <div className="space-y-3">
              {mySubmissions.map(sub => (
                <div
                  key={sub.id}
                  className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-cyan-400">Date de dépôt : {sub.submittedAt.split('T')[0]}</span>
                    <h4 className="text-sm font-bold text-white">Devoir : {sub.exerciseId}</h4>
                    <p className="text-slate-400 line-clamp-1">{sub.fileOrText}</p>
                    {sub.trainerFeedback && (
                      <p className="text-cyan-300 italic pt-1">
                        Feedback : « {sub.trainerFeedback} » ({sub.gradedBy})
                      </p>
                    )}
                  </div>

                  <div className="text-right shrink-0">
                    {sub.status === 'graded' ? (
                      <div>
                        <div className="text-xl font-black text-emerald-400">
                          {sub.score} / {sub.maxScore}
                        </div>
                        <span className="text-[10px] text-slate-400">Validé avec mention</span>
                      </div>
                    ) : (
                      <span className="px-2.5 py-1 rounded bg-amber-950 text-amber-300 border border-amber-800 text-[11px] font-medium">
                        En cours de correction
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
              Aucun devoir soumis pour le moment. Réalisez les exercices pratiques dans le lecteur de cours LMS pour obtenir vos notes.
            </div>
          )}
        </div>
      )}

      {/* TAB 4: CERTIFICATES */}
      {activeTab === 'certificates' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white">Mes Certificats Numériques</h2>

          {myCertificates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myCertificates.map(cert => (
                <div
                  key={cert.id}
                  className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-900 border border-amber-500/40 space-y-4 shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      Diplôme Officiel
                    </span>
                    <span className="font-mono text-xs text-slate-400 font-semibold">{cert.certificateNumber}</span>
                  </div>

                  <h3 className="text-base font-bold text-white">{cert.courseTitle}</h3>
                  <p className="text-xs text-slate-300">
                    Délivré à {cert.studentName} le {cert.issueDate} • {cert.durationHours} heures
                  </p>
                  <p className="text-[11px] text-amber-400 font-medium">{cert.honors}</p>

                  <div className="pt-2 flex items-center justify-between border-t border-slate-800">
                    <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Vérifiable en ligne
                    </span>

                    <button
                      onClick={() => {
                        setSelectedCertificate(cert);
                        setCertificateModalOpen(true);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition flex items-center gap-1.5 shadow"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Imprimer / PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
              Vous obtiendrez votre certificat numérique dès que vous aurez complété à 100% l'un de vos cours inscrits.
            </div>
          )}
        </div>
      )}

      {/* TAB 5: MESSAGES WITH TRAINER */}
      {activeTab === 'messages' && (
        <div className="space-y-6 max-w-3xl">
          <h2 className="text-lg font-bold text-white">Échanger avec les Formateurs</h2>

          <div className="space-y-3">
            {messages.map(msg => {
              const isMe = msg.senderId === currentUser.id;
              return (
                <div
                  key={msg.id}
                  className={`p-4 rounded-xl text-xs max-w-lg ${
                    isMe
                      ? 'ml-auto bg-cyan-950/70 border border-cyan-800 text-cyan-100'
                      : 'bg-slate-900 border border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1 font-semibold">
                    <span>{msg.senderName}</span>
                    <span>{msg.sentAt.split('T')[0]}</span>
                  </div>
                  <p className="leading-relaxed">{msg.content}</p>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            {msgSentNotice && (
              <div className="p-2.5 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
                Votre question a été transmise au formateur !
              </div>
            )}
            <textarea
              rows={3}
              required
              value={msgContent}
              onChange={e => setMsgContent(e.target.value)}
              placeholder="Posez une question sur vos leçons ou exercices..."
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 text-xs flex items-center gap-1.5 transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Envoyer ma question</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: PROFILE */}
      {activeTab === 'profile' && (
        <div className="space-y-6 max-w-xl">
          <h2 className="text-lg font-bold text-white">Paramètres de Mon Profil</h2>

          {profileSavedNotice && (
            <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
              Profil mis à jour avec succès !
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Nom complet</label>
              <input
                type="text"
                disabled
                value={currentUser.name}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Adresse e-mail</label>
              <input
                type="text"
                disabled
                value={currentUser.email}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Numéro de téléphone</label>
              <input
                type="tel"
                value={profilePhone}
                onChange={e => setProfilePhone(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Ville / Quartier à Goma</label>
              <input
                type="text"
                value={profileCity}
                onChange={e => setProfileCity(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Biographie / Ambition professionnelle</label>
              <textarea
                rows={3}
                value={profileBio}
                onChange={e => setProfileBio(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-400 resize-none"
              />
            </div>

            <button
              type="submit"
              className="py-2.5 px-5 rounded-xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition"
            >
              Enregistrer les modifications
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course, User, RegistrationRequest, Payment, Certificate, CenterSettings } from '../../types';
import {
  Shield,
  Users,
  BookOpen,
  DollarSign,
  ClipboardList,
  Award,
  Settings,
  Plus,
  Trash2,
  CheckCircle,
  XCircle,
  Eye,
  TrendingUp,
  Download,
  Phone,
  Mail,
  MapPin,
  Save,
  Clock
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    courses,
    addCourse,
    updateCourse,
    deleteCourse,
    users,
    updateUserProfile,
    registrations,
    updateRegistrationStatus,
    payments,
    updatePaymentStatus,
    certificates,
    issueCertificateForStudent,
    setSelectedCertificate,
    setCertificateModalOpen,
    settings,
    updateSettings
  } = useApp();

  const [activeTab, setActiveTab] = useState<'kpis' | 'registrations' | 'courses' | 'users' | 'finance' | 'certificates' | 'settings'>('kpis');

  // New course modal state
  const [newCourseOpen, setNewCourseOpen] = useState(false);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseCategory, setNewCourseCategory] = useState<any>('Design Graphique');
  const [newCourseLevel, setNewCourseLevel] = useState<any>('Débutant');
  const [newCourseFormat, setNewCourseFormat] = useState<any>('Hybride');
  const [newCoursePriceUSD, setNewCoursePriceUSD] = useState(70);
  const [newCourseDuration, setNewCourseDuration] = useState(8);
  const [newCourseHours, setNewCourseHours] = useState(60);
  const [newCourseDesc, setNewCourseDesc] = useState('');

  // CMS Settings form state
  const [cfgName, setCfgName] = useState(settings.name);
  const [cfgSlogan, setCfgSlogan] = useState(settings.slogan);
  const [cfgAddress, setCfgAddress] = useState(settings.address);
  const [cfgCity, setCfgCity] = useState(settings.city);
  const [cfgPhone, setCfgPhone] = useState(settings.phone);
  const [cfgEmail, setCfgEmail] = useState(settings.email);
  const [cfgWhatsapp, setCfgWhatsapp] = useState(settings.whatsapp);
  const [cfgStudentsCount, setCfgStudentsCount] = useState(settings.stats.studentsTrained);
  const [cfgSuccessRate, setCfgSuccessRate] = useState(settings.stats.successRate);
  const [settingsSavedNotice, setSettingsSavedNotice] = useState(false);

  // Manual Certificate Issue State
  const [manualCertStudentId, setManualCertStudentId] = useState(users[0]?.id || '');
  const [manualCertCourseId, setManualCertCourseId] = useState(courses[0]?.id || '');
  const [manualCertHonors, setManualCertHonors] = useState('Mention Très Honorable');
  const [certIssuedNotice, setCertIssuedNotice] = useState(false);

  // Financial metrics
  const totalRevenueUSD = payments
    .filter(p => p.status === 'confirmed')
    .reduce((acc, curr) => acc + curr.amountUSD, 0);

  const pendingRegistrationsCount = registrations.filter(r => r.status === 'pending').length;

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle.trim()) return;

    const newCourse: Course = {
      id: `c-custom-${Date.now()}`,
      title: newCourseTitle,
      slug: newCourseTitle.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      category: newCourseCategory,
      shortDescription: newCourseDesc || 'Formation certifiante professionnelle.',
      fullDescription: newCourseDesc || 'Programme complet organisé par PYE – COMPUTER SCIENCE à Goma.',
      coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      durationWeeks: Number(newCourseDuration),
      hoursTotal: Number(newCourseHours),
      level: newCourseLevel,
      format: newCourseFormat,
      priceUSD: Number(newCoursePriceUSD),
      priceCDF: Number(newCoursePriceUSD) * 2800,
      isPublished: true,
      startDate: '2026-11-15',
      trainerId: 'u-trainer-1',
      trainerName: 'Benjamin Basoda',
      trainerRole: 'Formateur Principal',
      trainerAvatar: '/assets/aistudio/MOI__PORTRAIT_65069499.png',
      objectives: ['Acquérir des bases solides', 'Réaliser des projets pratiques'],
      skills: ['Pratique', 'Méthodologie'],
      prerequisites: ['Ordinateur'],
      modules: []
    };

    addCourse(newCourse);
    setNewCourseTitle('');
    setNewCourseDesc('');
    setNewCourseOpen(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      name: cfgName,
      slogan: cfgSlogan,
      address: cfgAddress,
      city: cfgCity,
      phone: cfgPhone,
      email: cfgEmail,
      whatsapp: cfgWhatsapp,
      stats: {
        ...settings.stats,
        studentsTrained: Number(cfgStudentsCount),
        successRate: Number(cfgSuccessRate)
      }
    });
    setSettingsSavedNotice(true);
    setTimeout(() => setSettingsSavedNotice(false), 3000);
  };

  const handleIssueManualCert = (e: React.FormEvent) => {
    e.preventDefault();
    const cert = issueCertificateForStudent(manualCertStudentId, manualCertCourseId, manualCertHonors);
    setSelectedCertificate(cert);
    setCertificateModalOpen(true);
    setCertIssuedNotice(true);
    setTimeout(() => setCertIssuedNotice(false), 3000);
  };

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Admin Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-rose-950/40 border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
            <Shield className="w-10 h-10" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-950 text-rose-400 border border-rose-800 uppercase tracking-wider">
                Console d'Administration Centrale
              </span>
              <span className="text-xs text-slate-400 font-mono">Goma, Nord-Kivu</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Direction PYE – COMPUTER SCIENCE
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Pilotage global, inscriptions, finances, formateurs et configurations du site.
            </p>
          </div>
        </div>

        {/* Global KPIs summary */}
        <div className="grid grid-cols-3 gap-3 w-full sm:w-auto text-center">
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Revenus Validés</span>
            <span className="text-base font-black text-emerald-400">{totalRevenueUSD} $</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Demandes en attente</span>
            <span className="text-base font-black text-rose-400">{pendingRegistrationsCount}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block font-medium">Formations Actives</span>
            <span className="text-base font-black text-cyan-400">{courses.length}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 text-xs font-semibold scrollbar-thin">
        <button
          onClick={() => setActiveTab('kpis')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'kpis'
              ? 'bg-rose-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Tableau de Bord & Métriques</span>
        </button>

        <button
          onClick={() => setActiveTab('registrations')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'registrations'
              ? 'bg-rose-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>Inscriptions ({registrations.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('courses')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'courses'
              ? 'bg-rose-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Gestion des Formations ({courses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'users'
              ? 'bg-rose-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Utilisateurs & Rôles ({users.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('finance')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'finance'
              ? 'bg-rose-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Finances & Paiements RDC</span>
        </button>

        <button
          onClick={() => setActiveTab('certificates')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'certificates'
              ? 'bg-rose-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Délivrance de Certificats</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'settings'
              ? 'bg-rose-500 text-white shadow-md font-bold'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>CMS & Coordonnées de Goma</span>
        </button>
      </div>

      {/* TAB 1: METRICS & KPIS */}
      {activeTab === 'kpis' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs text-slate-400 font-medium">Total Inscriptions Reçues</span>
              <div className="text-2xl font-black text-white">{registrations.length}</div>
              <p className="text-[11px] text-cyan-400">
                {registrations.filter(r => r.status === 'accepted').length} acceptées
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs text-slate-400 font-medium">Revenu Cumulé</span>
              <div className="text-2xl font-black text-emerald-400">{totalRevenueUSD} USD</div>
              <p className="text-[11px] text-slate-400 font-mono">
                ≈ {(totalRevenueUSD * 2800).toLocaleString()} Francs Congolais
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs text-slate-400 font-medium">Comptes Utilisateurs</span>
              <div className="text-2xl font-black text-purple-400">{users.length}</div>
              <p className="text-[11px] text-slate-400">
                Étudiants, Formateurs & Admin
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-xs text-slate-400 font-medium">Certificats Délivrés</span>
              <div className="text-2xl font-black text-amber-400">{certificates.length}</div>
              <p className="text-[11px] text-slate-400">
                Vérifiables avec QR code
              </p>
            </div>
          </div>

          {/* Quick Registration Alert */}
          {pendingRegistrationsCount > 0 && (
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/80 flex items-center justify-between text-xs">
              <span className="text-rose-200">
                Il y a <strong>{pendingRegistrationsCount} demande(s) d'inscription en attente</strong> de validation par la direction.
              </span>
              <button
                onClick={() => setActiveTab('registrations')}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold hover:bg-rose-500 transition"
              >
                Examiner les candidatures
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: REGISTRATION REQUESTS */}
      {activeTab === 'registrations' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Demandes d'Inscription en Ligne</h2>
            <button
              onClick={() => alert('Export des listes d\'inscrits en format CSV/Excel prêt.')}
              className="px-3 py-1.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-xs text-slate-300 font-medium flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exporter en Excel / CSV</span>
            </button>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-4">Candidat</th>
                  <th className="p-4">Contact (Goma)</th>
                  <th className="p-4">Formation Souhaitée</th>
                  <th className="p-4">Format & Créneau</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {registrations.map(r => (
                  <tr key={r.id} className="hover:bg-slate-850">
                    <td className="p-4 font-semibold text-white">
                      {r.fullName}
                      <span className="block text-[10px] text-slate-400 font-normal">{r.gender || 'Non spécifié'}</span>
                    </td>
                    <td className="p-4">
                      <div>{r.phone}</div>
                      <span className="text-[10px] text-slate-400">{r.email} • {r.city}</span>
                    </td>
                    <td className="p-4 text-cyan-300">{r.courseTitle}</td>
                    <td className="p-4">
                      <span className="block">{r.preferredFormat}</span>
                      <span className="text-[10px] text-slate-400">{r.availability}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        r.status === 'accepted'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : r.status === 'rejected'
                          ? 'bg-rose-950 text-rose-400 border border-rose-800'
                          : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {r.status === 'accepted' ? 'Acceptée' : r.status === 'rejected' ? 'Refusée' : 'En attente'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {r.status === 'pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => updateRegistrationStatus(r.id, 'accepted')}
                            className="p-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-700"
                            title="Accepter la candidature"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => updateRegistrationStatus(r.id, 'rejected')}
                            className="p-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-400 border border-rose-700"
                            title="Refuser"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500">Traité</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: COURSE MANAGEMENT */}
      {activeTab === 'courses' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Gestion du Catalogue des Formations</h2>
            <button
              onClick={() => setNewCourseOpen(true)}
              className="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow"
            >
              <Plus className="w-4 h-4" />
              <span>Créer une Nouvelle Formation</span>
            </button>
          </div>

          {/* New Course Form Modal */}
          {newCourseOpen && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-cyan-800/80 space-y-4">
              <h3 className="text-sm font-bold text-white">Créer une Formation PYE</h3>
              <form onSubmit={handleCreateCourse} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Titre de la formation</label>
                    <input
                      type="text"
                      required
                      value={newCourseTitle}
                      onChange={e => setNewCourseTitle(e.target.value)}
                      placeholder="ex: Développement Mobile avec Flutter & Dart"
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Catégorie</label>
                    <input
                      type="text"
                      value={newCourseCategory}
                      onChange={e => setNewCourseCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Prix (USD)</label>
                    <input
                      type="number"
                      value={newCoursePriceUSD}
                      onChange={e => setNewCoursePriceUSD(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Durée (semaines)</label>
                    <input
                      type="number"
                      value={newCourseDuration}
                      onChange={e => setNewCourseDuration(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Heures totales</label>
                    <input
                      type="number"
                      value={newCourseHours}
                      onChange={e => setNewCourseHours(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Description détaillée</label>
                  <textarea
                    rows={3}
                    value={newCourseDesc}
                    onChange={e => setNewCourseDesc(e.target.value)}
                    placeholder="Objectifs et compétences..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setNewCourseOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-medium"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-cyan-400 text-slate-950 font-bold"
                  >
                    Enregistrer la formation
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Existing Courses List */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-4">Formation</th>
                  <th className="p-4">Catégorie</th>
                  <th className="p-4">Formateur</th>
                  <th className="p-4">Tarif USD & CDF</th>
                  <th className="p-4">Statut Inscription</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {courses.map(c => (
                  <tr key={c.id} className="hover:bg-slate-850">
                    <td className="p-4 font-bold text-white max-w-xs truncate">
                      {c.title}
                      <span className="block text-[10px] text-slate-400 font-normal">{c.durationWeeks} semaines ({c.hoursTotal}h)</span>
                    </td>
                    <td className="p-4 text-cyan-300">{c.category}</td>
                    <td className="p-4">{c.trainerName}</td>
                    <td className="p-4 font-mono font-bold text-emerald-400">
                      {c.priceUSD} $ <span className="text-[10px] text-slate-400 font-normal">({c.priceCDF.toLocaleString()} CDF)</span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => updateCourse(c.id, { isPublished: !c.isPublished })}
                        className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          c.isPublished
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {c.isPublished ? 'Publiée / Ouverte' : 'Suspendue'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => {
                          if (confirm(`Supprimer la formation "${c.title}" ?`)) {
                            deleteCourse(c.id);
                          }
                        }}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-950/40 transition"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: USERS & ROLES */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white">Utilisateurs et Rôles de la Plateforme</h2>
          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-4">Utilisateur</th>
                  <th className="p-4">Rôle</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Ville</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-850">
                    <td className="p-4 font-semibold text-white">
                      <div className="flex items-center gap-2.5">
                        {u.avatar ? (
                          <img
                            src={u.avatar}
                            alt={u.name}
                            className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-700"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                            {u.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div>{u.name}</div>
                          <span className="text-[10px] text-slate-400">{u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.role === 'admin'
                          ? 'bg-rose-950 text-rose-400 border border-rose-800'
                          : u.role === 'trainer'
                          ? 'bg-purple-950 text-purple-400 border border-purple-800'
                          : 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                      }`}>
                        {u.role === 'admin' ? 'Administrateur' : u.role === 'trainer' ? 'Formateur' : 'Étudiant'}
                      </span>
                    </td>
                    <td className="p-4">{u.phone}</td>
                    <td className="p-4 text-slate-400">{u.city}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
                        {u.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => {
                          const newRole = u.role === 'student' ? 'trainer' : u.role === 'trainer' ? 'admin' : 'student';
                          updateUserProfile(u.id, { role: newRole });
                        }}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-medium"
                      >
                        Basculer rôle
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: FINANCIAL & MOBILE MONEY LOGS */}
      {activeTab === 'finance' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Transactions & Paiements Enregistrés (RDC)</h2>
              <p className="text-xs text-slate-400">
                Paiements par M-Pesa, Airtel Money, Orange Money, Cartes et Guichet physique.
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400">Total Validé :</span>
              <div className="text-xl font-black text-emerald-400">{totalRevenueUSD} USD</div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-4">Commande</th>
                  <th className="p-4">Étudiant</th>
                  <th className="p-4">Formation</th>
                  <th className="p-4">Mode & Réf. Transaction</th>
                  <th className="p-4">Montant</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {payments.map(p => (
                  <tr key={p.id} className="hover:bg-slate-850">
                    <td className="p-4 font-mono font-bold text-cyan-400">{p.orderNumber}</td>
                    <td className="p-4 font-semibold text-white">{p.studentName}</td>
                    <td className="p-4 text-slate-300">{p.courseTitle}</td>
                    <td className="p-4">
                      <span className="uppercase text-[10px] font-bold text-slate-200 block">{p.method}</span>
                      <span className="text-[10px] font-mono text-slate-400">{p.transactionRef}</span>
                    </td>
                    <td className="p-4 font-bold text-emerald-400 font-mono">
                      {p.amountUSD} $
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.status === 'confirmed'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                          : p.status === 'pending'
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : 'bg-rose-950 text-rose-400 border border-rose-800'
                      }`}>
                        {p.status === 'confirmed' ? 'Confirmé' : p.status === 'pending' ? 'En attente' : 'Échoué'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {p.status === 'pending' && (
                        <button
                          onClick={() => updatePaymentStatus(p.id, 'confirmed')}
                          className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px]"
                        >
                          Valider paiement
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: CERTIFICATE ISSUANCE */}
      {activeTab === 'certificates' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Console des Certificats Officiels</h2>
            <span className="text-xs text-slate-400">{certificates.length} délivrés</span>
          </div>

          {/* Form to manually generate certificate */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-amber-500/30 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Générer un Certificat Numérique Sécurisé</span>
            </h3>

            {certIssuedNotice && (
              <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
                Certificat généré avec succès ! Le document officiel est prêt pour impression.
              </div>
            )}

            <form onSubmit={handleIssueManualCert} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Sélectionner l'étudiant</label>
                  <select
                    value={manualCertStudentId}
                    onChange={e => setManualCertStudentId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  >
                    {users.filter(u => u.role === 'student').map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.email})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Formation validée</label>
                  <select
                    value={manualCertCourseId}
                    onChange={e => setManualCertCourseId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Mention décernée</label>
                  <input
                    type="text"
                    value={manualCertHonors}
                    onChange={e => setManualCertHonors(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="py-2.5 px-5 rounded-xl font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition"
              >
                Émettre le certificat avec Sceau d'Authenticité
              </button>
            </form>
          </div>

          {/* List of issued certificates */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 border-b border-slate-800 text-[11px] text-slate-400 uppercase font-semibold">
                <tr>
                  <th className="p-4">N° Certificat</th>
                  <th className="p-4">Bénéficiaire</th>
                  <th className="p-4">Formation</th>
                  <th className="p-4">Date de Délivrance</th>
                  <th className="p-4">Hash d'Empreinte</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {certificates.map(cert => (
                  <tr key={cert.id} className="hover:bg-slate-850">
                    <td className="p-4 font-mono font-bold text-amber-400">{cert.certificateNumber}</td>
                    <td className="p-4 font-semibold text-white">{cert.studentName}</td>
                    <td className="p-4 text-cyan-300">{cert.courseTitle}</td>
                    <td className="p-4 text-slate-400 font-mono">{cert.issueDate}</td>
                    <td className="p-4 text-slate-400 font-mono text-[10px]">{cert.verificationHash}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedCertificate(cert);
                          setCertificateModalOpen(true);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-[11px] font-medium"
                      >
                        Visualiser / Imprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 7: CMS & GOMA SETTINGS */}
      {activeTab === 'settings' && (
        <div className="max-w-3xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white">Gestion du Site & Coordonnées du Centre</h2>
            <p className="text-xs text-slate-400">
              Modifiez les textes, statistiques affichées sur la page d'accueil et informations de contact à Goma.
            </p>
          </div>

          {settingsSavedNotice && (
            <div className="p-3.5 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs">
              Paramètres mis à jour avec succès dans le système !
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Nom de l'Institution</label>
                <input
                  type="text"
                  value={cfgName}
                  onChange={e => setCfgName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Slogan Officiel</label>
                <input
                  type="text"
                  value={cfgSlogan}
                  onChange={e => setCfgSlogan(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white italic"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Adresse physique à Goma</label>
              <input
                type="text"
                value={cfgAddress}
                onChange={e => setCfgAddress(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Téléphone Direct</label>
                <input
                  type="text"
                  value={cfgPhone}
                  onChange={e => setCfgPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Numéro WhatsApp</label>
                <input
                  type="text"
                  value={cfgWhatsapp}
                  onChange={e => setCfgWhatsapp(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Adresse E-mail</label>
                <input
                  type="email"
                  value={cfgEmail}
                  onChange={e => setCfgEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Nombre d'Apprenants Formés (Stat)</label>
                <input
                  type="number"
                  value={cfgStudentsCount}
                  onChange={e => setCfgStudentsCount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Taux de Réussite (%) (Stat)</label>
                <input
                  type="number"
                  value={cfgSuccessRate}
                  onChange={e => setCfgSuccessRate(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="py-3 px-6 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-rose-400 to-amber-400 hover:brightness-110 transition flex items-center gap-2 shadow"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer tous les paramètres du site</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

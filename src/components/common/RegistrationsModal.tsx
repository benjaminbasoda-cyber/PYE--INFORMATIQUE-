import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Search,
  Users,
  Filter,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  BookOpen,
  Download,
  Printer,
  Calendar,
  Sparkles,
  UserPlus,
  MessageCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Logo } from './Logo';

export const RegistrationsModal: React.FC = () => {
  const {
    registrations,
    registrationsModalOpen,
    setRegistrationsModalOpen,
    setAuthModalOpen,
    setAuthModalTab,
    updateRegistrationStatus,
    settings,
    currentUser
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');

  if (!registrationsModalOpen) return null;

  // Filtered registrations
  const filteredList = registrations.filter(reg => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      !term ||
      reg.fullName.toLowerCase().includes(term) ||
      reg.phone.toLowerCase().includes(term) ||
      reg.city.toLowerCase().includes(term) ||
      reg.courseTitle.toLowerCase().includes(term);

    const matchesCourse =
      selectedCourseFilter === 'all' ||
      reg.courseTitle.toLowerCase().includes(selectedCourseFilter.toLowerCase());

    const matchesStatus =
      selectedStatusFilter === 'all' || reg.status === selectedStatusFilter;

    return matchesSearch && matchesCourse && matchesStatus;
  });

  const acceptedCount = registrations.filter(r => r.status === 'accepted').length;
  const pendingCount = registrations.filter(r => r.status === 'pending').length;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/60 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-cyan-500/20 shrink-0">
              <Users className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider font-mono">
                  En Direct • PYE Campus Goma
                </span>
                <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                  | {registrations.length} Inscriptions enregistrées
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white tracking-tight flex items-center gap-2">
                <span>Fenêtre Officielle des Inscrits</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/80 font-normal">
                  Temps Réel
                </span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              title="Imprimer la liste d'émargement"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition flex items-center gap-1.5 text-xs font-semibold"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Imprimer</span>
            </button>

            <button
              onClick={() => setRegistrationsModalOpen(false)}
              className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Metrics Row */}
        <div className="px-6 py-3.5 bg-slate-950/90 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Total Inscrits</span>
            <span className="text-base font-black text-white">{registrations.length}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">Candidatures Validées</span>
            <span className="text-base font-black text-emerald-400">{acceptedCount}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-[11px] text-slate-400 block">En Attente de Session</span>
            <span className="text-base font-black text-amber-400">{pendingCount}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-950/60 to-blue-950/60 border border-cyan-800/50 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-cyan-300 block font-semibold">Formations Stars</span>
              <span className="text-xs font-bold text-white">Design & Collecte</span>
            </div>
            <button
              onClick={() => {
                setRegistrationsModalOpen(false);
                setAuthModalTab('register');
                setAuthModalOpen(true);
              }}
              className="px-2.5 py-1 rounded-lg bg-cyan-400 text-slate-950 text-[11px] font-bold hover:bg-cyan-300 transition"
            >
              + S'inscrire
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="p-4 sm:p-6 bg-slate-900/60 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher par nom, tél (+243), quartier..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <select
              value={selectedCourseFilter}
              onChange={e => setSelectedCourseFilter(e.target.value)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-cyan-400"
            >
              <option value="all">Toutes les formations</option>
              <option value="Design Graphique">Design Graphique</option>
              <option value="Collecte">Collecte de Données (Kobo/ODK)</option>
              <option value="Bureautique">Bureautique (Word/Excel)</option>
              <option value="Réseaux">Réseaux (MikroTik/Cisco)</option>
              <option value="Cybersécurité">Cybersécurité</option>
              <option value="Intelligence">Intelligence Artificielle</option>
            </select>

            <select
              value={selectedStatusFilter}
              onChange={e => setSelectedStatusFilter(e.target.value as any)}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-cyan-400"
            >
              <option value="all">Tous les statuts</option>
              <option value="accepted">Validé (Admis)</option>
              <option value="pending">En attente</option>
              <option value="rejected">Rejeté</option>
            </select>
          </div>
        </div>

        {/* Registered Students Table / Cards */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {filteredList.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-3">
              <Users className="w-12 h-12 mx-auto text-slate-600" />
              <p className="text-sm">Aucun inscrit ne correspond à votre recherche.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCourseFilter('all');
                  setSelectedStatusFilter('all');
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 text-cyan-400 text-xs font-semibold hover:bg-slate-700 transition"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredList.map((reg, index) => {
                const phoneClean = reg.phone.replace(/[^0-9]/g, '');
                const isRecent = index === 0;

                return (
                  <div
                    key={reg.id}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      isRecent
                        ? 'bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border-cyan-500/50 shadow-lg shadow-cyan-500/5'
                        : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Left: Candidate Info */}
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-600 to-indigo-700 text-white font-bold flex items-center justify-center text-sm shadow-md shrink-0 ring-2 ring-cyan-500/30">
                        {reg.fullName
                          .split(' ')
                          .map(w => w[0])
                          .slice(0, 2)
                          .join('')
                          .toUpperCase()}
                      </div>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-bold text-white">
                            {reg.fullName}
                          </h4>
                          {isRecent && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-cyan-500 text-slate-950 uppercase tracking-wider animate-pulse">
                              Nouveau
                            </span>
                          )}
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                              reg.status === 'accepted'
                                ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                                : reg.status === 'pending'
                                ? 'bg-amber-950 text-amber-300 border-amber-800'
                                : 'bg-rose-950 text-rose-300 border-rose-800'
                            }`}
                          >
                            {reg.status === 'accepted' ? 'Validé / Admis' : reg.status === 'pending' ? 'En attente' : 'Rejeté'}
                          </span>
                        </div>

                        {/* Formation Tag */}
                        <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold">
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span>{reg.courseTitle}</span>
                        </div>

                        {/* Meta information: Phone, City, Date */}
                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-0.5">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-500" />
                            {reg.city || 'Goma'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-500" />
                            {reg.preferredFormat || 'Hybride'} • {reg.availability || 'Soir'}
                          </span>
                          <span className="flex items-center gap-1 font-mono text-[10px] text-slate-500">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            Inscrit le {new Date(reg.createdAt).toLocaleDateString('fr-FR', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Contact & Admin Actions */}
                    <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800">
                      {/* Direct Click to Call */}
                      <a
                        href={`tel:${reg.phone}`}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition"
                        title="Appeler l'étudiant"
                      >
                        <Phone className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{reg.phone}</span>
                      </a>

                      {/* WhatsApp Button */}
                      <a
                        href={`https://wa.me/${phoneClean}?text=Bonjour%20${encodeURIComponent(
                          reg.fullName
                        )}%2C%20le%20centre%20PYE%20COMPUTER%20SCIENCE%20de%20Goma%20confirme%20la%20bonne%20r%C3%A9ception%20de%20votre%20inscription%20en%20${encodeURIComponent(
                          reg.courseTitle
                        )}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center gap-1.5 transition"
                        title="Envoyer un message WhatsApp"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                        <span>WhatsApp</span>
                      </a>

                      {/* Status Toggle for Admin / Trainer */}
                      {currentUser && (currentUser.role === 'admin' || currentUser.role === 'trainer') && (
                        <div className="flex items-center gap-1">
                          {reg.status !== 'accepted' && (
                            <button
                              onClick={() => updateRegistrationStatus(reg.id, 'accepted')}
                              className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-[11px] transition"
                            >
                              Valider
                            </button>
                          )}
                          {reg.status !== 'rejected' && (
                            <button
                              onClick={() => updateRegistrationStatus(reg.id, 'rejected')}
                              className="px-2.5 py-1.5 rounded-xl bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800 text-[11px] transition"
                            >
                              Rejeter
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info & CTA */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="text-slate-400 text-center sm:text-left">
            <span className="font-semibold text-white">Centre PYE – COMPUTER SCIENCE :</span>{' '}
            <span>{settings.address} • Contact : {settings.phone}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setRegistrationsModalOpen(false);
                setAuthModalTab('register');
                setAuthModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold hover:brightness-110 shadow-lg shadow-cyan-500/20 transition flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              <span>Ajouter une Inscription en Ligne</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

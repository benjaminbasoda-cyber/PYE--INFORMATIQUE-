import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Course, CourseCategory, CourseLevel, CourseFormat } from '../../types';
import { CourseDetailModal } from './CourseDetailModal';
import {
  Search,
  Filter,
  Clock,
  Calendar,
  Layers,
  ArrowRight,
  BookOpen,
  Sparkles,
  Tag,
  CheckCircle2
} from 'lucide-react';

const CATEGORIES: { label: string; value: string }[] = [
  { label: 'Toutes les catégories', value: 'all' },
  { label: '★ 1. Design Graphique Pro', value: 'Design Graphique' },
  { label: '★ 2. Collecte & Traitement de Données (Kobo/ODK/PowerBI)', value: 'Collecte et Traitement de Données' },
  { label: '3. Bureautique (Word, Excel, PowerPoint)', value: 'Bureautique (Word, Excel, PowerPoint)' },
  { label: '4. Adobe Photoshop & Illustrator', value: 'Adobe Photoshop et Illustrator' },
  { label: '5. Infographie et design graphique', value: 'Infographie et design graphique' },
  { label: '6. Intelligence Artificielle & Outils IA', value: 'Intelligence artificielle et outils IA' },
  { label: '7. Réseaux Informatiques (Cisco & MikroTik)', value: 'Réseaux informatiques' },
  { label: '8. Cybersécurité & Audit', value: 'Cybersécurité' },
  { label: '9. Maintenance Informatique & Hardware', value: 'Maintenance informatique' },
  { label: '10. Gestion de Bases de Données (SQL)', value: 'Gestion de bases de données' },
  { label: '11. Marketing Digital & Réseaux Sociaux', value: 'Marketing digital' },
  { label: '12. Création de Sites Web (WordPress & CMS)', value: 'Création de sites web' },
  { label: '13. Initiation à l\'Informatique', value: 'Initiation à l\'informatique' },
  { label: '14. Informatique générale', value: 'Informatique générale' },
];

export const CoursesCatalog: React.FC = () => {
  const {
    courses,
    currentUser,
    enrollments,
    setPaymentModalOpen,
    setPendingPaymentCourse,
    setAuthModalOpen,
    setAuthModalTab,
    setActiveView
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [activeModalCourse, setActiveModalCourse] = useState<Course | null>(null);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      // Must be published
      if (!course.isPublished) return false;

      // Search match
      const term = searchTerm.toLowerCase();
      const matchSearch =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.shortDescription.toLowerCase().includes(term) ||
        course.category.toLowerCase().includes(term) ||
        course.skills.some(s => s.toLowerCase().includes(term));

      // Category match
      const matchCategory =
        selectedCategory === 'all' || course.category === selectedCategory;

      // Level match
      const matchLevel =
        selectedLevel === 'all' || course.level === selectedLevel;

      // Format match
      const matchFormat =
        selectedFormat === 'all' || course.format === selectedFormat;

      return matchSearch && matchCategory && matchLevel && matchFormat;
    });
  }, [courses, searchTerm, selectedCategory, selectedLevel, selectedFormat]);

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
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-semibold mb-3">
          <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
          <span>Formations Certifiantes • 15 Domaines d'Avenir</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Catalogue Complet des <span className="text-cyan-400">Formations PYE</span>
        </h2>
        <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
          Explorez nos 15 programmes d'apprentissage en présentiel au campus de Goma ou à distance. Cours pratiques, mentors expérimentés et certificats reconnus par les recruteurs.
        </p>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 mb-8 shadow-xl backdrop-blur-md space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Rechercher une formation (ex: HTML, Excel, Photoshop, Réseaux, IA, SQL...)"
            className="w-full pl-11 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
          />
        </div>

        {/* Filters dropdowns row */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Level Filter */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Niveau :</span>
            <select
              value={selectedLevel}
              onChange={e => setSelectedLevel(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-400"
            >
              <option value="all">Tous les niveaux</option>
              <option value="Débutant">Débutant</option>
              <option value="Intermédiaire">Intermédiaire</option>
              <option value="Avancé">Avancé</option>
            </select>
          </div>

          {/* Format Filter */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Mode :</span>
            <select
              value={selectedFormat}
              onChange={e => setSelectedFormat(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-400"
            >
              <option value="all">Tous les modes</option>
              <option value="Présentiel">Présentiel à Goma</option>
              <option value="Hybride">Hybride</option>
              <option value="En ligne">En ligne</option>
            </select>
          </div>

          {/* Reset button */}
          {(searchTerm || selectedCategory !== 'all' || selectedLevel !== 'all' || selectedFormat !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedLevel('all');
                setSelectedFormat('all');
              }}
              className="text-cyan-400 hover:text-cyan-300 ml-auto font-medium"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>

        {/* Category Pills Slider / Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.value
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => {
            const isEnrolled = currentUser
              ? enrollments.some(
                  e => e.studentId === currentUser.id && e.courseId === course.id
                )
              : false;

            return (
              <div
                key={course.id}
                className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 overflow-hidden flex flex-col shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1"
              >
                {/* Image & Badges */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500 text-slate-950">
                      {course.level}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-slate-950/80 text-cyan-300 border border-cyan-800 backdrop-blur-sm">
                      {course.format}
                    </span>
                  </div>

                  {course.isPopular && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 flex items-center gap-1 shadow">
                      <Sparkles className="w-3 h-3" />
                      <span>Populaire</span>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 text-[11px] font-medium text-cyan-300">
                    {course.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                      {course.title}
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {course.shortDescription}
                    </p>
                  </div>

                  {/* Skills tags preview */}
                  <div className="flex flex-wrap gap-1">
                    {course.skills.slice(0, 3).map((s, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded bg-slate-950 text-[10px] text-slate-400 border border-slate-800"
                      >
                        {s}
                      </span>
                    ))}
                    {course.skills.length > 3 && (
                      <span className="text-[10px] text-slate-500 py-0.5">
                        +{course.skills.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Info details */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{course.durationWeeks} sem. ({course.hoursTotal}h)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Dès le {course.startDate}</span>
                    </div>
                  </div>

                  {/* Trainer Profile Row */}
                  <div className="flex items-center gap-2 pt-1">
                    <img
                      src={course.trainerAvatar}
                      alt={course.trainerName}
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-cyan-500/50"
                    />
                    <span className="text-xs text-slate-300 truncate">
                      {course.trainerName}
                    </span>
                  </div>

                  {/* Pricing and Action Buttons */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-lg font-black text-white">
                        {course.priceUSD} $
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        ≈ {course.priceCDF.toLocaleString()} CDF
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setActiveModalCourse(course)}
                        className="px-3 py-1.5 rounded-xl border border-slate-700 hover:border-cyan-400 text-xs font-medium text-slate-200 transition"
                      >
                        Détails
                      </button>

                      <button
                        onClick={() => handleEnrollClick(course)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm ${
                          isEnrolled
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                        }`}
                      >
                        {isEnrolled ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Inscrit</span>
                          </>
                        ) : (
                          <>
                            <span>S'inscrire</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800">
          <Search className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">Aucune formation trouvée</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto mb-4">
            Aucun résultat ne correspond à votre recherche. Essayez d'autres mots-clés ou réinitialisez les critères de filtrage.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedLevel('all');
              setSelectedFormat('all');
            }}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-xs"
          >
            Afficher toutes les formations
          </button>
        </div>
      )}

      {/* Course Detail Modal */}
      <CourseDetailModal
        course={activeModalCourse}
        onClose={() => setActiveModalCourse(null)}
      />
    </section>
  );
};

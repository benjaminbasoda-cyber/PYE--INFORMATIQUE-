import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Award, BookOpen, Mail, Phone, MapPin, CheckCircle, Shield, MessageCircle, Sparkles } from 'lucide-react';

export const TrainersSection: React.FC = () => {
  const { users, courses, setActiveView, setAuthModalOpen, setAuthModalTab } = useApp();

  const director = users.find(u => u.role === 'admin') || {
    id: 'u-admin-1',
    name: 'Alain Maboko',
    email: 'promotingyoutheducation@gmail.com',
    phone: '+243 981 165 850',
    city: 'Goma (Afia Bora)',
    role: 'admin' as const,
    avatar: '/assets/aistudio/WhatsApp_Image_2026-05-13_at_14.26.50_b47f690c.jpeg',
    bio: 'Directeur Général et Fondateur du centre PYE – COMPUTER SCIENCE à Goma. Engagé pour l\'excellence numérique, l\'autonomisation des jeunes et la formation professionnelle de pointe au Nord-Kivu.'
  };

  // Only the two certified instructors requested by user: Benjamin Basoda and Daddy Akilimali
  const trainers = users.filter(u => u.role === 'trainer');

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-14">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-semibold mb-3">
          <Users className="w-3.5 h-3.5 text-cyan-400" />
          <span>Direction & Corps Professoral</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          L'Équipe Pédagogique <span className="text-cyan-400">PYE – COMPUTER SCIENCE</span>
        </h2>
        <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
          Une équipe dévouée, dirigée par la direction générale et portée par des formateurs certifiés et praticiens du terrain à Goma (Afia Bora, Av. Mukalayi).
        </p>
      </div>

      {/* 1. DIRECTION DU CENTRE (PHOTO DU DIRECTEUR) */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-blue-950/50 border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Director Photo Frame */}
          <div className="lg:col-span-4 text-center">
            <div className="relative inline-block mx-auto group">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden ring-4 ring-cyan-500/30 group-hover:ring-cyan-400 shadow-2xl transition-all duration-300 bg-slate-950">
                <img
                  src={director.avatar || '/assets/aistudio/WhatsApp_Image_2026-05-13_at_14.26.50_b47f690c.jpeg'}
                  alt="Directeur du Centre PYE"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs shadow-lg flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Direction PYE</span>
              </div>
            </div>
          </div>

          {/* Director Speech and Details */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 uppercase tracking-wider">
                Direction Générale & Pédagogique
              </span>
              <span className="text-xs text-slate-400 font-mono">Campus Goma • RDC</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {director.name}
            </h3>

            <p className="text-sm text-cyan-300 font-medium">
              « Notre mission à Goma est de former des jeunes et des professionnels capables de répondre avec brio aux défis technologiques les plus exigeants. »
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {director.bio}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="tel:+243981165850"
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>+243 981 165 850</span>
              </a>

              <a
                href={`mailto:${director.email || 'promotingyoutheducation@gmail.com'}`}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 transition font-mono"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{director.email || 'promotingyoutheducation@gmail.com'}</span>
              </a>

              <a
                href="https://wa.me/243981165850?text=Bonjour%20Directeur%20de%20PYE%2C%20je%20souhaite%20des%20renseignements%20sur%20le%20centre."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center gap-2 transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp Direction</span>
              </a>

              <div className="text-xs text-slate-400 flex items-center gap-1.5 ml-auto">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Afia Bora, Av. Mukalayi, Entrée Idjwi Business</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ENSEIGNANTS / FORMATEURS OFFICIELS (BENJAMIN BASODA & DADDY AKILIMALI) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>Nos Enseignants & Formateurs Experts</span>
            </h3>
            <p className="text-xs text-slate-400">
              Des formateurs praticiens et certifiés pour vous accompagner au quotidien.
            </p>
          </div>
          <span className="text-xs font-mono text-cyan-400">2 Formateurs Certifiés</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {trainers.map(trainer => {
            const assignedCourses = courses.filter(c => c.trainerId === trainer.id);
            const isBasoda = trainer.name.toLowerCase().includes('basoda');

            return (
              <div
                key={trainer.id}
                className="rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 group"
              >
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                    {/* Teacher Photo */}
                    <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden ring-4 ring-cyan-500/30 group-hover:ring-cyan-400 shadow-xl shrink-0 bg-slate-950">
                      {trainer.avatar ? (
                        <img
                          src={trainer.avatar}
                          alt={trainer.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-cyan-700 via-blue-700 to-indigo-800 flex items-center justify-center text-white text-2xl font-black">
                          {trainer.name
                            .split(' ')
                            .map(w => w[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                      )}
                      <span className="absolute bottom-1 right-1 p-1 bg-cyan-400 text-slate-950 rounded-lg shadow">
                        <Award className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* Teacher Details */}
                    <div className="text-center sm:text-left space-y-1 flex-1">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
                        Formateur PYE
                      </div>
                      <h4 className="text-xl font-bold text-white group-hover:text-cyan-300 transition">
                        {trainer.name}
                      </h4>
                      <p className="text-xs text-cyan-300 font-semibold">
                        {trainer.specialty}
                      </p>
                      <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{trainer.city}</span>
                      </p>

                      <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <a
                          href={`tel:${trainer.phone}`}
                          className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-medium flex items-center gap-1.5 transition"
                        >
                          <Phone className="w-3 h-3 text-cyan-400" />
                          <span>{trainer.phone}</span>
                        </a>

                        <a
                          href={`https://wa.me/${trainer.phone.replace(/[^0-9]/g, '')}?text=Bonjour%20${encodeURIComponent(
                            trainer.name
                          )}%2C%20je%20souhaite%20m'informer%20sur%20vos%20cours%20chez%20PYE.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-medium flex items-center gap-1.5 transition"
                        >
                          <MessageCircle className="w-3 h-3 text-emerald-400" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>

                {/* Courses handled */}
                <div className="pt-4 border-t border-slate-800 mt-5 space-y-2.5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
                    Formations enseignées ({assignedCourses.length}) :
                  </span>
                  <div className="space-y-1.5">
                    {assignedCourses.map(c => (
                      <div
                        key={c.id}
                        className="text-xs text-slate-300 flex items-center justify-between p-2 rounded-xl bg-slate-950/70 border border-slate-800/80 group-hover:border-slate-700 transition"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="truncate font-medium">{c.title}</span>
                        </div>
                        <span className="text-[10px] text-cyan-400 font-mono shrink-0 ml-2">
                          {c.format}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

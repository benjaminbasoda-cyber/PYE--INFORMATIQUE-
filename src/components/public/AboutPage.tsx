import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  CheckCircle,
  Lightbulb,
  Target,
  Shield,
  Laptop,
  Users,
  Compass,
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Sparkles
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { settings, setActiveView, setAuthModalOpen, setAuthModalTab } = useApp();

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-semibold">
          <Compass className="w-3.5 h-3.5 text-cyan-400" />
          <span>Notre Histoire & Philosophie</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          À Propos de <span className="text-cyan-400">PYE – COMPUTER SCIENCE</span>
        </h1>
        <p className="text-base text-cyan-300 font-medium italic">
          « {settings.slogan} »
        </p>
        <p className="text-sm text-slate-300 leading-relaxed">
          Fondé à Goma au Nord-Kivu, le centre <strong>PYE – COMPUTER SCIENCE</strong> a été créé pour combler le déficit de compétences numériques pratiques et préparer les talents congolais aux standards technologiques internationaux.
        </p>
      </div>

      {/* Le Mot du Directeur Général (Photo du Directeur Importée) */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/40 border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 text-center">
            <div className="relative inline-block mx-auto group">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden ring-4 ring-cyan-500/30 group-hover:ring-cyan-400 shadow-2xl transition duration-300 bg-slate-950">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-05-13_at_14.26.50_b47f690c.jpeg"
                  alt="Directeur Général PYE – COMPUTER SCIENCE"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black text-xs shadow-lg flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Direction PYE</span>
              </div>
            </div>
            <h4 className="text-lg font-bold text-white mt-3">Alain Maboko</h4>
            <p className="text-xs text-cyan-400 font-medium">Directeur Général & Fondateur</p>
            <a
              href="mailto:promotingyoutheducation@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-cyan-300 font-mono mt-1 transition"
            >
              <span>promotingyoutheducation@gmail.com</span>
            </a>
          </div>

          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 uppercase tracking-wider">
              Mot de la Direction Générale
            </div>
            <h3 className="text-2xl font-black text-white">
              « Bâtir l'avenir numérique de Goma et de la RDC par l'excellence pratique »
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              « Bienvenue chez PYE – COMPUTER SCIENCE. En créant ce centre au quartier Afia Bora à Goma, notre ambition a toujours été claire : offrir aux jeunes, aux professionnels et aux institutions une formation informatique de calibre mondial, directement ancrée dans les besoins concrets du marché congolais. Que ce soit en Design Graphique, en Collecte et Traitement de Données, en Réseaux Informatiques ou en Bureautique, nos étudiants ressortent armés de compétences directement opérationnelles. »
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5 text-cyan-300">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <Phone className="w-4 h-4 text-cyan-400" />
                <span>{settings.phone}</span>
              </div>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 font-mono transition"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>{settings.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-2">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Notre Mission</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Démocratiser l'accès à une formation en informatique de haute qualité, orientée vers les besoins réels du marché de l'emploi en République Démocratique du Congo. Nous transformons des débutants passionnés en spécialistes du Design Graphique, de la Collecte de Données, administrateurs d'infrastructures et experts numériques autonomes.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-2">
            <Lightbulb className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Notre Vision</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Faire de la ville de Goma et de la province du Nord-Kivu un pôle d'innovation technologique majeur en Afrique Centrale. Nous croyons que la jeunesse congolaise possède un potentiel exceptionnel capable de rayonner dans les plus grandes entreprises et organisations internationales.
          </p>
        </div>
      </div>

      {/* Méthodes Pédagogiques */}
      <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-slate-800 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-white mb-2">
            Notre Méthode d'Enseignement : <span className="text-cyan-400">100% Pratique</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Nous avons banni les cours purement théoriques sans manipulation réelle. Chaque heure passée chez PYE est dédiée à la production concrète.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <Laptop className="w-5 h-5 text-cyan-400" />
            <h4 className="text-sm font-bold text-white">Projets Concrets</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vous concevez des affiches réelles, des formulaires KoboToolbox d'enquêtes terrain, et configurez des routeurs d'entreprises locales.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <Users className="w-5 h-5 text-purple-400" />
            <h4 className="text-sm font-bold text-white">Mentorat Rapproché</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Accompagnement direct par Benjamin Basoda et Daddy Akilimali en groupes à taille humaine.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            <h4 className="text-sm font-bold text-white">Continuité d'Énergie</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Notre campus physique de Goma dispose de panneaux solaires et de batteries garantissant des cours continus sans coupure.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h4 className="text-sm font-bold text-white">Certificats Sécurisés</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Chaque diplôme comporte un code QR infalsifiable vérifiable en ligne par tous les services de ressources humaines.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="text-center p-8 rounded-2xl bg-cyan-950/40 border border-cyan-800/60 max-w-2xl mx-auto space-y-4">
        <h3 className="text-xl font-bold text-white">
          Venez visiter nos laboratoires informatiques à Goma
        </h3>
        <p className="text-xs text-slate-300">
          Nous sommes situés à <strong>{settings.address}</strong>. Contactez-nous au <strong>{settings.phone}</strong>.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={() => setActiveView('contact')}
            className="px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold hover:bg-cyan-300 transition"
          >
            Nous contacter ou prendre RDV
          </button>
          <button
            onClick={() => {
              setAuthModalTab('register');
              setAuthModalOpen(true);
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700 transition"
          >
            S'inscrire en ligne
          </button>
        </div>
      </div>
    </div>
  );
};

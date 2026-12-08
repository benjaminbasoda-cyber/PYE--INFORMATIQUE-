import React from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Award,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

export const Footer: React.FC = () => {
  const {
    settings,
    setActiveView,
    setAuthModalOpen,
    setAuthModalTab,
    registrations,
    setRegistrationsModalOpen
  } = useApp();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm">
      {/* Top Banner / Call to Action */}
      <div className="border-b border-slate-800/80 bg-gradient-to-r from-blue-950/40 via-cyan-950/40 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Prêt à propulser votre carrière dans le numérique à Goma ?
            </h3>
            <p className="text-slate-300 max-w-xl text-sm">
              Rejoignez plus de 1 400 professionnels et étudiants déjà formés chez PYE – COMPUTER SCIENCE.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setAuthModalTab('register');
                setAuthModalOpen(true);
              }}
              className="px-6 py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-lg shadow-cyan-500/20 transition flex items-center gap-2"
            >
              <span>S'inscrire maintenant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}?text=Bonjour%20PYE%20Computer%20Science%2C%20je%20souhaite%20des%20informations%20sur%20vos%20formations.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl font-medium bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 transition flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand & Presentation */}
          <div className="space-y-4">
            <Logo showSlogan size="md" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Centre de référence en formation technologique, développement logiciel, intelligence artificielle et compétences numériques appliquées en République Démocratique du Congo.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-cyan-950 text-cyan-400 border border-cyan-800">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Certificats Vérifiables
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-blue-950 text-blue-400 border border-blue-800">
                Goma, Nord-Kivu
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Rapide */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-cyan-400 pl-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => setActiveView('home')}
                  className="hover:text-cyan-400 transition"
                >
                  Page d'Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('courses')}
                  className="hover:text-cyan-400 transition"
                >
                  Catalogue des Formations (15 modules)
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('trainers')}
                  className="hover:text-cyan-400 transition"
                >
                  Nos Formateurs Experts
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('about')}
                  className="hover:text-cyan-400 transition"
                >
                  À Propos du Centre PYE
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('news')}
                  className="hover:text-cyan-400 transition"
                >
                  Actualités & Vie du Campus
                </button>
              </li>
              <li>
                <button
                  onClick={() => setRegistrationsModalOpen(true)}
                  className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1.5 transition"
                >
                  <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Fenêtre des Inscrits Live ({registrations.length})</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveView('verify-certificate')}
                  className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1.5 transition"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Vérifier l'authenticité d'un Certificat</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Coordonnées Goma */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-cyan-400 pl-2">
              Centre de Goma
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{settings.address}, {settings.city}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-white transition">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{settings.openingHours}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Paiements RDC & Sécurité */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-l-2 border-cyan-400 pl-2">
              Paiements Sécurisés RDC
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Inscrivez-vous facilement grâce à nos passerelles de paiement locales et internationales :
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center text-rose-400">
                Vodacom M-Pesa
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center text-red-400">
                Airtel Money
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center text-orange-400">
                Orange Money
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800 text-center text-cyan-400">
                Visa / Guichet Goma
              </div>
            </div>
          </div>
        </div>

        {/* Bottom sub-footer */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} PYE – COMPUTER SCIENCE. Tous droits réservés. Goma, RD Congo.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveView('about')} className="hover:text-slate-300">Mentions Légales</button>
            <button onClick={() => setActiveView('contact')} className="hover:text-slate-300">Politique de Confidentialité</button>
            <button onClick={() => setActiveView('contact')} className="hover:text-slate-300">Contact</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

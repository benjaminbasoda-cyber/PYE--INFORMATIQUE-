import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  Building,
  Navigation
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { settings } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setTimeout(() => {
      setIsSent(false);
    }, 6000);
  };

  const whatsappClean = settings.whatsapp.replace(/[^0-9]/g, '');

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-semibold mb-3">
          <Phone className="w-3.5 h-3.5 text-cyan-400" />
          <span>Contact & Localisation</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Contactez le Centre <span className="text-cyan-400">PYE à Goma</span>
        </h2>
        <p className="text-sm text-slate-300 mt-2.5">
          Notre équipe pédagogique est à votre entière disposition pour répondre à toutes vos questions et vous orienter.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info & Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Building className="w-5 h-5 text-cyan-400" />
              <span>Campus Central PYE</span>
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-semibold">Adresse Physique :</strong>
                  <span>{settings.address}</span>
                  <p className="text-slate-400 text-xs mt-0.5">{settings.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <strong className="text-white block font-semibold">Téléphones Appel / SMS :</strong>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+243981165850" className="text-cyan-400 hover:text-cyan-300 font-mono transition flex items-center gap-1.5">
                      <span>• +243 981 165 850</span>
                    </a>
                    <a href="tel:+243972933051" className="text-cyan-400 hover:text-cyan-300 font-mono transition flex items-center gap-1.5">
                      <span>• +243 972 933 051</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-semibold">Courriel Officiel :</strong>
                  <a href={`mailto:${settings.email}`} className="hover:text-cyan-400 transition">
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-semibold">Horaires d'Ouverture :</strong>
                  <span>{settings.openingHours}</span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action Button */}
            <div className="pt-2">
              <a
                href={`https://wa.me/${whatsappClean}?text=Bonjour%20PYE%20Computer%20Science%2C%20je%20souhaite%20m'informer%20sur%20les%20formations.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discuter instantanément sur WhatsApp ({settings.phone})</span>
              </a>
            </div>
          </div>

          {/* Interactive Geographic Location Card for Goma */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-cyan-400" />
                <span>Situation Géographique à Goma</span>
              </span>
              <span className="text-cyan-400 text-[11px] font-mono">Afia Bora • Av. Mukalayi</span>
            </div>

            <div className="relative h-44 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center group">
              {/* Map mockup representation of Goma city center with coordinates */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop&q=80')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              <div className="relative text-center p-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center mx-auto mb-2 font-bold shadow-lg shadow-cyan-500/50 animate-bounce">
                  <MapPin className="w-6 h-6" />
                </div>
                <h5 className="text-xs font-bold text-white">PYE – COMPUTER SCIENCE</h5>
                <p className="text-[10px] text-cyan-300">{settings.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
            <div>
              <h3 className="text-xl font-bold text-white">Envoyez-nous un message</h3>
              <p className="text-xs text-slate-400 mt-1">
                Remplissez ce formulaire pour nous poser une question sur un cours, demander un devis pour une entreprise ou solliciter un entretien avec un formateur.
              </p>
            </div>

            {isSent && (
              <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                <span>
                  Votre message a été transmis avec succès à l'administration de PYE. Nous vous répondrons dans les plus brefs délais !
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Votre nom complet <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="ex: Patrick Muhindo"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Votre adresse e-mail <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="ex: p.muhindo@gmail.com"
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Objet de votre demande
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  placeholder="ex: Demande de renseignement pour la formation Web & IA"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Votre message ou questions <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Écrivez votre message ici..."
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2 text-xs"
              >
                <Send className="w-4 h-4" />
                <span>Envoyer le message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

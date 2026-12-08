import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Award, Search, ShieldCheck, AlertCircle, CheckCircle2, Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { Certificate } from '../../types';

export const CertificateVerifier: React.FC = () => {
  const { verifyCertificate, certificates, setSelectedCertificate, setCertificateModalOpen } = useApp();
  const [code, setCode] = useState('PYE-2026-CS-8921');
  const [result, setResult] = useState<Certificate | null>(null);
  const [searched, setSearched] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const cert = verifyCertificate(code);
    setResult(cert);
    setSearched(true);
  };

  const handleOpenCertificate = (cert: Certificate) => {
    setSelectedCertificate(cert);
    setCertificateModalOpen(true);
  };

  return (
    <div className="py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>Portail Officiel de Vérification d'Authenticité</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Vérification des <span className="text-cyan-400">Certificats PYE</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Recruteurs, entreprises partenaires et organisations : confirmez instantanément la validité et les compétences certifiées de tout diplômé de PYE – COMPUTER SCIENCE.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <form onSubmit={handleVerify} className="space-y-3">
          <label className="block text-xs font-semibold text-slate-300">
            Saisissez le Numéro Unique du Certificat :
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Award className="w-5 h-5 absolute left-3.5 top-3 text-amber-400" />
              <input
                type="text"
                required
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder="ex: PYE-2026-CS-8921"
                className="w-full pl-11 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-mono tracking-wider uppercase"
              />
            </div>
            <button
              type="submit"
              className="py-2.5 px-6 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 shadow-lg shadow-amber-500/20 text-xs flex items-center justify-center gap-2 transition"
            >
              <Search className="w-4 h-4" />
              <span>Vérifier le certificat</span>
            </button>
          </div>
          <p className="text-[11px] text-slate-500">
            Astuce : Testez avec le certificat modèle <strong>PYE-2026-CS-8921</strong> ou un certificat délivré depuis votre tableau de bord.
          </p>
        </form>
      </div>

      {/* Result Card */}
      {searched && (
        <div>
          {result ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/40 shadow-2xl space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-emerald-500/20 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                      Certificat Authentique & Validé
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">
                      {result.certificateNumber}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenCertificate(result)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition flex items-center gap-1.5 shadow"
                >
                  <span>Afficher le diplôme</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-slate-400 flex items-center gap-1.5 text-[11px]">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    Titulaire du diplôme
                  </span>
                  <p className="text-sm font-bold text-white">{result.studentName}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-slate-400 flex items-center gap-1.5 text-[11px]">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    Formation validée
                  </span>
                  <p className="text-sm font-bold text-cyan-300">{result.courseTitle}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-slate-400 flex items-center gap-1.5 text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    Date de délivrance
                  </span>
                  <p className="text-xs font-semibold text-white">{result.issueDate} à Goma (RDC)</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-slate-400 flex items-center gap-1.5 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    Volume horaire & Mention
                  </span>
                  <p className="text-xs font-semibold text-white">
                    {result.durationHours} Heures de cours • {result.honors}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
                <span>Délivré sous la supervision de : <strong>{result.authorizedBy}</strong> ({result.authorizedRole})</span>
                <span className="font-mono text-cyan-400">Empreinte : {result.verificationHash}</span>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-rose-950/30 border border-rose-800 text-center space-y-3">
              <AlertCircle className="w-12 h-12 text-rose-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">Certificat introuvable</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Aucun certificat ne correspond au code « <span className="font-mono text-rose-300">{code}</span> ». Veuillez vérifier la saisie ou contacter l'administration de PYE Computer Science à Goma.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Quick list of existing sample certificates for demonstration */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
        <span className="font-semibold text-slate-300 block mb-2">
          Certificats enregistrés dans la base ({certificates.length}) :
        </span>
        <div className="flex flex-wrap gap-2">
          {certificates.map(c => (
            <button
              key={c.id}
              onClick={() => {
                setCode(c.certificateNumber);
                setResult(c);
                setSearched(true);
              }}
              className="px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-300 font-mono text-[11px] transition"
            >
              {c.certificateNumber} ({c.studentName})
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

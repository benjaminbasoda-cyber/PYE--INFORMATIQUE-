import React, { useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Printer, ShieldCheck, Download, Award, CheckCircle } from 'lucide-react';
import { Logo } from './Logo';

export const CertificateModal: React.FC = () => {
  const { certificateModalOpen, setCertificateModalOpen, selectedCertificate } = useApp();

  if (!certificateModalOpen || !selectedCertificate) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden my-auto">
        {/* Top bar controls (hidden in print) */}
        <div className="no-print px-6 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-bold text-white">Certificat Officiel Numérique – PYE Computer Science</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition flex items-center gap-1.5 shadow-md shadow-amber-400/20"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimer / Télécharger en PDF</span>
            </button>

            <button
              onClick={() => setCertificateModalOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Canvas / Document */}
        <div className="p-4 sm:p-8 bg-slate-950 overflow-x-auto flex justify-center">
          <div
            id="printable-certificate"
            className="w-full max-w-[850px] aspect-[1.414/1] bg-slate-50 text-slate-900 p-8 sm:p-12 relative border-[12px] border-double border-amber-600/70 shadow-2xl flex flex-col justify-between select-none"
            style={{
              backgroundImage: 'radial-gradient(circle at center, #ffffff 60%, #f1f5f9 100%)',
              boxShadow: '0 0 50px rgba(0,0,0,0.5)'
            }}
          >
            {/* Guilloche Corner Accents */}
            <div className="absolute top-3 left-3 w-16 h-16 border-t-2 border-l-2 border-amber-600/60 pointer-events-none" />
            <div className="absolute top-3 right-3 w-16 h-16 border-t-2 border-r-2 border-amber-600/60 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-16 h-16 border-b-2 border-l-2 border-amber-600/60 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-16 h-16 border-b-2 border-r-2 border-amber-600/60 pointer-events-none" />

            {/* Header: Logo and Institution */}
            <div className="text-center space-y-1 border-b border-amber-600/20 pb-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-700 to-purple-700 text-white font-extrabold text-2xl flex items-center justify-center shadow-md">
                  PYE
                </div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-wider text-slate-900 uppercase">
                PYE – COMPUTER SCIENCE
              </h2>
              <p className="text-xs font-semibold text-cyan-800 tracking-widest uppercase">
                Centre Professionnel de Formation Technologique & Développement
              </p>
              <p className="text-[10px] text-slate-500 italic">
                Goma, Nord-Kivu • République Démocratique du Congo
              </p>
            </div>

            {/* Certificate Title */}
            <div className="text-center my-3">
              <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-amber-700 block mb-1">
                Certificat de Réussite et Compétence
              </span>
              <p className="text-xs text-slate-600 italic">
                Il est officiellement certifié que
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 text-cyan-950 mt-1 border-b-2 border-amber-600/30 inline-block px-8 pb-1">
                {selectedCertificate.studentName}
              </h3>
              <p className="text-xs text-slate-600 mt-2">
                a suivi avec assiduité et validé l'ensemble des modules théoriques et pratiques de la formation :
              </p>
              <h4 className="text-lg sm:text-xl font-bold text-slate-800 max-w-xl mx-auto mt-1 leading-snug">
                « {selectedCertificate.courseTitle} »
              </h4>
              <p className="text-xs font-semibold text-cyan-800 mt-1">
                Volume horaire validé : {selectedCertificate.durationHours} Heures • {selectedCertificate.honors || 'Mention Très Honorable'}
              </p>
            </div>

            {/* Signatures and Seals */}
            <div className="grid grid-cols-3 items-end pt-4 border-t border-amber-600/20 mt-2">
              {/* Left: Date and location */}
              <div className="text-left text-[11px] space-y-1">
                <p className="font-semibold text-slate-700">Délivré à Goma, le :</p>
                <p className="font-bold text-slate-900 font-mono">{selectedCertificate.issueDate}</p>
                <p className="text-[10px] text-slate-500">Réf : {selectedCertificate.certificateNumber}</p>
              </div>

              {/* Center: Official Seal / Gold Badge */}
              <div className="flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-full border-4 border-amber-500/80 bg-gradient-to-tr from-amber-200 via-amber-100 to-amber-300 flex flex-col items-center justify-center shadow-inner relative">
                  <div className="text-amber-800 font-black text-[9px] tracking-widest uppercase">PYE CS</div>
                  <Award className="w-7 h-7 text-amber-700 my-0.5" />
                  <div className="text-amber-900 font-extrabold text-[8px] uppercase">GOMA RDC</div>
                  <div className="absolute -bottom-2 flex gap-1">
                    <span className="w-2 h-4 bg-amber-600 transform rotate-12 rounded-sm" />
                    <span className="w-2 h-4 bg-amber-600 transform -rotate-12 rounded-sm" />
                  </div>
                </div>
                <span className="text-[9px] text-amber-800 font-bold uppercase tracking-wider mt-2.5">
                  Sceau d'Authenticité
                </span>
              </div>

              {/* Right: Signature */}
              <div className="text-right text-[11px] space-y-1">
                <p className="text-slate-600">Le Directeur Pédagogique :</p>
                <div className="font-serif italic font-bold text-base text-cyan-900 pt-1">
                  {selectedCertificate.authorizedBy}
                </div>
                <p className="text-[10px] font-semibold text-slate-500">{selectedCertificate.authorizedRole}</p>
              </div>
            </div>

            {/* Footer QR verification banner */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
              <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Certificat enregistré et vérifiable sur : <strong>pye-cs.cd/verifier</strong></span>
              </div>
              <div className="font-mono text-slate-600">
                Hash : {selectedCertificate.verificationHash}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentMethod } from '../../types';
import {
  X,
  CreditCard,
  Smartphone,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export const PaymentModal: React.FC = () => {
  const {
    paymentModalOpen,
    setPaymentModalOpen,
    pendingPaymentCourse,
    currentUser,
    processPayment,
    setAuthModalOpen,
    setAuthModalTab
  } = useApp();

  const [method, setMethod] = useState<PaymentMethod>('mpesa');
  const [phoneNumber, setPhoneNumber] = useState(currentUser?.phone || '+243 ');
  const [transactionRef, setTransactionRef] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [confirmedOrderNum, setConfirmedOrderNum] = useState('');
  const [error, setError] = useState('');

  if (!paymentModalOpen || !pendingPaymentCourse) return null;

  if (!currentUser) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-2">Connexion requise</h3>
          <p className="text-xs text-slate-300 mb-6">
            Veuillez vous connecter ou créer un compte étudiant pour finaliser votre inscription à la formation <strong>{pendingPaymentCourse.title}</strong>.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setPaymentModalOpen(false);
                setAuthModalTab('login');
                setAuthModalOpen(true);
              }}
              className="flex-1 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs"
            >
              Se Connecter
            </button>
            <button
              onClick={() => {
                setPaymentModalOpen(false);
                setAuthModalTab('register');
                setAuthModalOpen(true);
              }}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-medium text-xs hover:bg-slate-700"
            >
              Créer un Compte
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (method !== 'cash' && !transactionRef.trim()) {
      setError('Veuillez saisir le numéro de transaction ou code de référence reçu par SMS.');
      return;
    }

    const pay = processPayment({
      studentId: currentUser.id,
      studentName: currentUser.name,
      courseId: pendingPaymentCourse.id,
      courseTitle: pendingPaymentCourse.title,
      amountUSD: pendingPaymentCourse.priceUSD,
      amountCDF: pendingPaymentCourse.priceCDF,
      method,
      phoneNumber,
      transactionRef: transactionRef || `CASH-GUICHET-GOMA-${Date.now().toString().slice(-5)}`
    });

    setConfirmedOrderNum(pay.orderNumber);
    setIsSuccess(true);
  };

  const getUSSDInstructions = () => {
    switch (method) {
      case 'mpesa':
        return {
          operator: 'Vodacom M-Pesa RDC',
          ussd: '*1222# ou App M-Pesa',
          merchant: 'Code Marchand PYE : 982 415',
          steps: 'Composez *1222# > Choix 3 (Paiement) > Entrez le code 982415 > Montant : ' + pendingPaymentCourse.priceUSD + ' USD > Validez avec votre PIN.'
        };
      case 'airtel':
        return {
          operator: 'Airtel Money RDC',
          ussd: '*501# ou App MyAirtel',
          merchant: 'Numéro Airtel Money PYE : +243 970 824 150',
          steps: 'Composez *501# > Paiement marchand > Montant : ' + pendingPaymentCourse.priceUSD + ' USD > Entrez votre code PIN secret.'
        };
      case 'orange':
        return {
          operator: 'Orange Money RDC',
          ussd: '*144# ou Orange Max it',
          merchant: 'Code Marchand Orange : PYE77',
          steps: 'Composez *144# > Acheter des services > Tapez PYE77 > Montant : ' + pendingPaymentCourse.priceCDF.toLocaleString() + ' CDF.'
        };
      case 'cash':
        return {
          operator: 'Guichet PYE – Goma',
          ussd: 'Paiement direct en espèces',
          merchant: 'PYE/GOMA-AFIA BORA AV.MUKALAYI ENTREE IDJWI BUSINESS',
          steps: 'Présentez-vous auprès de la caisse centrale de PYE (PYE/GOMA-AFIA BORA AV.MUKALAYI ENTREE IDJWI BUSINESS) avec votre numéro de commande pour valider votre reçu officiel.'
        };
      case 'card':
        return {
          operator: 'Carte Bancaire (Visa / Mastercard)',
          ussd: 'Passerelle sécurisée 3D-Secure',
          merchant: 'Terminal Virtuel PYE RDC',
          steps: 'Saisissez vos identifiants de carte dans le formulaire de paiement sécurisé.'
        };
    }
  };

  const info = getUSSDInstructions();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold text-xs">
              PYE
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Règlement des Frais de Formation</h3>
              <p className="text-[11px] text-slate-400">Passerelle de paiement sécurisée pour la RDC</p>
            </div>
          </div>
          <button
            onClick={() => setPaymentModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success screen */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold text-white">Paiement Validé avec Succès !</h4>
            <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
              Votre inscription à la formation <strong className="text-cyan-400">{pendingPaymentCourse.title}</strong> a été enregistrée. Le reçu officiel porte le numéro :
            </p>
            <div className="py-2 px-4 rounded-xl bg-slate-950 border border-slate-800 inline-block font-mono text-sm text-cyan-400 font-bold">
              {confirmedOrderNum}
            </div>
            <p className="text-[11px] text-slate-400">
              Vous avez désormais un accès illimité aux modules, leçons vidéo et supports PDF de ce cours dans votre Espace Étudiant.
            </p>
            <button
              onClick={() => {
                setPaymentModalOpen(false);
                setIsSuccess(false);
              }}
              className="w-full py-3 rounded-xl font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition text-sm"
            >
              Accéder à mes cours maintenant
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirmPayment} className="p-6 overflow-y-auto space-y-4">
            {/* Course Summary Card */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 font-medium">Formation sélectionnée</p>
                <h4 className="text-sm font-bold text-white line-clamp-1">{pendingPaymentCourse.title}</h4>
                <p className="text-[11px] text-cyan-400 mt-0.5">{pendingPaymentCourse.durationWeeks} semaines ({pendingPaymentCourse.hoursTotal}h)</p>
              </div>
              <div className="text-right pl-3 shrink-0">
                <div className="text-lg font-black text-cyan-400">
                  {pendingPaymentCourse.priceUSD} $
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  ≈ {pendingPaymentCourse.priceCDF.toLocaleString()} CDF
                </div>
              </div>
            </div>

            {/* Payment method selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Choisissez votre moyen de paiement :
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setMethod('mpesa')}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                    method === 'mpesa'
                      ? 'bg-rose-950/40 border-rose-500 ring-1 ring-rose-500'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-rose-400 mb-1" />
                  <span className="text-xs font-bold text-white">M-Pesa</span>
                  <span className="text-[10px] text-slate-400">Vodacom RDC</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod('airtel')}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                    method === 'airtel'
                      ? 'bg-red-950/40 border-red-500 ring-1 ring-red-500'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-red-400 mb-1" />
                  <span className="text-xs font-bold text-white">Airtel Money</span>
                  <span className="text-[10px] text-slate-400">Airtel RDC</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod('orange')}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                    method === 'orange'
                      ? 'bg-orange-950/40 border-orange-500 ring-1 ring-orange-500'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-orange-400 mb-1" />
                  <span className="text-xs font-bold text-white">Orange Money</span>
                  <span className="text-[10px] text-slate-400">Orange RDC</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod('card')}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                    method === 'card'
                      ? 'bg-cyan-950/40 border-cyan-500 ring-1 ring-cyan-500'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-cyan-400 mb-1" />
                  <span className="text-xs font-bold text-white">Carte Bancaire</span>
                  <span className="text-[10px] text-slate-400">Visa / Master</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod('cash')}
                  className={`col-span-2 sm:col-span-2 p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all ${
                    method === 'cash'
                      ? 'bg-emerald-950/40 border-emerald-500 ring-1 ring-emerald-500'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-emerald-400 mb-1" />
                  <span className="text-xs font-bold text-white">Paiement au Guichet (Goma)</span>
                  <span className="text-[10px] text-slate-400">Espèces au centre PYE/GOMA-AFIA BORA AV.MUKALAYI ENTREE IDJWI BUSINESS</span>
                </button>
              </div>
            </div>

            {/* USSD Instruction box */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-cyan-800/40 text-xs space-y-1.5">
              <div className="flex items-center justify-between text-cyan-400 font-semibold text-[11px]">
                <span>{info.operator}</span>
                <span className="font-mono">{info.ussd}</span>
              </div>
              <p className="text-slate-300 text-xs font-medium">{info.merchant}</p>
              <p className="text-slate-400 text-[11px] leading-relaxed">{info.steps}</p>
            </div>

            {/* Inputs */}
            {method !== 'cash' ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Numéro de téléphone payeur
                  </label>
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    placeholder="+243 970 ..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Référence de la transaction (ID / SMS reçu) <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionRef}
                    onChange={e => setTransactionRef(e.target.value)}
                    placeholder="ex: MP261019.1432.A819 ou TX-99214"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white font-mono"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">
                    Le code de validation reçu par message après avoir confirmé votre PIN sur le téléphone.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                <p>
                  Un reçu de pré-inscription vous sera immédiatement attribué. Vous pourrez vous présenter à la caisse du centre PYE (Avenue du 20 Mai, Goma) pour finaliser le versement.
                </p>
              </div>
            )}

            {error && (
              <div className="p-2.5 rounded-lg bg-rose-950/60 border border-rose-800 text-rose-300 text-xs">
                {error}
              </div>
            )}

            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Transaction sécurisée cryptée
              </span>
              <span>Aucun frais caché</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2 text-sm"
            >
              <span>Valider le paiement ({pendingPaymentCourse.priceUSD} USD)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

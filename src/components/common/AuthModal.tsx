import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Mail,
  Lock,
  User as UserIcon,
  Phone,
  MapPin,
  BookOpen,
  Calendar,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CourseLevel, CourseFormat } from '../../types';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    setAuthModalOpen,
    authModalTab,
    setAuthModalTab,
    loginUser,
    loginAsRole,
    registerStudent,
    courses,
    users
  } = useApp();

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register form state
  const [fullName, setFullName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [phone, setPhone] = useState('+243 ');
  const [city, setCity] = useState('Goma');
  const [gender, setGender] = useState('Non spécifié');
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'c-design-graphique');
  const [itLevel, setItLevel] = useState<CourseLevel>('Débutant');
  const [preferredFormat, setPreferredFormat] = useState<CourseFormat>('Hybride');
  const [availability, setAvailability] = useState('Soir (16h - 18h)');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState('');

  if (!authModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail) {
      setLoginError('Veuillez entrer votre adresse e-mail.');
      return;
    }
    const success = loginUser(loginEmail);
    if (success) {
      setAuthModalOpen(false);
    } else {
      setLoginError('Aucun compte trouvé avec cet e-mail. Utilisez les boutons de connexion rapide ci-dessous ou créez un compte.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError('');
    setRegisterSuccess('');

    if (!fullName.trim()) {
      setRegisterError('Veuillez entrer votre nom complet.');
      return;
    }
    if (!registerEmail.trim() || !registerEmail.includes('@')) {
      setRegisterError('Veuillez entrer une adresse e-mail valide.');
      return;
    }
    if (!phone.trim() || phone.length < 8) {
      setRegisterError('Veuillez entrer un numéro de téléphone valide.');
      return;
    }
    if (registerPassword.length < 4) {
      setRegisterError('Le mot de passe doit comporter au moins 4 caractères.');
      return;
    }
    if (registerPassword !== confirmPassword) {
      setRegisterError('Les mots de passe ne correspondent pas.');
      return;
    }

    const res = registerStudent({
      fullName,
      email: registerEmail,
      phone,
      city,
      gender,
      courseId: selectedCourseId,
      itLevel,
      preferredFormat,
      availability,
      password: registerPassword
    });

    if (res.success) {
      setRegisterSuccess(res.message);
      setTimeout(() => {
        setAuthModalOpen(false);
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-cyan-400">PYE</span> – COMPUTER SCIENCE
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {authModalTab === 'login'
                ? 'Accédez à votre espace d\'apprentissage sécurisé'
                : 'Inscrivez-vous en ligne sans vous déplacer'}
            </p>
          </div>
          <button
            onClick={() => setAuthModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="grid grid-cols-2 p-1.5 mx-6 mt-4 bg-slate-950/80 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => {
              setAuthModalTab('login');
              setLoginError('');
            }}
            className={`py-2 rounded-lg transition-all ${
              authModalTab === 'login'
                ? 'bg-cyan-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Se Connecter
          </button>
          <button
            onClick={() => {
              setAuthModalTab('register');
              setRegisterError('');
            }}
            className={`py-2 rounded-lg transition-all ${
              authModalTab === 'register'
                ? 'bg-cyan-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            S'Inscrire en Ligne
          </button>
        </div>

        {/* Body content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {authModalTab === 'login' ? (
            /* LOGIN TAB */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginError && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{loginError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Adresse e-mail
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    placeholder="ex: student@pye-cs.cd"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Mot de passe
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2 text-sm"
              >
                <span>Se connecter</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* One-click quick demo logins */}
              <div className="pt-4 border-t border-slate-800">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Accès Démo 1-Clic :</span>
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const student = users.find(u => u.role === 'student');
                      if (student) {
                        loginAsRole('student');
                        setAuthModalOpen(false);
                      } else {
                        setAuthModalTab('register');
                      }
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-cyan-950/60 border border-slate-700 hover:border-cyan-600 text-left transition"
                  >
                    <p className="text-xs font-bold text-cyan-300">Étudiant</p>
                    <p className="text-[10px] text-slate-400">
                      {users.some(u => u.role === 'student') ? 'Compte Étudiant' : '0 inscrit (Créer)'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      loginAsRole('trainer');
                      setAuthModalOpen(false);
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-purple-950/60 border border-slate-700 hover:border-purple-600 text-left transition"
                  >
                    <p className="text-xs font-bold text-purple-300">Formateur</p>
                    <p className="text-[10px] text-slate-400">Benjamin B.</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      loginAsRole('admin');
                      setAuthModalOpen(false);
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-600 text-left transition"
                  >
                    <p className="text-xs font-bold text-rose-300">Admin</p>
                    <p className="text-[10px] text-slate-400">Alain M.</p>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* REGISTER TAB */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              {registerError && (
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{registerError}</span>
                </div>
              )}

              {registerSuccess && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{registerSuccess}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nom complet <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="ex: Jean-Luc Kasereka"
                    className="w-full pl-10 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Adresse e-mail <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={registerEmail}
                      onChange={e => setRegisterEmail(e.target.value)}
                      placeholder="votre.email@domain.com"
                      className="w-full pl-10 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Téléphone (RDC) <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+243 970 000 000"
                      className="w-full pl-10 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Ville / Quartier à Goma <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      placeholder="ex: Goma (Himbi, Kyeshero...)"
                      className="w-full pl-10 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Genre (Optionnel)
                  </label>
                  <select
                    value={gender}
                    onChange={e => setGender(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Non spécifié">Non spécifié</option>
                    <option value="Masculin">Masculin</option>
                    <option value="Féminin">Féminin</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Formation choisie <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
                  <select
                    value={selectedCourseId}
                    onChange={e => setSelectedCourseId(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400 truncate"
                  >
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>
                        {course.title} ({course.priceUSD}$)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Niveau IT</label>
                  <select
                    value={itLevel}
                    onChange={e => setItLevel(e.target.value as any)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                  >
                    <option value="Débutant">Débutant</option>
                    <option value="Intermédiaire">Intermédiaire</option>
                    <option value="Avancé">Avancé</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Mode de cours</label>
                  <select
                    value={preferredFormat}
                    onChange={e => setPreferredFormat(e.target.value as any)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                  >
                    <option value="Hybride">Hybride</option>
                    <option value="Présentiel">Présentiel</option>
                    <option value="En ligne">En ligne</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Disponibilité</label>
                  <select
                    value={availability}
                    onChange={e => setAvailability(e.target.value)}
                    className="w-full px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                  >
                    <option value="Matin (09h - 12h)">Matin</option>
                    <option value="Après-midi (13h - 16h)">Après-midi</option>
                    <option value="Soir (16h - 18h)">Soir</option>
                    <option value="Week-end">Week-end</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Créer un mot de passe <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    value={registerPassword}
                    onChange={e => setRegisterPassword(e.target.value)}
                    placeholder="Min 4 caractères"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Confirmer le mot de passe <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Confirmer"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:brightness-110 shadow-lg shadow-cyan-500/20 transition flex items-center justify-center gap-2 text-sm"
              >
                <span>Confirmer mon inscription & Accéder au cours</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

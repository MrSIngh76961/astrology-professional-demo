import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Eye,
  EyeOff,
  FileText,
  Lock,
  Mail,
  MoonStar,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { ToastContainer } from '../../components/ui/ToastContainer';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, settings, notify } = useWorkspace();

  const [email, setEmail] = useState(settings.email || 'practice@astrologypro.demo');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your workspace password.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      login(email);
      setLoading(false);
      navigate('/dashboard', { replace: true });
    }, 450);
  };

  const handleDemoAccess = () => {
    setLoading(true);
    setTimeout(() => {
      login('practice@astrologypro.demo');
      setLoading(false);
      navigate('/dashboard', { replace: true });
    }, 300);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#070b14] text-[#edf2fb] flex items-center justify-center p-4 sm:p-8">
      {/* Full-bleed Celestial Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: "url('/celestial-login-bg.jpg')" }}
      />

      {/* Layered Midnight Navy & Gold Vignette Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#060a14]/90 via-[#090d18]/75 to-[#060913]/92" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_25%,rgba(216,173,104,0.14)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_75%,rgba(107,213,195,0.08)_0%,transparent_45%)]" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-fade-up">
        {/* Left Editorial / Brand Showcase */}
        <div className="lg:col-span-6 space-y-7 text-left">
          {/* Brand Badge */}
          <div className="inline-flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f2d39a] to-[#a8793c] grid place-items-center text-[#171521] text-2xl font-bold shadow-[0_10px_30px_rgba(216,173,104,0.3)]">
              ✧
            </div>
            <div>
              <div className="font-heading text-base font-extrabold tracking-[0.14em] text-[#edf2fb]">
                ASTROLOGY PRO
              </div>
              <div className="text-[11px] tracking-[0.2em] text-[#d8ad68] uppercase mt-0.5">
                Celestial Workspace
              </div>
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8ad68]/30 bg-[#d8ad68]/10 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#f0d39b] uppercase">
              <Sparkles className="w-3 h-3" />
              Professional Astrologer Edition
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] text-[#edf2fb]">
              Precision charts, classical Jaimini &amp; predictive insight.
            </h1>
            <p className="text-sm text-[#aebbd0] leading-relaxed max-w-lg">
              Sign in to access your client birth dossiers, Chara Karaka &amp; Dasha workspaces, and consultation-ready report builder.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="rounded-2xl border border-white/10 bg-[#0d1525]/70 backdrop-blur-md p-3.5">
              <MoonStar className="w-4 h-4 text-[#f0d39b] mb-2" />
              <div className="text-xs font-bold text-[#edf2fb]">Jaimini Suite</div>
              <div className="text-[11px] text-[#91a0b8] mt-0.5">
                Karakas, Arudha &amp; Dashas
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0d1525]/70 backdrop-blur-md p-3.5">
              <Compass className="w-4 h-4 text-[#6bd5c3] mb-2" />
              <div className="text-xs font-bold text-[#edf2fb]">Predictive Desk</div>
              <div className="text-[11px] text-[#91a0b8] mt-0.5">
                14 life-theme modules
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0d1525]/70 backdrop-blur-md p-3.5">
              <FileText className="w-4 h-4 text-[#86a9ff] mb-2" />
              <div className="text-xs font-bold text-[#edf2fb]">Client Dossiers</div>
              <div className="text-[11px] text-[#91a0b8] mt-0.5">
                Print &amp; PDF-ready reports
              </div>
            </div>
          </div>
        </div>

        {/* Right Glassmorphic Login Card */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-3xl border border-[#d8ad68]/25 bg-[#0e1728]/82 backdrop-blur-2xl p-7 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            <div className="mb-6">
              <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1.5">
                WORKSPACE SIGN IN
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#edf2fb]">
                Welcome back, Acharya
              </h2>
              <p className="text-xs text-[#91a0b8] mt-1">
                Enter your credentials or use one-click demo access below.
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <label className="block space-y-1.5">
                <span className="text-[11px] font-medium text-[#b5c2d6]">
                  Astrologer Email
                </span>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#09101d]/90 px-3.5 py-2.5 focus-within:border-[#d8ad68]/70 transition-colors">
                  <Mail className="w-4 h-4 text-[#7c8ca6] shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="practice@astrologypro.demo"
                    className="w-full bg-transparent text-xs text-[#edf2fb] placeholder:text-[#5c6c85] outline-none"
                  />
                </div>
              </label>

              {/* Password */}
              <label className="block space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-[#b5c2d6]">
                    Password
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      notify('Password reset link preview sent (frontend demo)', 'info')
                    }
                    className="text-[11px] text-[#d8ad68] hover:text-[#f0d39b] transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#09101d]/90 px-3.5 py-2.5 focus-within:border-[#d8ad68]/70 transition-colors">
                  <Lock className="w-4 h-4 text-[#7c8ca6] shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-transparent text-xs text-[#edf2fb] placeholder:text-[#5c6c85] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="text-[#7c8ca6] hover:text-[#edf2fb] transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </label>

              {/* Remember me */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2 text-xs text-[#aab7cb] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-[#d8ad68] rounded"
                  />
                  <span>Keep session active on this device</span>
                </label>
              </div>

              {/* Primary CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f0d39b] via-[#dfb56f] to-[#c5934c] py-3 text-xs font-bold text-[#171521] shadow-[0_10px_28px_rgba(216,173,104,0.28)] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(216,173,104,0.38)] disabled:opacity-60 transition-all"
              >
                {loading ? 'Entering Celestial Workspace…' : 'Sign In to Workspace'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[10px] uppercase tracking-widest text-[#6e7e98]">
                Demo Mode
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* One-Click Demo Access */}
            <button
              type="button"
              onClick={handleDemoAccess}
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#d8ad68]/30 bg-[#d8ad68]/10 py-2.5 text-xs font-semibold text-[#f0d39b] hover:bg-[#d8ad68]/20 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              One-Click Demo Astrologer Access
            </button>

            <p className="mt-5 text-center text-[10px] leading-relaxed text-[#7888a3]">
              Frontend UI prototype · Local browser session only. No backend authentication API is connected.
            </p>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

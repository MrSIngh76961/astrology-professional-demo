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

const STAR_NODES = [
  { top: '12%', left: '8%', size: 2, delay: '0s', duration: '4.5s' },
  { top: '22%', left: '34%', size: 1.5, delay: '1.2s', duration: '5.5s' },
  { top: '14%', left: '62%', size: 2.5, delay: '0.6s', duration: '4.8s' },
  { top: '38%', left: '16%', size: 1.5, delay: '2.1s', duration: '6s' },
  { top: '28%', left: '88%', size: 2, delay: '1.6s', duration: '5.2s' },
  { top: '68%', left: '46%', size: 2, delay: '0.9s', duration: '5.8s' },
  { top: '78%', left: '12%', size: 1.5, delay: '2.6s', duration: '4.9s' },
  { top: '82%', left: '91%', size: 2, delay: '1.9s', duration: '5.4s' },
];

const FEATURE_CARDS = [
  {
    title: 'Jaimini Suite',
    subtitle: 'Karakas, Arudha & Dashas',
    icon: MoonStar,
    accent: 'text-[#f0d39b]',
    glow: 'group-hover:shadow-[0_12px_32px_rgba(216,173,104,0.16)]',
  },
  {
    title: 'Predictive Desk',
    subtitle: '14 life-theme modules',
    icon: Compass,
    accent: 'text-[#78decb]',
    glow: 'group-hover:shadow-[0_12px_32px_rgba(107,213,195,0.14)]',
  },
  {
    title: 'Client Dossiers',
    subtitle: 'Print & PDF-ready reports',
    icon: FileText,
    accent: 'text-[#9ab6ff]',
    glow: 'group-hover:shadow-[0_12px_32px_rgba(134,169,255,0.14)]',
  },
];

export function LoginPage() {
  const navigate = useNavigate();
  const { login, settings, notify } = useWorkspace();

  const [email, setEmail] = useState(settings.email || 'practice@astrologypro.demo');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bgLoaded, setBgLoaded] = useState(false);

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
    <div className="relative min-h-screen w-full overflow-x-hidden overflow-y-auto bg-[#060914] text-[#edf2fb] flex items-center justify-center px-4 py-8 sm:px-8 lg:px-12">
      {/* 1. Full-Screen Cosmic Background Image + Readability Overlays */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {/* Base cosmic gradient fallback while image decodes */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,#241b44_0%,#0c1328_45%,#050814_100%)]" />

        {/* High-res user background image */}
        <img
          src="/images/login%20BG.png"
          alt=""
          fetchPriority="high"
          decoding="async"
          onLoad={() => setBgLoaded(true)}
          className={`h-full w-full object-cover object-center scale-[1.02] transition-opacity duration-700 ${
            bgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Midnight Navy & Cosmic Purple readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/92 via-[#090e22]/70 to-[#060916]/88" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050814]/90 via-transparent to-[#070a18]/70" />

        {/* Soft ambient celestial glows */}
        <div className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#d8ad68]/[0.10] blur-[120px]" />
        <div className="absolute right-0 top-10 h-[380px] w-[380px] rounded-full bg-[#6d4aff]/[0.11] blur-[130px]" />
        <div className="absolute right-1/4 bottom-0 h-[320px] w-[320px] rounded-full bg-[#d8ad68]/[0.08] blur-[110px]" />

        {/* Delicate celestial geometry / zodiac ring accent */}
        <svg
          viewBox="0 0 600 600"
          className="animate-orbit-slow absolute -right-28 -top-24 w-[520px] h-[520px] opacity-[0.14] text-[#f0d39b]"
          fill="none"
        >
          <circle cx="300" cy="300" r="260" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
          <circle cx="300" cy="300" r="215" stroke="currentColor" strokeWidth="0.6" />
          <circle cx="300" cy="300" r="148" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 8" />
          <polygon
            points="300,45 520,425 80,425"
            stroke="currentColor"
            strokeWidth="0.55"
            opacity="0.6"
          />
          <polygon
            points="300,555 80,175 520,175"
            stroke="currentColor"
            strokeWidth="0.55"
            opacity="0.6"
          />
        </svg>

        {/* Subtle twinkling distant stars */}
        {STAR_NODES.map((star, idx) => (
          <span
            key={idx}
            className="animate-twinkle absolute rounded-full bg-[#f5deb1] shadow-[0_0_8px_rgba(240,211,155,0.85)]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size * 2}px`,
              height: `${star.size * 2}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Main Two-Column Responsive Container */}
      <main className="relative z-10 w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-fade-up">
        {/* 2. LEFT HERO SECTION */}
        <section className="lg:col-span-7 space-y-6 sm:space-y-7 text-left">
          {/* Premium Astrology Pro Logo */}
          <div className="inline-flex items-center gap-3.5">
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f6dfb0] via-[#d8ad68] to-[#9d6e32] grid place-items-center text-[#16131f] shadow-[0_10px_32px_rgba(216,173,104,0.34)] ring-1 ring-[#f7e5bc]/40">
              <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.4" opacity="0.45" />
                <path
                  d="M16 4L18.4 13.6L28 16L18.4 18.4L16 28L13.6 18.4L4 16L13.6 13.6L16 4Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div>
              <div className="font-heading text-base font-extrabold tracking-[0.16em] text-[#f5f7fc]">
                ASTROLOGY PRO
              </div>
              <div className="text-[11px] font-medium tracking-[0.22em] text-[#e0b978] uppercase mt-0.5">
                Celestial Workspace
              </div>
            </div>
          </div>

          {/* Edition Badge & Hero Heading */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8ad68]/35 bg-[#11172b]/70 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-bold tracking-[0.2em] text-[#f0d39b] uppercase shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
              <Sparkles className="w-3.5 h-3.5 text-[#e6be7a]" />
              Professional Astrologer Edition
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.01em] leading-[1.08] text-[#f6f8fd] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              Precision Charts,{' '}
              <span className="italic text-[#f0d39b]">Jaimini</span> &amp; Predictive Insight.
            </h1>

            <p className="text-sm sm:text-[15px] text-[#c1cde0] leading-relaxed max-w-xl">
              Enter a serene, studio-grade astrological desk uniting client birth dossiers, Chara Karaka &amp; Dasha timelines, and bespoke consultation reports.
            </p>
          </div>

          {/* Three Feature Cards (visible cleanly on tablet/desktop, compact on mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`group rounded-2xl border border-[#d8ad68]/18 bg-[#0b1122]/65 backdrop-blur-xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d8ad68]/45 hover:bg-[#101830]/75 ${card.glow}`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/10 grid place-items-center transition-colors group-hover:border-[#d8ad68]/35">
                      <Icon className={`w-4 h-4 ${card.accent}`} />
                    </span>
                    <span className="text-[10px] text-[#d8ad68]/60 group-hover:text-[#f0d39b] transition-colors">
                      ✦
                    </span>
                  </div>
                  <div className="font-heading text-xs font-bold text-[#f3f6fc]">
                    {card.title}
                  </div>
                  <div className="text-[11px] text-[#9fb0ca] mt-0.5 leading-snug">
                    {card.subtitle}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. RIGHT GLASSMORPHIC LOGIN PANEL */}
        <section className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[430px] rounded-3xl border border-[#d8ad68]/32 bg-[#0a1021]/72 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_28px_90px_rgba(0,0,0,0.72),0_0_50px_rgba(216,173,104,0.08)]">
            {/* Subtle top champagne-gold hairline sheen */}
            <div
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#f0d39b]/65 to-transparent"
              aria-hidden="true"
            />

            <div className="mb-6">
              <div className="text-[10px] font-bold tracking-[0.22em] text-[#d8ad68] uppercase mb-1.5">
                WORKSPACE SIGN IN
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f6f8fd]">
                Welcome back, Acharya
              </h2>
              <p className="text-xs text-[#9fb0ca] mt-1">
                Sign in with your studio credentials or launch instant demo access.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-4 rounded-xl border border-rose-400/40 bg-rose-500/12 px-3.5 py-2.5 text-xs text-rose-200"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Email Input */}
              <div className="space-y-1.5">
                <label
                  htmlFor="login-email"
                  className="block text-[11px] font-semibold tracking-wide text-[#c3cfe2]"
                >
                  Astrologer Email
                </label>
                <div className="group flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#070c19]/85 px-3.5 py-2.5 transition-all duration-200 focus-within:border-[#d8ad68]/80 focus-within:bg-[#091022] focus-within:shadow-[0_0_0_3px_rgba(216,173,104,0.14)]">
                  <Mail className="w-4 h-4 text-[#7c8ca6] group-focus-within:text-[#f0d39b] transition-colors shrink-0" />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="practice@astrologypro.demo"
                    className="w-full bg-transparent text-xs text-[#edf2fb] placeholder:text-[#5c6c85] outline-none"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="block text-[11px] font-semibold tracking-wide text-[#c3cfe2]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      notify('Password reset link preview sent (frontend demo)', 'info')
                    }
                    className="rounded text-[11px] font-medium text-[#d8ad68] hover:text-[#f0d39b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8ad68]/60 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="group flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#070c19]/85 px-3.5 py-2.5 transition-all duration-200 focus-within:border-[#d8ad68]/80 focus-within:bg-[#091022] focus-within:shadow-[0_0_0_3px_rgba(216,173,104,0.14)]">
                  <Lock className="w-4 h-4 text-[#7c8ca6] group-focus-within:text-[#f0d39b] transition-colors shrink-0" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-transparent text-xs text-[#edf2fb] placeholder:text-[#5c6c85] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="rounded-md p-0.5 text-[#7c8ca6] hover:text-[#f0d39b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8ad68]/60 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Session Checkbox */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2.5 text-xs text-[#b5c2d6] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-[#d8ad68] focus-visible:ring-2 focus-visible:ring-[#d8ad68]/60"
                  />
                  <span>Keep session active on this device</span>
                </label>
              </div>

              {/* Primary Gold Gradient Sign-In Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#f4dbb0] via-[#deb36d] to-[#c18d45] py-3 text-xs font-extrabold tracking-wide text-[#16131f] shadow-[0_10px_28px_rgba(216,173,104,0.32)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(216,173,104,0.46)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f0d39b] disabled:opacity-60 transition-all duration-200"
              >
                {loading ? 'Entering Celestial Workspace…' : 'Sign In to Workspace'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7c8ca6]">
                Demo Mode
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
            </div>

            {/* One-Click Demo Access */}
            <button
              type="button"
              onClick={handleDemoAccess}
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#d8ad68]/35 bg-[#d8ad68]/[0.09] py-2.5 text-xs font-semibold text-[#f0d39b] hover:bg-[#d8ad68]/20 hover:border-[#d8ad68]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d8ad68]/60 transition-all duration-200"
            >
              <ShieldCheck className="w-4 h-4" />
              One-Click Demo Astrologer Access
            </button>

            {/* Prototype Disclaimer */}
            <p className="mt-5 text-center text-[10px] leading-relaxed text-[#8696b0]">
              Frontend UI prototype · Local browser session only. No backend authentication API is connected.
            </p>
          </div>
        </section>
      </main>

      <ToastContainer />
    </div>
  );
}

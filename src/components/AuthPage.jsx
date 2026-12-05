import { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Cpu,
  Headphones,
} from 'lucide-react';

const ASSET_PREFIX = 'https://www.figma.com/api/mcp/asset/474578e3-aaa1-4a7d-9aa5-44fe90f98de0';

export function AuthPage({ initialMode = 'login', redirectNotice = '', onAuthSuccess, onNavigate }) {
  const [mode, setMode] = useState(initialMode); // 'login' | 'signup' | 'reset' | 'otp'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpContext, setOtpContext] = useState('signup');
  const [newPassword, setNewPassword] = useState('');
  const [notice, setNotice] = useState(redirectNotice);

  const getRegisteredUsers = () => {
    try {
      return JSON.parse(localStorage.getItem('qbits_users') || '[]');
    } catch {
      return [];
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const users = getRegisteredUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found) {
      setNotice(`No account found for ${email}. Guest login is not allowed — please register first.`);
      setMode('signup');
      return;
    }
    if (found.password !== password) {
      setNotice('Incorrect password. Please try again or reset your password.');
      return;
    }
    onAuthSuccess?.(found);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const users = getRegisteredUsers();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      setNotice('This email is already registered. Please Sign In.');
      setMode('login');
      return;
    }
    setOtpContext('signup');
    setNotice('6-digit OTP sent to ' + email + ' (use 123456)');
    setMode('otp');
  };

  const handleReset = (e) => {
    e.preventDefault();
    const users = getRegisteredUsers();
    if (!users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      setNotice(`No registered account for ${email}. Please Sign Up first.`);
      setMode('signup');
      return;
    }
    setOtpContext('reset');
    setNotice('Reset OTP sent to ' + email + ' (use 123456)');
    setMode('otp');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.trim().length < 4) {
      setNotice('Please enter the 6-digit OTP (e.g. 123456)');
      return;
    }
    const users = getRegisteredUsers();
    if (otpContext === 'reset') {
      const updated = users.map((u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() ? { ...u, password: newPassword } : u
      );
      localStorage.setItem('qbits_users', JSON.stringify(updated));
      setNotice('Password reset successful! You can now sign in.');
      setMode('login');
      setOtp('');
      setNewPassword('');
    } else {
      const newUser = {
        name: name.trim() || 'Qbits User',
        email: email.trim(),
        phone: phone.trim() || '+880 1711-000000',
        password,
      };
      localStorage.setItem('qbits_users', JSON.stringify([...users, newUser]));
      onAuthSuccess?.(newUser);
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-[1140px] flex-1 items-center px-4 py-12 sm:px-8 text-white">
      <div className="liquid-glass grid w-full grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12">
        {/* Left Visual Brand Showcase */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(38,153,251,0.22),rgba(0,0,0,0.95)_70%)] p-10 lg:col-span-6 lg:flex">
          <div>
            <span className="inline-block rounded-full border border-[#2699fb]/40 bg-[#2699fb]/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#2699fb]">
              QBITS ID
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white">
              One Account for Every Qbits Device.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Track orders, activate 24-month official warranty, download drivers, and get priority engineering support.
            </p>
          </div>

          <div className="my-8 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-semibold text-white">Instant Order Tracking</p>
              <p className="mt-1 text-xs text-zinc-400">
                Follow your Mini PC or Laptop shipment from warehouse to doorstep in real time.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-semibold text-white">Auto-Registered Warranty</p>
              <p className="mt-1 text-xs text-zinc-400">
                Verify your serial number with your Qbits ID to activate 24-month official coverage.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-sm font-semibold text-white">Priority Engineering Support</p>
              <p className="mt-1 text-xs text-zinc-400">
                Open support tickets, download verified BIOS updates, and manage saved devices.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-xs text-zinc-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#2699fb]" />
              <span>2-Yr Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 shrink-0 text-[#2699fb]" />
              <span>Auto-Reg</span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="h-4 w-4 shrink-0 text-[#2699fb]" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
          {/* Top Mode Switcher */}
          {(mode === 'login' || mode === 'signup') && (
            <div className="mb-8 grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => {
                  setNotice('');
                  setMode('login');
                }}
                className={`rounded-full py-2 text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'login' ? 'bg-[#2699fb] text-white shadow' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setNotice('');
                  setMode('signup');
                }}
                className={`rounded-full py-2 text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'signup' ? 'bg-[#2699fb] text-white shadow' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {mode === 'login' && 'Sign in to Qbits'}
              {mode === 'signup' && 'Create your Qbits ID'}
              {mode === 'reset' && 'Reset Password'}
              {mode === 'otp' && 'Verify OTP'}
            </h1>
            <p className="mt-1.5 text-xs text-zinc-400">
              {mode === 'login' && 'Welcome back! Enter your credentials to continue.'}
              {mode === 'signup' && 'Register in seconds to unlock warranty & order tracking.'}
              {mode === 'reset' && 'Enter your email address to receive a 6-digit OTP.'}
              {mode === 'otp' && 'Enter the 6-digit verification code sent to your email.'}
            </p>
          </div>

          {notice && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#2699fb]/30 bg-[#2699fb]/10 px-3.5 py-2.5 text-xs text-[#7cc4ff]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white outline-none transition-colors focus:border-[#2699fb]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-zinc-400">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setNotice('');
                      setMode('reset');
                    }}
                    className="text-xs text-[#2699fb] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-10 text-sm text-white outline-none transition-colors focus:border-[#2699fb]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 transition-all hover:bg-[#1a85e0] active:scale-[0.99] cursor-pointer"
              >
                Sign In
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {mode === 'signup' && (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Raihan Khan"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-[#2699fb]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX"
                      className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-3 text-sm text-white outline-none focus:border-[#2699fb]"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-10 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2699fb]/25 transition-all hover:bg-[#1a85e0] cursor-pointer"
              >
                Send OTP &amp; Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {mode === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">Registered Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3.5 text-sm font-semibold text-white hover:bg-[#1a85e0] cursor-pointer"
              >
                Send Reset OTP
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className="w-full text-center text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                ← Back to Sign In
              </button>
            </form>
          )}

          {mode === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-400">6-Digit OTP Code</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 text-center text-lg font-bold tracking-[0.45em] text-white outline-none focus:border-[#2699fb]"
                />
              </div>
              {otpContext === 'reset' && (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-400">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-[#2699fb]"
                  />
                </div>
              )}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2699fb] py-3.5 text-sm font-semibold text-white hover:bg-[#1a85e0] cursor-pointer"
              >
                Verify &amp; Proceed
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className="w-full text-center text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                ← Back to Sign In
              </button>
            </form>
          )}

          <div className="mt-8 border-t border-white/10 pt-5 text-center">
            <button
              type="button"
              onClick={() => onNavigate?.('home')}
              className="text-xs text-zinc-500 hover:text-zinc-300 cursor-pointer"
            >
              ← Back to Qbits Home
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

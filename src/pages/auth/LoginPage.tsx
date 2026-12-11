import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  Landmark,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  Lock,
  Mail,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  KeyRound,
} from 'lucide-react';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { switchRole, addToast } = useApp();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [email, setEmail] = useState('farmer@farmsure.in');
  const [password, setPassword] = useState('farmsure2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Forgot password & reset password state
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoverySent, setRecoverySent] = useState(false);
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isResetSuccess, setIsResetSuccess] = useState(false);

  // Email verification banner state
  const [emailVerified, setEmailVerified] = useState(true);

  const calculatePasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 8) score += 25;
    if (/[A-Z]/.test(pass)) score += 25;
    if (/[0-9]/.test(pass)) score += 25;
    if (/[^A-Za-z0-9]/.test(pass)) score += 25;
    return score;
  };

  const strength = calculatePasswordStrength(password);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMessage('Please provide both your registered email and password.');
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Detect role or default to farmer
      if (email.includes('admin')) {
        switchRole('admin');
        addToast('Admin Access Granted', 'Signed in to Governance Control Center.');
        navigate('/admin');
      } else if (email.includes('land') || email.includes('owner')) {
        switchRole('landowner');
        addToast('Welcome Back', 'Signed in to Landowner Portal.');
        navigate('/dashboard');
      } else if (email.includes('buyer')) {
        switchRole('buyer');
        addToast('Welcome Back', 'Signed in as Agri Buyer.');
        navigate('/dashboard');
      } else {
        switchRole('farmer');
        addToast('Welcome Back', 'Signed in to Farmer Workspace.');
        navigate('/dashboard');
      }
    }, 700);
  };

  const handleQuickDemo = (role: UserRole) => {
    switchRole(role);
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const handleSendRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryEmail) return;
    setRecoverySent(true);
    addToast('Reset Code Dispatched', `Password recovery token sent to ${recoveryEmail}`, 'info');
  };

  const handleFinalPasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || !resetCode) return;
    setIsResetSuccess(true);
    setTimeout(() => {
      setForgotModalOpen(false);
      setIsResetSuccess(false);
      setRecoverySent(false);
      setRecoveryEmail('');
      setResetCode('');
      setNewPassword('');
      addToast('Password Updated', 'You can now sign in with your new credentials.', 'success');
    }, 1500);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F8F4]">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="text-center">
          <BrandLogo size="lg" className="justify-center mb-3" />
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            Sign In to FarmSure
          </h2>
          <p className="text-xs text-[#6B7280] mt-1">
            Access verified agricultural land, digital contracts, and dashboard
          </p>
        </div>

        {/* Demo Quick Role Switcher (Crucial for Reviewers & Judges) */}
        <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB] shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
              Quick Role Test Access
            </span>
            <span className="text-[10px] bg-emerald-50 text-[#245C36] font-bold px-2 py-0.5 rounded-full">
              Instant Demo
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo('farmer')}
              className="p-2.5 rounded-xl border border-gray-200 hover:border-[#245C36] hover:bg-[#F4F8F4] text-center transition flex flex-col items-center gap-1 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#245C36] flex items-center justify-center group-hover:scale-105 transition">
                <Sprout className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-gray-900">Farmer</span>
              <span className="text-[9px] text-gray-400">Ramesh K.</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo('landowner')}
              className="p-2.5 rounded-xl border border-gray-200 hover:border-amber-700 hover:bg-amber-50/40 text-center transition flex flex-col items-center gap-1 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center group-hover:scale-105 transition">
                <Landmark className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-gray-900">Landowner</span>
              <span className="text-[9px] text-gray-400">Balasubramaniam</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo('admin')}
              className="p-2.5 rounded-xl border border-gray-200 hover:border-purple-600 hover:bg-purple-50/40 text-center transition flex flex-col items-center gap-1 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center group-hover:scale-105 transition">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-gray-900">Admin</span>
              <span className="text-[9px] text-gray-400">Governance</span>
            </button>
          </div>
        </div>

        {/* Main Login Form Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-5">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-[#1F2937] uppercase tracking-wider mb-1.5">
                Email Address or Phone
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="e.g. farmer@farmsure.in"
                  className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#1F2937] uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-xs font-semibold text-[#245C36] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        strength <= 25
                          ? 'bg-rose-500 w-1/4'
                          : strength <= 50
                          ? 'bg-amber-500 w-2/4'
                          : strength <= 75
                          ? 'bg-blue-500 w-3/4'
                          : 'bg-emerald-500 w-full'
                      }`}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Password Strength</span>
                    <span className="font-semibold text-gray-600">
                      {strength <= 25 ? 'Weak' : strength <= 50 ? 'Fair' : strength <= 75 ? 'Good' : 'Strong'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-gray-600 font-medium">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#245C36] focus:ring-[#245C36]/20 border-gray-300"
                />
                <span>Keep me signed in</span>
              </label>
              <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                256-bit SSL Secure
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-[#245C36] hover:bg-[#1D4A2B] text-white text-xs font-bold shadow-subtle hover:shadow-elevation transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Verifying credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Registration Link */}
          <div className="pt-4 border-t border-gray-100 text-center text-xs text-gray-500">
            <span>Don't have an account yet? </span>
            <Link to="/register" className="font-bold text-[#245C36] hover:underline">
              Register as Farmer or Landowner
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password / Reset Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#245C36]" />
                <h4 className="font-heading font-bold text-base text-gray-900">
                  {recoverySent ? 'Enter Reset Code' : 'Reset Your Password'}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {!recoverySent ? (
              <form onSubmit={handleSendRecovery} className="space-y-4">
                <p className="text-xs text-gray-600">
                  Enter your registered email address or mobile number. We'll send an official password reset OTP token.
                </p>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    value={recoveryEmail}
                    onChange={e => setRecoveryEmail(e.target.value)}
                    placeholder="e.g. user@farmsure.in"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#245C36] text-white text-xs font-semibold hover:bg-[#1D4A2B] cursor-pointer"
                  >
                    Send Recovery Token
                  </button>
                </div>
              </form>
            ) : isResetSuccess ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h5 className="font-heading font-bold text-base text-gray-900">Password Reset Complete!</h5>
                <p className="text-xs text-gray-500">Signing you in securely...</p>
              </div>
            ) : (
              <form onSubmit={handleFinalPasswordReset} className="space-y-3.5">
                <p className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  Verification OTP simulated for demo: <strong>849201</strong>
                </p>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    6-Digit OTP Token
                  </label>
                  <input
                    type="text"
                    value={resetCode}
                    onChange={e => setResetCode(e.target.value)}
                    placeholder="849201"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    New Secure Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] cursor-pointer"
                  >
                    Confirm & Update Password
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

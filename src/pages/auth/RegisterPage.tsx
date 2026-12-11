import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  Landmark,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  FileText,
  MapPin,
  Lock,
  Phone,
  Mail,
  User,
} from 'lucide-react';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';

export const RegisterPage: React.FC = () => {
  const { switchRole, addToast } = useApp();
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Selected Role: strictly Farmer or Landowner (Admin is forbidden through public signup)
  const [role, setRole] = useState<'farmer' | 'landowner'>('farmer');
  const [step, setStep] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Step 1: Basic & Credentials
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Step 2: Location & Identification
  const [state, setState] = useState('Tamil Nadu');
  const [district, setDistrict] = useState('Coimbatore');
  const [taluk, setTaluk] = useState('Pollachi');
  const [aadhaarNumber, setAadhaarNumber] = useState('');

  // Step 3: Role Specific
  // Farmer
  const [farmingExperienceYears, setFarmingExperienceYears] = useState('8');
  const [currentLeaseStatus, setCurrentLeaseStatus] = useState('Seeking 5-10 acres for organic vegetables');
  const [primaryCrops, setPrimaryCrops] = useState('Tomato, Chili, Turmeric');

  // Landowner
  const [totalLandAcre, setTotalLandAcre] = useState('12');
  const [surveyNumber, setSurveyNumber] = useState('142/3B');
  const [waterFacility, setWaterFacility] = useState('Borewell 24/7');

  // Step 4: Verification & Consent
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [digitalConsentAccepted, setDigitalConsentAccepted] = useState(true);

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

  const handleNext = () => {
    if (step === 1) {
      if (!fullName.trim() || !email.trim() || !phone.trim() || !password) {
        alert('Please fill out all contact and credential fields.');
        return;
      }
      if (password.length < 6) {
        alert('Password must be at least 6 characters.');
        return;
      }
    }
    if (step === 2) {
      if (!district.trim() || !taluk.trim()) {
        alert('Please fill out district and taluk details.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted || !digitalConsentAccepted) {
      alert('Please agree to the platform terms and digital consent agreement.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      switchRole(role);
      addToast(
        'Account Registered Successfully',
        `Welcome to FarmSure, ${fullName}! Your ${role === 'farmer' ? 'Farmer' : 'Landowner'} workspace is ready.`,
        'success'
      );
      navigate('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F7F8F4]">
      <div className="max-w-2xl w-full space-y-6">
        {/* Header */}
        <div className="text-center">
          <BrandLogo size="lg" className="justify-center mb-3" />
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
            Create your FarmSure Account
          </h2>
          <p className="text-xs text-[#6B7280] mt-1">
            Join India's verified agricultural land and contract farming network
          </p>
        </div>

        {/* Step Progress Tracker */}
        <div className="bg-white rounded-2xl p-4 border border-[#E5E7EB] shadow-subtle">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
            <span className={step >= 1 ? 'text-[#245C36] font-bold' : ''}>1. Role & Account</span>
            <span className={step >= 2 ? 'text-[#245C36] font-bold' : ''}>2. Location & KYC</span>
            <span className={step >= 3 ? 'text-[#245C36] font-bold' : ''}>
              {role === 'farmer' ? '3. Farming Profile' : '3. Land Holding'}
            </span>
            <span className={step >= 4 ? 'text-[#245C36] font-bold' : ''}>4. Verification</span>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-[#245C36] h-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Wizard Form Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-6">
          {/* STEP 1: ROLE SELECTION & CREDENTIALS */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#1F2937] uppercase tracking-wider mb-2">
                  Select Your Primary Role
                </label>
                <div className="grid grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setRole('farmer')}
                    className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      role === 'farmer'
                        ? 'border-[#245C36] bg-[#F4F8F4] ring-2 ring-[#245C36]/20'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#245C36] flex items-center justify-center mb-2">
                      <Sprout className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-[#1F2937]">Farmer / Cultivator</h4>
                      <p className="text-[11px] text-[#6B7280] mt-0.5">
                        Explore verified lands, submit lease proposals, and sign secure agreements.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('landowner')}
                    className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      role === 'landowner'
                        ? 'border-amber-700 bg-amber-50/40 ring-2 ring-amber-700/20'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-2">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-[#1F2937]">Landowner</h4>
                      <p className="text-[11px] text-[#6B7280] mt-0.5">
                        List agricultural land, protect title ownership, and receive verified bank rent.
                      </p>
                    </div>
                  </button>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 italic">
                  Note: Administrator accounts are strictly protected and cannot be created via public registration.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F2937] uppercase mb-1.5">
                    Full Name (As in Aadhaar)
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F2937] uppercase mb-1.5">
                    Mobile Number (With WhatsApp)
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3 pointer-events-none" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F2937] uppercase mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="e.g. ramesh@gmail.com"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1F2937] uppercase mb-1.5">
                    Create Secure Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full pl-9 pr-10 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {password && (
                    <div className="mt-2 space-y-1">
                      <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            strength <= 25 ? 'bg-rose-500 w-1/4' : strength <= 50 ? 'bg-amber-500 w-2/4' : 'bg-emerald-500 w-full'
                          }`}
                        />
                      </div>
                      <span className="text-[10px] text-gray-400">
                        Strength: {strength <= 25 ? 'Weak' : strength <= 50 ? 'Moderate' : 'Strong'}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: LOCATION & IDENTIFICATION */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-base text-gray-900">
                Geographic Location & Digital Identity
              </h3>
              <p className="text-xs text-gray-500">
                Helps match farmers and landowners within adjacent taluks and agricultural revenue divisions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">State</label>
                  <select
                    value={state}
                    onChange={e => setState(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                  >
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Punjab">Punjab</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">District</label>
                  <input
                    type="text"
                    value={district}
                    onChange={e => setDistrict(e.target.value)}
                    placeholder="e.g. Coimbatore, Erode, Thanjavur"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Taluk / Tehsil</label>
                  <input
                    type="text"
                    value={taluk}
                    onChange={e => setTaluk(e.target.value)}
                    placeholder="e.g. Pollachi, Dharapuram"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Aadhaar / Voter ID (Optional for signup)
                  </label>
                  <input
                    type="text"
                    value={aadhaarNumber}
                    onChange={e => setAadhaarNumber(e.target.value)}
                    placeholder="XXXX-XXXX-XXXX"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                  />
                  <span className="text-[10px] text-gray-400 mt-1 block">
                    Can be uploaded later for Verified Badge.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: ROLE DETAILS */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-base text-gray-900">
                {role === 'farmer' ? 'Agricultural & Cultivation Details' : 'Land Holding & Ownership Details'}
              </h3>

              {role === 'farmer' ? (
                <div className="space-y-4 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Farming Experience (Years)
                    </label>
                    <input
                      type="number"
                      value={farmingExperienceYears}
                      onChange={e => setFarmingExperienceYears(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Primary Crops Experienced With
                    </label>
                    <input
                      type="text"
                      value={primaryCrops}
                      onChange={e => setPrimaryCrops(e.target.value)}
                      placeholder="e.g. Cotton, Paddy, Tomato, Maize, Sugarcane"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Desired Lease Description
                    </label>
                    <textarea
                      value={currentLeaseStatus}
                      onChange={e => setCurrentLeaseStatus(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4 pt-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                        Total Acreage Available
                      </label>
                      <input
                        type="number"
                        value={totalLandAcre}
                        onChange={e => setTotalLandAcre(e.target.value)}
                        placeholder="e.g. 10"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                        Survey / Patta Reference
                      </label>
                      <input
                        type="text"
                        value={surveyNumber}
                        onChange={e => setSurveyNumber(e.target.value)}
                        placeholder="e.g. 142/3B"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Irrigation & Water Source
                    </label>
                    <select
                      value={waterFacility}
                      onChange={e => setWaterFacility(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20"
                    >
                      <option value="Borewell 24/7">Borewell 24/7 with Free Agriculture Power</option>
                      <option value="Canal Irrigation">Canal Irrigation (River basin)</option>
                      <option value="Open Well">Open Well with Solar Pump</option>
                      <option value="Rainfed">Rainfed / Semi-dry</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: VERIFICATION & STATUTORY CONSENT */}
          {step === 4 && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#245C36]" />
                  <h4 className="font-heading font-bold text-sm text-[#245C36]">
                    Account Verification Status: 85% Initialized
                  </h4>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  Upon completing registration, your profile enters the verification pipeline. You can browse lands or list parcels immediately.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <label className="flex items-start gap-2.5 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={e => setTermsAccepted(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded text-[#245C36] focus:ring-[#245C36]/20 border-gray-300"
                  />
                  <span>
                    I confirm that the submitted details are truthful, and I agree to the FarmSure Agricultural Terms of Service and Model Tenancy guidelines.
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={digitalConsentAccepted}
                    onChange={e => setDigitalConsentAccepted(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded text-[#245C36] focus:ring-[#245C36]/20 border-gray-300"
                  />
                  <span>
                    I acknowledge that digital consent and audit trail timestamps are recorded for platform compliance, and statutory stamp duty remains subject to state jurisdiction.
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Wizard Controls */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(prev => prev - 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Step</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRegister}
                disabled={isLoading}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Creating Profile...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Complete Registration</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Existing Account Footer Link */}
        <div className="text-center text-xs text-gray-500">
          <span>Already have an account? </span>
          <Link to="/login" className="font-bold text-[#245C36] hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
};

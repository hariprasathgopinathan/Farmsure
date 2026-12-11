import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  User,
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
  Star,
  CheckCircle2,
  Calendar,
  Sparkles,
  Building2,
  Sprout,
  Landmark,
  Edit2,
  RotateCcw,
  Camera,
  FolderLock,
  HelpCircle,
  PhoneCall,
  MessageSquare,
  FileText,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { RoleBadge } from '../../components/ui/RoleBadge';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { DocumentUpload, UploadedDoc } from '../../components/ui/DocumentUpload';

export const ProfilePage: React.FC = () => {
  const { currentUser, currentRole, switchRole, resetDemoData, updateUserProfile, addToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const tabParam = searchParams.get('tab') || 'profile';
  const [activeTab, setActiveTab] = useState<'profile' | 'documents' | 'help'>(
    tabParam === 'documents' ? 'documents' : tabParam === 'help' ? 'help' : 'profile'
  );

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [district, setDistrict] = useState(currentUser.location.district);
  const [state, setState] = useState(currentUser.location.state);

  // Documents vault state
  const [documents, setDocuments] = useState<UploadedDoc[]>([
    {
      id: 'doc-vault-1',
      name: 'Aadhaar_KYC_Verification.pdf',
      type: 'Aadhaar ID',
      size: '1.2 MB',
      uploadDate: '12 Jan 2024',
      previewUrl: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=1000&auto=format&fit=crop&q=80',
      status: 'Verified',
    },
    {
      id: 'doc-vault-2',
      name: 'Patta_Chitta_Revenue_Record.pdf',
      type: 'Patta / Chitta',
      size: '2.4 MB',
      uploadDate: '18 Mar 2024',
      previewUrl: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=1000&auto=format&fit=crop&q=80',
      status: 'Verified',
    },
  ]);

  const handleOpenEdit = () => {
    setName(currentUser.name);
    setAvatar(currentUser.avatar);
    setEmail(currentUser.email);
    setPhone(currentUser.phone);
    setDistrict(currentUser.location.district);
    setState(currentUser.location.state);
    setEditModalOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim() || currentUser.name,
      avatar: avatar.trim() || currentUser.avatar,
      email: email.trim() || currentUser.email,
      phone: phone.trim() || currentUser.phone,
      location: {
        district: district.trim() || currentUser.location.district,
        state: state.trim() || currentUser.location.state,
      },
    });
    setEditModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full border border-[#CFDFD1]">
            Account & Governance
          </span>
          <VerificationBadge status="Verified" size="sm" />
        </div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1F2937] tracking-tight">
          Participant Profile & Settings
        </h1>
        <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
          Verified agricultural credentials, statutory documents vault, and dedicated support.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
        <button
          onClick={() => {
            setActiveTab('profile');
            setSearchParams({ tab: 'profile' });
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'profile'
              ? 'bg-[#245C36] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Profile Overview</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('documents');
            setSearchParams({ tab: 'documents' });
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'documents'
              ? 'bg-[#245C36] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <FolderLock className="w-3.5 h-3.5" />
          <span>Documents Vault ({documents.length})</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('help');
            setSearchParams({ tab: 'help' });
          }}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'help'
              ? 'bg-[#245C36] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Help & Support</span>
        </button>
      </div>

      {/* TAB 1: PROFILE OVERVIEW */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-[#245C36]/20 shadow-subtle bg-gray-50"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-heading font-bold text-xl text-gray-900">{currentUser.name}</h2>
                    <RoleBadge role={currentRole} />
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {currentUser.location.district}, {currentUser.location.state}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-[#245C36] font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>UIDAI e-KYC Verified Account</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 shadow-subtle cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </div>

            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-gray-200 space-y-1">
                <span className="text-gray-400 font-semibold text-[10px] uppercase flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#245C36]" />
                  Registered Email
                </span>
                <p className="font-bold text-gray-900 truncate">{currentUser.email}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-gray-200 space-y-1">
                <span className="text-gray-400 font-semibold text-[10px] uppercase flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#245C36]" />
                  Direct Contact
                </span>
                <p className="font-bold text-gray-900">{currentUser.phone}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-gray-200 space-y-1">
                <span className="text-gray-400 font-semibold text-[10px] uppercase flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#245C36]" />
                  Revenue Circle
                </span>
                <p className="font-bold text-gray-900">{currentUser.location.district}, {currentUser.location.state}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DOCUMENTS VAULT */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-6">
          <div>
            <h3 className="font-heading font-bold text-lg text-[#1F2937]">Secure Statutory Documents Vault</h3>
            <p className="text-xs text-[#6B7280]">
              Encrypted storage for agricultural ownership deeds, Kisan Credit Card, Patta certificates, and Aadhaar identity scans.
            </p>
          </div>

          <DocumentUpload
            label="Upload Additional Agricultural Document"
            documents={documents}
            onUpload={doc => {
              setDocuments(prev => [...prev, doc]);
              addToast('Document Uploaded', `${doc.name} successfully added to your vault.`);
            }}
            onRemove={id => {
              setDocuments(prev => prev.filter(d => d.id !== id));
              addToast('Document Removed', 'File deleted from vault.', 'info');
            }}
          />
        </div>
      )}

      {/* TAB 3: HELP & SUPPORT */}
      {activeTab === 'help' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E7EB] shadow-card space-y-6">
            <div>
              <h3 className="font-heading font-bold text-lg text-[#1F2937]">Farmer & Landowner Support Desk</h3>
              <p className="text-xs text-[#6B7280]">
                24/7 dedicated support for leasing disputes, digital contract assistance, and agricultural advisory.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <PhoneCall className="w-6 h-6 text-[#245C36]" />
                <h4 className="font-heading font-bold text-sm text-gray-900">Kisan Call Center (Toll Free)</h4>
                <p className="text-xs text-emerald-900">1800 425 1920 (Mon - Sat, 8 AM - 8 PM)</p>
                <span className="text-[10px] text-gray-500 block">Available in Tamil, Hindi & English</span>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
                <MessageSquare className="w-6 h-6 text-blue-700" />
                <h4 className="font-heading font-bold text-sm text-gray-900">WhatsApp Agro Helpdesk</h4>
                <p className="text-xs text-blue-900">+91 94420 81920</p>
                <span className="text-[10px] text-gray-500 block">Instant photo diagnosis & lease help</span>
              </div>

              <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                <FileText className="w-6 h-6 text-amber-800" />
                <h4 className="font-heading font-bold text-sm text-gray-900">Model Tenancy Guide</h4>
                <p className="text-xs text-amber-900">Statutory leasing guidelines PDF</p>
                <span className="text-[10px] text-gray-500 block">Ministry of Agriculture compliant</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">Edit Profile Details</h4>
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">District</label>
                  <input
                    type="text"
                    value={district}
                    onChange={e => setDistrict(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">State</label>
                  <input
                    type="text"
                    value={state}
                    onChange={e => setState(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

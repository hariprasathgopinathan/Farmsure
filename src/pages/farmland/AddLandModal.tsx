import React, { useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  UploadCloud,
  MapPin,
  Layers,
  Droplets,
  Zap,
  ShieldCheck,
  FileText,
  Landmark,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DocumentUpload, UploadedDoc } from '../../components/ui/DocumentUpload';
import { VerificationBadge } from '../../components/ui/VerificationBadge';
import { formatINR } from '../../utils/formatters';

interface AddLandModalProps {
  isOpen?: boolean;
  onClose: () => void;
}

export const AddLandModal: React.FC<AddLandModalProps> = ({ onClose }) => {
  const { addLandListing, currentUser } = useApp();

  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Step 1: Basic Land Information
  const [title, setTitle] = useState('');
  const [areaAcre, setAreaAcre] = useState('12');
  const [proposedArrangement, setProposedArrangement] = useState<'Lease / Fixed Rent' | 'Crop Share' | 'Joint Farming'>(
    'Lease / Fixed Rent'
  );
  const [availableDurationYears, setAvailableDurationYears] = useState('3');

  // Step 2: Location and Map
  const [state, setState] = useState(currentUser.location.state || 'Tamil Nadu');
  const [district, setDistrict] = useState(currentUser.location.district || 'Coimbatore');
  const [taluk, setTaluk] = useState('Pollachi');
  const [village, setVillage] = useState('Anamalai Road');
  const [surveyNumber, setSurveyNumber] = useState('184/2A');

  // Step 3: Soil and Irrigation
  const [soilType, setSoilType] = useState<'Red Loamy' | 'Black Clay' | 'Alluvial' | 'Sandy Loam' | 'Laterite'>('Red Loamy');
  const [waterAvailability, setWaterAvailability] = useState<'Borewell 24/7' | 'Canal Irrigation' | 'Open Well' | 'Rainfed'>('Borewell 24/7');
  const [electricityAvailability, setElectricityAvailability] = useState(true);
  const [roadAccessibility, setRoadAccessibility] = useState<'Direct Highway Access' | 'Paved Village Road' | 'Tractor Path'>(
    'Direct Highway Access'
  );
  const [suitableCrops, setSuitableCrops] = useState('Cotton, Tomatoes, Groundnut, Maize, Pulses');

  // Step 4: Rental Price and Conditions
  const [expectedRentPerYear, setExpectedRentPerYear] = useState('32000');
  const [securityDepositMonths, setSecurityDepositMonths] = useState('3');
  const [specialTerms, setSpecialTerms] = useState(
    'Tenant farmer must maintain organic soil amendments and follow standard water conservation.'
  );

  // Step 5: Upload Ownership Documents
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDoc[]>([
    {
      id: 'doc-init-1',
      name: 'Patta_Chitta_Revenue_Record.pdf',
      type: 'Patta / Chitta',
      size: '1.8 MB',
      uploadDate: new Date().toLocaleDateString(),
      previewUrl: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=1000&auto=format&fit=crop&q=80',
      status: 'Pending Review',
    },
  ]);

  const handleNext = () => {
    if (step === 1) {
      if (!title.trim() || !areaAcre) {
        alert('Please provide listing title and land area.');
        return;
      }
    }
    if (step === 2) {
      if (!district.trim() || !taluk.trim() || !surveyNumber.trim()) {
        alert('Please complete location and survey number.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      addLandListing({
        title,
        location: {
          taluk,
          district,
          state,
        },
        areaAcre: Number(areaAcre),
        soilType,
        waterAvailability,
        electricityAvailability,
        roadAccessibility,
        suitableCrops: suitableCrops.split(',').map(s => s.trim()),
        expectedRentPerYear: Number(expectedRentPerYear),
        proposedArrangement,
        availableDurationYears: Number(availableDurationYears),
        description: `Premium ${areaAcre} Acre agricultural parcel in ${taluk}, ${district}. Featuring ${soilType} soil, ${waterAvailability}, and road access. ${specialTerms}`,
        imageUrl:
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80',
      });
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#245C36] bg-[#F4F8F4] px-2.5 py-0.5 rounded-full border border-[#CFDFD1]">
              Step {step} of 6 • Add Agricultural Land
            </span>
            <h3 className="font-heading font-bold text-xl text-gray-900 mt-1">
              List Agricultural Parcel for Cultivation
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 6-Step Visual Stepper */}
        <div className="grid grid-cols-6 gap-1 text-center text-[10px] font-bold">
          {[
            { n: 1, label: 'Basic Info' },
            { n: 2, label: 'Location' },
            { n: 3, label: 'Soil/Water' },
            { n: 4, label: 'Rent Terms' },
            { n: 5, label: 'Documents' },
            { n: 6, label: 'Review' },
          ].map(s => (
            <div
              key={s.n}
              className={`p-1.5 rounded-xl border transition-all ${
                s.n <= step
                  ? 'bg-[#245C36] text-white border-[#245C36]'
                  : 'bg-gray-50 text-gray-400 border-gray-200'
              }`}
            >
              <span>{s.n}. {s.label}</span>
            </div>
          ))}
        </div>

        {/* STEP 1: BASIC INFORMATION */}
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Step 1: Basic Land Information
            </h4>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                Listing Title
              </label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. 12 Acres Fertile Red Loamy Land with 24/7 Drip Irrigation"
                className="w-full px-3 py-2.5 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                  Total Area (Acres)
                </label>
                <input
                  type="number"
                  value={areaAcre}
                  onChange={e => setAreaAcre(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                  Arrangement Model
                </label>
                <select
                  value={proposedArrangement}
                  onChange={e => setProposedArrangement(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium bg-white"
                >
                  <option value="Lease / Fixed Rent">Fixed Rent Lease</option>
                  <option value="Crop Share">Crop Share (Harvest split)</option>
                  <option value="Joint Farming">Joint Farming Partnership</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                  Available Tenure (Yrs)
                </label>
                <input
                  type="number"
                  value={availableDurationYears}
                  onChange={e => setAvailableDurationYears(e.target.value)}
                  min="1"
                  max="15"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: LOCATION AND MAP */}
        {step === 2 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Step 2: Location and Survey Boundary
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">State</label>
                <input
                  type="text"
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">District</label>
                <input
                  type="text"
                  value={district}
                  onChange={e => setDistrict(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Taluk</label>
                <input
                  type="text"
                  value={taluk}
                  onChange={e => setTaluk(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                  Survey / Patta Number
                </label>
                <input
                  type="text"
                  value={surveyNumber}
                  onChange={e => setSurveyNumber(e.target.value)}
                  placeholder="e.g. 184/2A"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>
            </div>

            <div className="p-3 bg-gray-50 rounded-2xl border border-gray-200 text-xs text-gray-500 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#245C36] shrink-0" />
              <span>Survey number will be cross-checked with the district revenue registry before publishing.</span>
            </div>
          </div>
        )}

        {/* STEP 3: SOIL AND IRRIGATION */}
        {step === 3 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Step 3: Soil Profile & Irrigation Setup
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Soil Classification</label>
                <select
                  value={soilType}
                  onChange={e => setSoilType(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium bg-white"
                >
                  <option value="Red Loamy">Red Loamy</option>
                  <option value="Black Clay">Black Clay</option>
                  <option value="Alluvial">Alluvial</option>
                  <option value="Sandy Loam">Sandy Loam</option>
                  <option value="Laterite">Laterite</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Water Source</label>
                <select
                  value={waterAvailability}
                  onChange={e => setWaterAvailability(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium bg-white"
                >
                  <option value="Borewell 24/7">Borewell 24/7</option>
                  <option value="Canal Irrigation">Canal Irrigation</option>
                  <option value="Open Well">Open Well with Pump</option>
                  <option value="Rainfed">Rainfed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Road Access</label>
                <select
                  value={roadAccessibility}
                  onChange={e => setRoadAccessibility(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium bg-white"
                >
                  <option value="Direct Highway Access">Direct Highway Access</option>
                  <option value="Paved Village Road">Paved Village Road</option>
                  <option value="Tractor Path">Tractor / Farm Path</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">3-Phase Power</label>
                <select
                  value={electricityAvailability ? 'yes' : 'no'}
                  onChange={e => setElectricityAvailability(e.target.value === 'yes')}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium bg-white"
                >
                  <option value="yes">Available (Free Agri Power)</option>
                  <option value="no">Not Connected / Solar</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                Recommended Crops
              </label>
              <input
                type="text"
                value={suitableCrops}
                onChange={e => setSuitableCrops(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
              />
            </div>
          </div>
        )}

        {/* STEP 4: RENTAL PRICE AND CONDITIONS */}
        {step === 4 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Step 4: Rental Price & Lease Conditions
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                  Expected Rent (₹ / Acre / Year)
                </label>
                <input
                  type="number"
                  value={expectedRentPerYear}
                  onChange={e => setExpectedRentPerYear(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                  Security Deposit (Months)
                </label>
                <input
                  type="number"
                  value={securityDepositMonths}
                  onChange={e => setSecurityDepositMonths(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">
                Covenants & Special Lease Conditions
              </label>
              <textarea
                value={specialTerms}
                onChange={e => setSpecialTerms(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
              />
            </div>
          </div>
        )}

        {/* STEP 5: UPLOAD OWNERSHIP DOCUMENTS */}
        {step === 5 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Step 5: Upload Ownership Proof Documents
            </h4>
            <p className="text-xs text-gray-500">
              Mandatory for administrative approval. Attach scanned copy of Patta, 7/12 extract, or Title Deed.
            </p>

            <DocumentUpload
              label="Mandatory Ownership Documents"
              documents={uploadedDocs}
              onUpload={doc => setUploadedDocs(prev => [...prev, doc])}
              onRemove={id => setUploadedDocs(prev => prev.filter(d => d.id !== id))}
              required
            />
          </div>
        )}

        {/* STEP 6: REVIEW AND SUBMIT */}
        {step === 6 && (
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-base text-gray-900">
              Step 6: Review & Final Submission
            </h4>

            <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-gray-200 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Title:</span>
                <strong className="text-gray-900">{title}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Location:</span>
                <strong className="text-gray-900">{taluk}, {district}, {state} (Survey #{surveyNumber})</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Area:</span>
                <strong className="text-gray-900">{areaAcre} Acres ({proposedArrangement})</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Soil & Water:</span>
                <strong className="text-gray-900">{soilType} • {waterAvailability}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Quoted Rent:</span>
                <strong className="text-[#245C36] font-bold">{formatINR(Number(expectedRentPerYear))}/acre/yr</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Attached Documents:</span>
                <strong className="text-emerald-700">{uploadedDocs.length} files attached</strong>
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-1">
              <span className="font-bold block">Verification Workflow Policy</span>
              <p className="text-[11px] leading-relaxed">
                Upon submission, your listing will be marked as <strong>Pending Verification</strong>. Our verification officers will validate the attached Patta documents within 24 hours before making it live to farmers.
              </p>
            </div>
          </div>
        )}

        {/* Modal Controls */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(prev => prev - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 6 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer"
            >
              <span>Continue to Step {step + 1}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#245C36] text-white text-xs font-bold hover:bg-[#1D4A2B] shadow-subtle cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting to Admin Queue...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#8DBF69]" />
                  <span>Submit Listing for Verification</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

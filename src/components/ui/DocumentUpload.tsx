import React, { useState } from 'react';
import { UploadCloud, FileCheck, FileText, Trash2, Eye, ShieldCheck, AlertCircle } from 'lucide-react';

export interface UploadedDoc {
  id: string;
  name: string;
  type: string; // 'Patta / Chitta' | '7/12 Extract' | 'Encumbrance Certificate' | 'Aadhaar ID'
  size: string;
  uploadDate: string;
  previewUrl?: string;
  status: 'Verified' | 'Pending Review' | 'Flagged';
}

interface DocumentUploadProps {
  label: string;
  description?: string;
  documentTypes?: string[];
  documents: UploadedDoc[];
  onUpload: (doc: UploadedDoc) => void;
  onRemove: (id: string) => void;
  required?: boolean;
}

export const DocumentUpload: React.FC<DocumentUploadProps> = ({
  label,
  description = 'Upload clear scanned copy or PDF of legal ownership records (Max 15MB).',
  documentTypes = ['Patta / Chitta', '7/12 Extract / RTC', 'Encumbrance Certificate (EC)', 'Title Deed / Adangal'],
  documents,
  onUpload,
  onRemove,
  required = false,
}) => {
  const [selectedType, setSelectedType] = useState(documentTypes[0]);
  const [isDragging, setIsDragging] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<UploadedDoc | null>(null);

  const handleSimulatedUpload = (file?: File) => {
    const filename = file ? file.name : `${selectedType.replace(/[^a-zA-Z0-9]/g, '_')}_Official_Copy.pdf`;
    const docSize = file ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` : '2.4 MB';

    const newDoc: UploadedDoc = {
      id: `doc-${Date.now()}`,
      name: filename,
      type: selectedType,
      size: docSize,
      uploadDate: new Date().toLocaleDateString(),
      previewUrl: 'https://images.unsplash.com/photo-1568667256549-094345857637?w=1000&auto=format&fit=crop&q=80',
      status: 'Pending Review',
    };

    onUpload(newDoc);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-xs font-semibold text-[#1F2937] uppercase tracking-wider">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
          {description && <p className="text-xs text-[#6B7280] mt-0.5">{description}</p>}
        </div>

        {/* Doc type selector */}
        <select
          value={selectedType}
          onChange={e => setSelectedType(e.target.value)}
          className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white text-gray-700 focus:outline-hidden focus:ring-2 focus:ring-[#245C36]/20 font-medium"
        >
          {documentTypes.map(t => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Drag & Drop Area */}
      <div
        onDragOver={e => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={e => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          handleSimulatedUpload(file);
        }}
        className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
          isDragging
            ? 'border-[#245C36] bg-[#F4F8F4]'
            : 'border-gray-200 hover:border-[#245C36]/50 bg-gray-50/50'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-white shadow-subtle border border-gray-200 flex items-center justify-center text-[#245C36] mx-auto mb-3">
          <UploadCloud className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-[#1F2937]">
          Drag and drop your <span className="text-[#245C36] font-bold">{selectedType}</span> here
        </p>
        <p className="text-xs text-gray-400 mt-1">PDF, PNG, or JPEG accepted up to 15MB</p>

        <div className="mt-3.5">
          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-[#245C36] hover:bg-[#F4F8F4] text-xs font-semibold text-[#1F2937] transition shadow-subtle cursor-pointer">
            <input
              type="file"
              className="hidden"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={e => {
                const file = e.target.files?.[0];
                handleSimulatedUpload(file);
              }}
            />
            <span>Browse Document</span>
          </label>
        </div>
      </div>

      {/* Uploaded Documents List */}
      {documents.length > 0 && (
        <div className="space-y-2 mt-3">
          <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider block">
            Attached Verification Documents ({documents.length})
          </span>
          {documents.map(doc => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-3 rounded-xl bg-white border border-gray-200 shadow-subtle hover:border-gray-300 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-[#245C36] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-bold text-gray-900 truncate">{doc.name}</p>
                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium shrink-0">
                      {doc.type}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400">
                    {doc.size} • Uploaded {doc.uploadDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="p-1.5 rounded-lg text-gray-500 hover:text-[#245C36] hover:bg-emerald-50 transition cursor-pointer"
                  title="Preview Document"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(doc.id)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                  title="Remove Document"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Document Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#245C36]" />
                <div>
                  <h4 className="font-heading font-bold text-base text-gray-900">{previewDoc.name}</h4>
                  <span className="text-xs text-gray-500">{previewDoc.type}</span>
                </div>
              </div>
              <button
                onClick={() => setPreviewDoc(null)}
                className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="h-64 rounded-2xl bg-gray-100 border border-gray-200 overflow-hidden relative flex items-center justify-center">
              <img
                src={previewDoc.previewUrl}
                alt="Document Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs text-white px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Geotag & Survey Seal Authenticated</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-gray-500">Security Check: SHA-256 Hash Verified</span>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 bg-[#245C36] text-white rounded-xl text-xs font-semibold hover:bg-[#1D4A2B] transition cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


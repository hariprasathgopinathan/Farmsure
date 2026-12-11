import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { Sparkles, RotateCcw, ChevronDown, Check, UserCheck, ShieldAlert } from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const { currentRole, switchRole, resetDemoData, currentUser } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const roles: { id: UserRole; name: string; desc: string; sampleName: string }[] = [
    {
      id: 'farmer',
      name: 'Farmer View',
      desc: 'Crop listings, price negotiation, contract milestones & deliveries',
      sampleName: 'Murugan Selvam • Coimbatore',
    },
    {
      id: 'buyer',
      name: 'Agri Buyer View',
      desc: 'Sourcing requirements, matching engine, proposal counteroffers & payments',
      sampleName: 'Senthil Kumar • Madurai',
    },
    {
      id: 'landowner',
      name: 'Landowner View',
      desc: 'Agricultural land listings, lease requests, farming arrangements',
      sampleName: 'Krishnan Ramasamy • Salem',
    },
    {
      id: 'admin',
      name: 'Platform Admin',
      desc: 'Ecosystem oversight, contract dispute audits, verification queues',
      sampleName: 'Anandhan V • Chennai',
    },
  ];

  return (
    <div className="bg-forest text-white text-xs border-b border-forest-700/80 sticky top-0 z-40 px-4 py-1.5 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-semibold text-emerald-300 bg-forest-900/80 px-2 py-0.5 rounded-md border border-emerald-500/20">
            <Sparkles className="w-3 h-3" />
            <span>Interactive Demo</span>
          </span>
          <span className="hidden sm:inline text-stone-300">
            Simulated Agricultural Sandbox
          </span>
        </div>

        <div className="flex items-center gap-2 relative">
          <span className="text-stone-300 hidden md:inline">Current Persona:</span>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-forest-900/90 hover:bg-forest-900 border border-primary-500/30 px-2.5 py-1 rounded-lg text-white font-medium cursor-pointer transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>{currentUser.name}</span>
            <span className="text-emerald-400 capitalize font-mono text-[11px]">({currentRole})</span>
            <ChevronDown className="w-3.5 h-3.5 text-stone-300" />
          </button>

          {/* Role Dropdown */}
          {isOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-72 bg-white text-charcoal rounded-xl shadow-elevation border border-bordercolor p-2 z-50 animate-in fade-in"
              onClick={e => e.stopPropagation()}
            >
              <div className="px-2 py-1.5 border-b border-bordercolor mb-1">
                <p className="text-[11px] font-bold text-secondary uppercase tracking-wider">Switch Prototype Persona</p>
              </div>

              <div className="space-y-1">
                {roles.map(r => (
                  <button
                    key={r.id}
                    onClick={() => {
                      switchRole(r.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-2 rounded-lg flex items-start justify-between transition cursor-pointer ${
                      currentRole === r.id
                        ? 'bg-sage text-forest font-medium'
                        : 'hover:bg-offwhite text-charcoal'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold">{r.name}</p>
                      <p className="text-[11px] text-secondary">{r.sampleName}</p>
                    </div>
                    {currentRole === r.id && <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />}
                  </button>
                ))}
              </div>

              <div className="mt-2 pt-2 border-t border-bordercolor">
                <button
                  onClick={() => {
                    resetDemoData();
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-2 py-1.5 rounded-lg text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-1.5 font-medium transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Initial Sample State</span>
                </button>
              </div>
            </div>
          )}

          <button
            onClick={resetDemoData}
            title="Reset to default mock data"
            className="p-1 text-stone-300 hover:text-white rounded hover:bg-forest-900 transition cursor-pointer hidden lg:flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="text-[11px]">Reset Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};

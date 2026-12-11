import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  UserProfile,
  CropListing,
  BuyerRequirement,
  Contract,
  NegotiationProposal,
  DeliveryMilestone,
  LandListing,
  LandRequest,
  NotificationItem,
} from '../types';
import {
  MOCK_USERS,
  INITIAL_CROP_LISTINGS,
  INITIAL_BUYER_REQUIREMENTS,
  INITIAL_CONTRACTS,
  INITIAL_LAND_LISTINGS,
  INITIAL_LAND_REQUESTS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  currentRole: UserRole;
  currentUser: UserProfile;
  switchRole: (role: UserRole) => void;
  
  // Crop Listings
  cropListings: CropListing[];
  addCropListing: (listing: Omit<CropListing, 'id' | 'createdAt' | 'farmerId' | 'farmerName' | 'farmerLocation' | 'farmerRating' | 'farmerVerified'>) => void;
  
  // Buyer Requirements
  buyerRequirements: BuyerRequirement[];
  addBuyerRequirement: (req: Omit<BuyerRequirement, 'id' | 'postedDate' | 'buyerId' | 'buyerName' | 'buyerCompany' | 'buyerLocation'>) => void;
  updateRequirementStatus: (id: string, status: BuyerRequirement['status']) => void;
  
  // Contracts & Negotiation
  contracts: Contract[];
  createContract: (crop: CropListing, buyerReq?: BuyerRequirement, customPrice?: number, customQty?: number) => string;
  submitProposal: (contractId: string, offer: { unitPrice: number; quantity: number; deliveryTerms: string; paymentConditions: string; message: string }) => void;
  acceptProposal: (contractId: string, proposalId: string) => void;
  rejectProposal: (contractId: string, proposalId: string) => void;
  withdrawProposal: (contractId: string, proposalId: string) => void;
  updateContractMilestone: (contractId: string, milestoneId: string, confirmAsRole: 'farmer' | 'buyer', proofNote?: string) => void;
  recordPayment: (contractId: string, amount: number, notes?: string) => void;

  // Land Access
  landListings: LandListing[];
  addLandListing: (land: Omit<LandListing, 'id' | 'createdAt' | 'ownerId' | 'ownerName' | 'ownerPhone' | 'status' | 'verified'>) => void;
  landRequests: LandRequest[];
  submitLandRequest: (req: Omit<LandRequest, 'id' | 'submittedAt' | 'farmerId' | 'farmerName' | 'farmerLocation' | 'status'>) => void;
  updateLandRequestStatus: (id: string, status: LandRequest['status']) => void;

  // Notifications
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Toast feedback
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;

  // Profile Management
  updateUserProfile: (updates: Partial<UserProfile>) => void;

  // Reset Demo
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  ROLE: 'farmsure_role',
  CROPS: 'farmsure_crops_v1',
  REQS: 'farmsure_reqs_v1',
  CONTRACTS: 'farmsure_contracts_v1',
  LAND: 'farmsure_land_v1',
  LAND_REQS: 'farmsure_land_reqs_v1',
  NOTIFS: 'farmsure_notifs_v1',
  PROFILES: 'farmsure_profiles_v1',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ROLE);
    return (saved as UserRole) || 'farmer';
  });

  const [userProfiles, setUserProfiles] = useState<Record<string, UserProfile>>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROFILES);
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  const [cropListings, setCropListings] = useState<CropListing[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CROPS);
    return saved ? JSON.parse(saved) : INITIAL_CROP_LISTINGS;
  });

  const [buyerRequirements, setBuyerRequirements] = useState<BuyerRequirement[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REQS);
    return saved ? JSON.parse(saved) : INITIAL_BUYER_REQUIREMENTS;
  });

  const [contracts, setContracts] = useState<Contract[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CONTRACTS);
    return saved ? JSON.parse(saved) : INITIAL_CONTRACTS;
  });

  const [landListings, setLandListings] = useState<LandListing[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LAND);
    return saved ? JSON.parse(saved) : INITIAL_LAND_LISTINGS;
  });

  const [landRequests, setLandRequests] = useState<LandRequest[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LAND_REQS);
    return saved ? JSON.parse(saved) : INITIAL_LAND_REQUESTS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(userProfiles));
  }, [userProfiles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(cropListings));
  }, [cropListings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REQS, JSON.stringify(buyerRequirements));
  }, [buyerRequirements]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONTRACTS, JSON.stringify(contracts));
  }, [contracts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LAND, JSON.stringify(landListings));
  }, [landListings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LAND_REQS, JSON.stringify(landRequests));
  }, [landRequests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFS, JSON.stringify(notifications));
  }, [notifications]);

  const currentUser = userProfiles[currentRole] || MOCK_USERS[currentRole] || MOCK_USERS.farmer;

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUserProfiles(prev => {
      const existing = prev[currentRole] || MOCK_USERS[currentRole] || MOCK_USERS.farmer;
      const updated = {
        ...prev,
        [currentRole]: {
          ...existing,
          ...updates,
          location: {
            ...existing.location,
            ...(updates.location || {}),
          },
        },
      };
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(updated));
      return updated;
    });
    addToast('Profile Updated', 'Your profile details have been saved successfully.', 'success');
  };

  const addToast = (title: string, message: string, type: ToastMessage['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const switchRole = (role: UserRole) => {
    setCurrentRole(role);
    const targetName = userProfiles[role]?.name || MOCK_USERS[role]?.name || role;
    addToast('Role Switched', `Now acting as ${targetName} (${role.toUpperCase()})`, 'info');
  };

  const resetDemoData = () => {
    localStorage.clear();
    setUserProfiles(MOCK_USERS);
    setCropListings(INITIAL_CROP_LISTINGS);
    setBuyerRequirements(INITIAL_BUYER_REQUIREMENTS);
    setContracts(INITIAL_CONTRACTS);
    setLandListings(INITIAL_LAND_LISTINGS);
    setLandRequests(INITIAL_LAND_REQUESTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCurrentRole('farmer');
    addToast('Demo Reset', 'All sample contracts, listings, and notifications have been restored.', 'info');
  };

  // Crop Actions
  const addCropListing = (data: Omit<CropListing, 'id' | 'createdAt' | 'farmerId' | 'farmerName' | 'farmerLocation' | 'farmerRating' | 'farmerVerified'>) => {
    const newCrop: CropListing = {
      ...data,
      id: `crop-${Date.now()}`,
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmerLocation: currentUser.location,
      farmerRating: currentUser.rating,
      farmerVerified: currentUser.verified,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setCropListings(prev => [newCrop, ...prev]);
    addToast('Crop Listed Successfully', `${newCrop.cropName} (${newCrop.quantity} ${newCrop.unit}) is now visible to buyers.`);
  };

  // Buyer Requirement Actions
  const addBuyerRequirement = (data: Omit<BuyerRequirement, 'id' | 'postedDate' | 'buyerId' | 'buyerName' | 'buyerCompany' | 'buyerLocation'>) => {
    const newReq: BuyerRequirement = {
      ...data,
      id: `req-${Date.now()}`,
      postedDate: new Date().toISOString().split('T')[0],
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerCompany: currentUser.organization || 'Agri Retail Partner',
      buyerLocation: currentUser.location,
    };
    setBuyerRequirements(prev => [newReq, ...prev]);
    addToast('Requirement Published', `Sourcing demand for ${newReq.cropName} (${newReq.requiredQuantity} ${newReq.unit}) published.`);
  };

  const updateRequirementStatus = (id: string, status: BuyerRequirement['status']) => {
    setBuyerRequirements(prev =>
      prev.map(r => (r.id === id ? { ...r, status } : r))
    );
    addToast('Status Updated', `Requirement marked as ${status}.`);
  };

  // Create Contract from Listing
  const createContract = (crop: CropListing, buyerReq?: BuyerRequirement, customPrice?: number, customQty?: number): string => {
    const unitPrice = customPrice || crop.expectedPricePerUnit;
    const quantity = customQty || (buyerReq ? Math.min(crop.quantity, buyerReq.requiredQuantity) : crop.minContractQuantity);
    const totalValue = unitPrice * quantity;
    const newId = `cnt-${Date.now()}`;
    const contractRef = `FS-CNT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;

    const newContract: Contract = {
      id: newId,
      contractRef,
      farmerId: crop.farmerId,
      farmerName: crop.farmerName,
      farmerLocation: `${crop.farmerLocation.district}, ${crop.farmerLocation.state}`,
      buyerId: currentUser.role === 'buyer' ? currentUser.id : 'usr-buyer-01',
      buyerName: currentUser.role === 'buyer' ? currentUser.name : 'Sunita Sharma',
      buyerCompany: currentUser.role === 'buyer' ? (currentUser.organization || 'AgriFresh Retail Logistics') : 'AgriFresh Retail Logistics Ltd.',
      cropName: crop.cropName,
      variety: crop.variety,
      quantity,
      unit: crop.unit,
      agreedUnitPrice: unitPrice,
      totalAgreedValue: totalValue,
      qualityGrade: crop.qualityGrade,
      deliveryLocation: buyerReq ? buyerReq.deliveryLocation : 'Direct Buyer Packhouse Logistics Center',
      deliveryScheduleDate: crop.harvestDate,
      paymentTerms: '20% advance upon contract signing, 80% upon destination weighment report.',
      status: 'Negotiation',
      currentVersion: 1,
      proposals: [
        {
          id: `prop-${Date.now()}-v1`,
          proposalNumber: 1,
          contractId: newId,
          proposerRole: currentUser.role === 'buyer' ? 'buyer' : 'farmer',
          proposerName: currentUser.name,
          unitPrice,
          quantity,
          deliveryTerms: `Delivery scheduled for ${crop.harvestDate} with quality compliance inspection.`,
          paymentConditions: '20% advance escrow, balance within 48h of quality sign-off.',
          message: `Initiating contract proposal for ${quantity} ${crop.unit} of ${crop.cropName} at ₹${unitPrice}/${crop.unit}.`,
          timestamp: new Date().toLocaleString(),
          status: 'pending',
        },
      ],
      deliveryMilestones: [
        {
          id: `m-${Date.now()}-1`,
          stepNumber: 1,
          title: 'Contract Signing & Advance Escrow',
          description: 'Both parties confirm terms and buyer deposits 20% advance payment.',
          scheduledDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
          status: 'pending',
          requiredRoleToConfirm: 'both',
          confirmedByFarmer: false,
          confirmedByBuyer: false,
        },
        {
          id: `m-${Date.now()}-2`,
          stepNumber: 2,
          title: 'Field Health & Grade Inspection',
          description: 'Mid-crop verification for pest control, growth maturity, and pesticide residue.',
          scheduledDate: new Date(Date.now() + 86400000 * 12).toISOString().split('T')[0],
          status: 'pending',
          requiredRoleToConfirm: 'buyer',
          confirmedByFarmer: false,
          confirmedByBuyer: false,
        },
        {
          id: `m-${Date.now()}-3`,
          stepNumber: 3,
          title: 'Harvesting & Farm Gate Sorting',
          description: 'Harvesting, grading according to quality standard, and packaging in standard crates/bags.',
          scheduledDate: crop.harvestDate,
          status: 'pending',
          requiredRoleToConfirm: 'farmer',
          confirmedByFarmer: false,
          confirmedByBuyer: false,
        },
        {
          id: `m-${Date.now()}-4`,
          stepNumber: 4,
          title: 'Transit Dispatch & Logistics Slip',
          description: 'Vehicle loaded, GPS transit tracking logged, e-way bill generated.',
          scheduledDate: new Date(new Date(crop.harvestDate).getTime() + 86400000 * 2).toISOString().split('T')[0],
          status: 'pending',
          requiredRoleToConfirm: 'farmer',
          confirmedByFarmer: false,
          confirmedByBuyer: false,
        },
        {
          id: `m-${Date.now()}-5`,
          stepNumber: 5,
          title: 'Hub Delivery Weighment & QC Sign-off',
          description: 'Unloading at destination packhouse and tare/gross weighbridge validation.',
          scheduledDate: new Date(new Date(crop.harvestDate).getTime() + 86400000 * 3).toISOString().split('T')[0],
          status: 'pending',
          requiredRoleToConfirm: 'buyer',
          confirmedByFarmer: false,
          confirmedByBuyer: false,
        },
        {
          id: `m-${Date.now()}-6`,
          stepNumber: 6,
          title: 'Final Settlement Disbursal',
          description: 'Remaining 80% balance released to farmer verified bank account.',
          scheduledDate: new Date(new Date(crop.harvestDate).getTime() + 86400000 * 5).toISOString().split('T')[0],
          status: 'pending',
          requiredRoleToConfirm: 'both',
          confirmedByFarmer: false,
          confirmedByBuyer: false,
        },
      ],
      paymentRecords: [
        {
          id: `pay-${Date.now()}`,
          contractId: newId,
          contractRef,
          counterpartyName: currentUser.role === 'buyer' ? crop.farmerName : 'AgriFresh Retail Logistics Ltd.',
          totalAmount: totalValue,
          amountPaid: 0,
          balanceOutstanding: totalValue,
          dueDate: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
          paymentStatus: 'Awaiting Payment',
          lastActivityDate: new Date().toISOString().split('T')[0],
          paymentMethodNotes: '20% advance tranche pending final agreement execution',
        },
      ],
      responsibilities: {
        farmer: [
          `Cultivate and deliver ${crop.variety} meeting ${crop.qualityGrade} standard`,
          'Ensure safe packaging and transport transit documentation',
        ],
        buyer: [
          'Deposit advance payment within 48 hours of agreement acceptance',
          'Provide dockside unloading slot and unhindered receipt report',
        ],
      },
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    setContracts(prev => [newContract, ...prev]);
    
    // Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: 'New Contract Agreement Initiated',
      message: `Contract #${contractRef} initiated for ${crop.cropName} (${quantity} ${crop.unit}).`,
      type: 'contract',
      read: false,
      timestamp: 'Just now',
      linkRoute: `/contracts/${newId}`,
    };
    setNotifications(prev => [newNotif, ...prev]);

    addToast('Agreement Proposal Created', `Contract #${contractRef} initialized. Proceeding to terms & price negotiation.`);
    return newId;
  };

  // Submit Counteroffer
  const submitProposal = (
    contractId: string,
    offer: { unitPrice: number; quantity: number; deliveryTerms: string; paymentConditions: string; message: string }
  ) => {
    setContracts(prev =>
      prev.map(c => {
        if (c.id !== contractId) return c;

        // Mark any previous pending proposal as countered
        const updatedProposals = c.proposals.map(p =>
          p.status === 'pending' ? { ...p, status: 'countered' as const } : p
        );

        const newVersionNumber = c.currentVersion + 1;
        const newProposal: NegotiationProposal = {
          id: `prop-${Date.now()}-v${newVersionNumber}`,
          proposalNumber: newVersionNumber,
          contractId,
          proposerRole: currentUser.role === 'buyer' ? 'buyer' : 'farmer',
          proposerName: currentUser.name,
          unitPrice: offer.unitPrice,
          quantity: offer.quantity,
          deliveryTerms: offer.deliveryTerms,
          paymentConditions: offer.paymentConditions,
          message: offer.message,
          timestamp: new Date().toLocaleString(),
          status: 'pending',
        };

        const newTotalValue = offer.unitPrice * offer.quantity;

        return {
          ...c,
          currentVersion: newVersionNumber,
          agreedUnitPrice: offer.unitPrice,
          quantity: offer.quantity,
          totalAgreedValue: newTotalValue,
          status: 'Negotiation',
          proposals: [...updatedProposals, newProposal],
          paymentRecords: c.paymentRecords.map(pay => ({
            ...pay,
            totalAmount: newTotalValue,
            balanceOutstanding: newTotalValue - pay.amountPaid,
          })),
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );

    addToast('Counteroffer Submitted', `Version terms updated: ₹${offer.unitPrice}/unit. Awaiting counterparty review.`);
  };

  // Accept Proposal
  const acceptProposal = (contractId: string, proposalId: string) => {
    setContracts(prev =>
      prev.map(c => {
        if (c.id !== contractId) return c;

        const targetProp = c.proposals.find(p => p.id === proposalId);
        if (!targetProp) return c;

        const updatedProposals = c.proposals.map(p =>
          p.id === proposalId ? { ...p, status: 'accepted' as const } : p
        );

        // Also activate the first milestone
        const updatedMilestones = c.deliveryMilestones.map((m, idx) =>
          idx === 0
            ? {
                ...m,
                status: 'in_progress' as const,
                confirmedByFarmer: currentUser.role === 'farmer',
                confirmedByBuyer: currentUser.role === 'buyer',
              }
            : m
        );

        return {
          ...c,
          status: 'Active',
          proposals: updatedProposals,
          deliveryMilestones: updatedMilestones,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );

    addToast('Terms Accepted!', `Contract is now ACTIVE. Delivery milestones and escrow stages are unlocked.`);
  };

  // Reject Proposal
  const rejectProposal = (contractId: string, proposalId: string) => {
    setContracts(prev =>
      prev.map(c => {
        if (c.id !== contractId) return c;
        return {
          ...c,
          proposals: c.proposals.map(p =>
            p.id === proposalId ? { ...p, status: 'rejected' as const } : p
          ),
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );
    addToast('Proposal Declined', 'You have rejected this proposed offer.', 'warning');
  };

  // Withdraw Proposal
  const withdrawProposal = (contractId: string, proposalId: string) => {
    setContracts(prev =>
      prev.map(c => {
        if (c.id !== contractId) return c;
        return {
          ...c,
          proposals: c.proposals.map(p =>
            p.id === proposalId ? { ...p, status: 'withdrawn' as const } : p
          ),
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );
    addToast('Proposal Withdrawn', 'Your pending offer has been withdrawn.', 'info');
  };

  // Milestone Confirmation
  const updateContractMilestone = (
    contractId: string,
    milestoneId: string,
    confirmAsRole: 'farmer' | 'buyer',
    proofNote?: string
  ) => {
    setContracts(prev =>
      prev.map(c => {
        if (c.id !== contractId) return c;

        const mIndex = c.deliveryMilestones.findIndex(m => m.id === milestoneId);
        if (mIndex === -1) return c;

        const currentM = c.deliveryMilestones[mIndex];
        const newFarmerConfirm = confirmAsRole === 'farmer' ? true : currentM.confirmedByFarmer;
        const newBuyerConfirm = confirmAsRole === 'buyer' ? true : currentM.confirmedByBuyer;

        // Check if fully completed
        const isFullyCompleted =
          currentM.requiredRoleToConfirm === 'both'
            ? newFarmerConfirm && newBuyerConfirm
            : currentM.requiredRoleToConfirm === 'farmer'
            ? newFarmerConfirm
            : newBuyerConfirm;

        const updatedMilestones: DeliveryMilestone[] = c.deliveryMilestones.map((m, idx) => {
          if (idx === mIndex) {
            return {
              ...m,
              confirmedByFarmer: newFarmerConfirm,
              confirmedByBuyer: newBuyerConfirm,
              status: isFullyCompleted ? ('completed' as const) : ('in_progress' as const),
              completedDate: isFullyCompleted ? new Date().toISOString().split('T')[0] : m.completedDate,
              proofNote: proofNote || m.proofNote,
            };
          }
          // If previous was completed, unlock the next one into 'in_progress'
          if (idx === mIndex + 1 && isFullyCompleted && m.status === 'pending') {
            return {
              ...m,
              status: 'in_progress' as const,
            };
          }
          return m;
        });

        // Determine contract overall status based on milestones
        let newContractStatus = c.status;
        const lastMilestone = updatedMilestones[updatedMilestones.length - 1];
        if (lastMilestone.status === 'completed') {
          newContractStatus = 'Completed';
        } else if (updatedMilestones[3]?.status === 'completed' || updatedMilestones[3]?.status === 'in_progress') {
          newContractStatus = 'Delivery in Progress';
        } else if (updatedMilestones[4]?.status === 'completed') {
          newContractStatus = 'Awaiting Payment';
        }

        return {
          ...c,
          status: newContractStatus,
          deliveryMilestones: updatedMilestones,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );

    addToast('Milestone Sign-off Recorded', `Confirmation submitted as ${confirmAsRole.toUpperCase()}.`);
  };

  // Mock Payment Recording
  const recordPayment = (contractId: string, amount: number, notes?: string) => {
    setContracts(prev =>
      prev.map(c => {
        if (c.id !== contractId) return c;

        const updatedRecords = c.paymentRecords.map(pay => {
          const newPaid = Math.min(pay.totalAmount, pay.amountPaid + amount);
          const newBalance = Math.max(0, pay.totalAmount - newPaid);
          const newStatus =
            newBalance === 0
              ? ('Paid' as const)
              : newPaid > 0
              ? ('Partially Paid' as const)
              : pay.paymentStatus;

          return {
            ...pay,
            amountPaid: newPaid,
            balanceOutstanding: newBalance,
            paymentStatus: newStatus,
            lastActivityDate: new Date().toISOString().split('T')[0],
            paymentMethodNotes: notes || `Recorded simulated payment tranche of ₹${amount.toLocaleString('en-IN')}`,
          };
        });

        return {
          ...c,
          paymentRecords: updatedRecords,
          status: updatedRecords[0]?.balanceOutstanding === 0 ? 'Completed' : c.status,
          updatedAt: new Date().toISOString().split('T')[0],
        };
      })
    );

    addToast('Simulated Payment Logged', `Recorded ₹${amount.toLocaleString('en-IN')} payment against contract record.`);
  };

  // Land Listings
  const addLandListing = (data: Omit<LandListing, 'id' | 'createdAt' | 'ownerId' | 'ownerName' | 'ownerPhone' | 'status' | 'verified'>) => {
    const newLand: LandListing = {
      ...data,
      id: `land-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerPhone: currentUser.phone,
      status: 'Available',
      verified: false, // Enforce Admin Verification requirement: never auto-verified
    };
    setLandListings(prev => [newLand, ...prev]);
    addToast('Agricultural Land Listed', `${newLand.title} submitted for administrative title and Patta verification.`);
  };

  // Land Requests
  const submitLandRequest = (data: Omit<LandRequest, 'id' | 'submittedAt' | 'farmerId' | 'farmerName' | 'farmerLocation' | 'status'>) => {
    const newReq: LandRequest = {
      ...data,
      id: `lreq-${Date.now()}`,
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmerLocation: `${currentUser.location.district}, ${currentUser.location.state}`,
      status: 'Pending',
      submittedAt: new Date().toISOString().split('T')[0],
    };
    setLandRequests(prev => [newReq, ...prev]);
    addToast('Farmland Request Submitted', `Your lease/farming proposal was dispatched to ${data.landOwnerName}.`);
  };

  const updateLandRequestStatus = (id: string, status: LandRequest['status']) => {
    setLandRequests(prev =>
      prev.map(r => (r.id === id ? { ...r, status } : r))
    );
    addToast('Request Updated', `Farmer land proposal marked as ${status}.`);
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('Notifications Cleared', 'All notifications marked as read.', 'info');
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        currentRole,
        currentUser,
        switchRole,
        cropListings,
        addCropListing,
        buyerRequirements,
        addBuyerRequirement,
        updateRequirementStatus,
        contracts,
        createContract,
        submitProposal,
        acceptProposal,
        rejectProposal,
        withdrawProposal,
        updateContractMilestone,
        recordPayment,
        landListings,
        addLandListing,
        landRequests,
        submitLandRequest,
        updateLandRequestStatus,
        notifications,
        unreadNotificationCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        toasts,
        addToast,
        removeToast,
        updateUserProfile,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

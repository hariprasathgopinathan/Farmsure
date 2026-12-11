export type UserRole = 'farmer' | 'buyer' | 'landowner' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  phone: string;
  location: {
    district: string;
    state: string;
  };
  verified: boolean;
  avatar: string;
  rating: number;
  dealsCompleted: number;
  memberSince: string;
  organization?: string;
  landHoldingAcre?: number;
}

export type QualityGrade = 'A+ Export' | 'Grade A' | 'Grade B' | 'Standard Commercial';

export type CropCategory = 'Vegetables' | 'Grains & Cereals' | 'Fruits' | 'Pulses' | 'Commercial / Cash' | 'Spices';

export interface CropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: {
    district: string;
    state: string;
  };
  farmerRating: number;
  farmerVerified: boolean;
  cropName: string;
  variety: string;
  category: CropCategory;
  quantity: number;
  unit: 'Quintals' | 'Tons' | 'Kg';
  expectedPricePerUnit: number; // in INR
  harvestDate: string; // YYYY-MM-DD
  qualityGrade: QualityGrade;
  verificationStatus: 'Verified' | 'Under Review' | 'Standard';
  description: string;
  imageUrl: string;
  organicCertified: boolean;
  minContractQuantity: number;
  createdAt: string;
}

export interface BuyerRequirement {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerLocation: {
    district: string;
    state: string;
  };
  cropName: string;
  variety: string;
  category: CropCategory;
  requiredQuantity: number;
  unit: 'Quintals' | 'Tons' | 'Kg';
  targetPricePerUnit: number; // INR
  targetPriceMax: number; // INR
  qualityGrade: QualityGrade;
  deliveryLocation: string;
  deliveryDateRange: string;
  status: 'Active' | 'Fulfilled' | 'Paused' | 'Closed';
  contractDurationMonths: number;
  additionalTerms: string;
  postedDate: string;
}

export interface NegotiationProposal {
  id: string;
  proposalNumber: number;
  contractId: string;
  proposerRole: 'farmer' | 'buyer';
  proposerName: string;
  unitPrice: number; // INR per unit
  quantity: number;
  deliveryTerms: string;
  paymentConditions: string;
  message: string;
  timestamp: string;
  status: 'pending' | 'accepted' | 'countered' | 'rejected' | 'withdrawn';
}

export interface DeliveryMilestone {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  scheduledDate: string;
  completedDate?: string;
  status: 'completed' | 'in_progress' | 'pending' | 'overdue';
  requiredRoleToConfirm: 'farmer' | 'buyer' | 'both';
  confirmedByFarmer: boolean;
  confirmedByBuyer: boolean;
  proofNote?: string;
}

export interface PaymentRecord {
  id: string;
  contractId: string;
  contractRef: string;
  counterpartyName: string;
  totalAmount: number; // in INR
  amountPaid: number;
  balanceOutstanding: number;
  dueDate: string;
  paymentStatus: 'Not Due' | 'Due Soon' | 'Awaiting Payment' | 'Partially Paid' | 'Paid' | 'Overdue' | 'Under Review';
  lastActivityDate: string;
  paymentMethodNotes?: string;
}

export interface Contract {
  id: string;
  contractRef: string; // e.g. FS-CNT-2026-042
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  cropName: string;
  variety: string;
  quantity: number;
  unit: 'Quintals' | 'Tons' | 'Kg';
  agreedUnitPrice: number; // INR
  totalAgreedValue: number; // INR
  qualityGrade: QualityGrade;
  deliveryLocation: string;
  deliveryScheduleDate: string;
  paymentTerms: string;
  status: 'Draft' | 'Negotiation' | 'Active' | 'Delivery in Progress' | 'Awaiting Payment' | 'Completed' | 'Disputed' | 'Cancelled';
  currentVersion: number;
  proposals: NegotiationProposal[];
  deliveryMilestones: DeliveryMilestone[];
  paymentRecords: PaymentRecord[];
  responsibilities: {
    farmer: string[];
    buyer: string[];
  };
  disputeReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LandListing {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  title: string;
  location: {
    taluk: string;
    district: string;
    state: string;
  };
  areaAcre: number;
  soilType: 'Red Loamy' | 'Black Clay' | 'Alluvial' | 'Sandy Loam' | 'Laterite';
  waterAvailability: 'Borewell 24/7' | 'Canal Irrigation' | 'Open Well' | 'Rainfed';
  electricityAvailability: boolean;
  roadAccessibility: 'Direct Highway Access' | 'Paved Village Road' | 'Tractor Path';
  suitableCrops: string[];
  expectedRentPerYear: number; // INR per acre / year
  proposedArrangement: 'Lease / Fixed Rent' | 'Crop Share' | 'Joint Farming';
  availableDurationYears: number;
  description: string;
  imageUrl: string;
  status: 'Available' | 'Under Discussion' | 'Arranged';
  verified: boolean;
  createdAt: string;
}

export interface LandRequest {
  id: string;
  landId: string;
  landTitle: string;
  landOwnerName: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  proposedCrop: string;
  requestedDurationYears: number;
  intendedStartDate: string;
  farmingExperienceYears: number;
  message: string;
  status: 'Pending' | 'Approved' | 'Declined' | 'Completed';
  submittedAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'negotiation' | 'contract' | 'delivery' | 'payment' | 'land' | 'system';
  read: boolean;
  timestamp: string;
  linkRoute?: string;
}

export interface MatchScore {
  cropListing: CropListing;
  buyerRequirement: BuyerRequirement;
  overallScore: number; // 0 - 100
  reasons: string[];
  isCompatible: boolean;
}

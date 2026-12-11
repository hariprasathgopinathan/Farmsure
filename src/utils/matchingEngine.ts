import { CropListing, BuyerRequirement, MatchScore } from '../types';

export function calculateMatchScore(crop: CropListing, req: BuyerRequirement): MatchScore {
  let score = 0;
  const reasons: string[] = [];

  // 1. Crop type match (Max 35 points)
  const cropNameMatches = crop.cropName.toLowerCase().includes(req.cropName.toLowerCase()) ||
    req.cropName.toLowerCase().includes(crop.cropName.toLowerCase());
  
  const categoryMatches = crop.category === req.category;

  if (cropNameMatches) {
    score += 35;
    reasons.push(`Direct crop match: ${crop.cropName} aligns with requirement`);
  } else if (categoryMatches) {
    score += 15;
    reasons.push(`Category match: Both in ${crop.category}`);
  } else {
    // If neither matches, this is not a viable match
    return {
      cropListing: crop,
      buyerRequirement: req,
      overallScore: 10,
      reasons: ['Crop species different'],
      isCompatible: false,
    };
  }

  // 2. Quantity compatibility (Max 25 points)
  if (crop.unit === req.unit) {
    if (crop.quantity >= req.requiredQuantity) {
      score += 25;
      reasons.push(`Quantity available (${crop.quantity} ${crop.unit}) satisfies buyer requirement (${req.requiredQuantity} ${req.unit})`);
    } else if (crop.quantity >= req.requiredQuantity * 0.6) {
      score += 15;
      reasons.push(`Partial fulfillment viable: ${crop.quantity} of ${req.requiredQuantity} ${crop.unit}`);
    } else {
      score += 5;
      reasons.push(`Limited volume available`);
    }
  } else {
    score += 10;
  }

  // 3. Price compatibility (Max 20 points)
  if (crop.expectedPricePerUnit <= req.targetPriceMax) {
    score += 20;
    reasons.push(`Price aligned: Farmer asks ₹${crop.expectedPricePerUnit} (Buyer max ₹${req.targetPriceMax})`);
  } else if (crop.expectedPricePerUnit <= req.targetPriceMax * 1.1) {
    score += 10;
    reasons.push(`Close price range: Negotiation margin within 10%`);
  } else {
    reasons.push(`Price variance: Farmer asks ₹${crop.expectedPricePerUnit} vs buyer max ₹${req.targetPriceMax}`);
  }

  // 4. Quality grade (Max 10 points)
  if (crop.qualityGrade === req.qualityGrade || crop.qualityGrade === 'A+ Export') {
    score += 10;
    reasons.push(`Quality grade verified: Meets or exceeds ${req.qualityGrade}`);
  } else {
    score += 5;
    reasons.push(`Standard grade evaluation required`);
  }

  // 5. Geographic proximity (Max 10 points)
  if (crop.farmerLocation.state.toLowerCase() === req.buyerLocation.state.toLowerCase()) {
    score += 10;
    reasons.push(`Intra-state logistics: Both located in ${crop.farmerLocation.state}`);
  } else {
    score += 5;
    reasons.push(`Inter-state transit route`);
  }

  return {
    cropListing: crop,
    buyerRequirement: req,
    overallScore: Math.min(score, 100),
    reasons,
    isCompatible: score >= 60,
  };
}

export function findMatchesForFarmer(
  crop: CropListing,
  requirements: BuyerRequirement[]
): MatchScore[] {
  return requirements
    .map(req => calculateMatchScore(crop, req))
    .filter(match => match.isCompatible)
    .sort((a, b) => b.overallScore - a.overallScore);
}

export function findMatchesForBuyer(
  req: BuyerRequirement,
  crops: CropListing[]
): MatchScore[] {
  return crops
    .map(crop => calculateMatchScore(crop, req))
    .filter(match => match.isCompatible)
    .sort((a, b) => b.overallScore - a.overallScore);
}

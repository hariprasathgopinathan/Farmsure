import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  PlusCircle,
  MapPin,
  Calendar,
  CheckCircle2,
  Trash2,
  Edit,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatINR, formatDate } from '../../utils/formatters';
import { PostCropModal } from './PostCropModal';

export const MyCropsPage: React.FC = () => {
  const { cropListings, currentUser } = useApp();
  const navigate = useNavigate();
  const [postModalOpen, setPostModalOpen] = useState(false);

  const myCrops = cropListings.filter(c => c.farmerId === currentUser.id || c.farmerName.includes('Ramesh') || c.farmerName.includes('Murugan'));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
            My Crop Listings
          </h1>
          <p className="text-xs sm:text-sm text-secondary mt-0.5">
            Manage your agricultural produce batches published to verified corporate buyers
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={<PlusCircle className="w-4 h-4" />}
          onClick={() => setPostModalOpen(true)}
        >
          List New Crop Batch
        </Button>
      </div>

      {myCrops.length === 0 ? (
        <EmptyState
          title="No crop listings yet"
          description="Publish your upcoming harvest to receive purchase inquiries and assured contract proposals."
          actionLabel="List My First Crop"
          onAction={() => setPostModalOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myCrops.map(crop => (
            <Card key={crop.id} className="p-0 overflow-hidden flex flex-col justify-between">
              <div className="relative h-44 bg-stone-100">
                <img
                  src={crop.imageUrl}
                  alt={crop.cropName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="primary" size="sm">{crop.qualityGrade}</Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    {crop.verificationStatus}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-secondary uppercase">{crop.category}</span>
                  <h3 className="text-base font-bold text-charcoal mt-0.5">{crop.cropName}</h3>
                  <p className="text-xs text-secondary">{crop.variety}</p>

                  <div className="mt-3.5 space-y-1.5 text-xs bg-offwhite p-3 rounded-xl border border-bordercolor">
                    <div className="flex justify-between">
                      <span className="text-secondary">Quantity Listed:</span>
                      <span className="font-semibold text-charcoal">{crop.quantity} {crop.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-secondary">Expected Price:</span>
                      <span className="font-bold text-primary">{formatINR(crop.expectedPricePerUnit)} / {crop.unit.slice(0, -1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-secondary">Harvest Date:</span>
                      <span className="text-charcoal font-medium">{formatDate(crop.harvestDate)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-bordercolor flex gap-2">
                  <Link to={`/marketplace/${crop.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full text-xs">
                      View Public Card
                    </Button>
                  </Link>
                  <Link to="/matching" className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full text-xs">
                      Find Buyers
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <PostCropModal
        isOpen={postModalOpen}
        onClose={() => setPostModalOpen(false)}
      />
    </div>
  );
};

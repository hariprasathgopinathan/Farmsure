import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { useApp } from '../../context/AppContext';
import { CropCategory, QualityGrade } from '../../types';

interface PostCropModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PostCropModal: React.FC<PostCropModalProps> = ({ isOpen, onClose }) => {
  const { addCropListing } = useApp();

  const [cropName, setCropName] = useState('');
  const [variety, setVariety] = useState('');
  const [category, setCategory] = useState<CropCategory>('Vegetables');
  const [quantity, setQuantity] = useState('100');
  const [unit, setUnit] = useState<'Quintals' | 'Tons' | 'Kg'>('Quintals');
  const [expectedPrice, setExpectedPrice] = useState('2200');
  const [harvestDate, setHarvestDate] = useState('2026-11-20');
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>('Grade A');
  const [minContractQuantity, setMinContractQuantity] = useState('20');
  const [organicCertified, setOrganicCertified] = useState(false);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropName || !variety || !expectedPrice || !quantity) {
      alert('Please fill out all required fields.');
      return;
    }

    addCropListing({
      cropName,
      variety,
      category,
      quantity: Number(quantity),
      unit,
      expectedPricePerUnit: Number(expectedPrice),
      harvestDate,
      qualityGrade,
      verificationStatus: 'Verified',
      description: description || `Freshly harvested ${variety} ${cropName}. Graded to ${qualityGrade} standard.`,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80',
      organicCertified,
      minContractQuantity: Number(minContractQuantity),
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="List Produce for Assured Contract"
      subtitle="Publish your upcoming harvest to discover verified agricultural buyers"
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Crop Name"
            placeholder="e.g. Nashik Red Onions"
            value={cropName}
            onChange={e => setCropName(e.target.value)}
            required
          />
          <Input
            label="Crop Variety"
            placeholder="e.g. Garwa Premium"
            value={variety}
            onChange={e => setVariety(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select
            label="Category"
            value={category}
            onChange={e => setCategory(e.target.value as CropCategory)}
            options={[
              { value: 'Vegetables', label: 'Vegetables' },
              { value: 'Grains & Cereals', label: 'Grains & Cereals' },
              { value: 'Fruits', label: 'Fruits' },
              { value: 'Pulses', label: 'Pulses' },
              { value: 'Commercial / Cash', label: 'Commercial / Cash' },
              { value: 'Spices', label: 'Spices' },
            ]}
          />
          <Input
            label="Available Quantity"
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            required
          />
          <Select
            label="Unit"
            value={unit}
            onChange={e => setUnit(e.target.value as any)}
            options={[
              { value: 'Quintals', label: 'Quintals (100 Kg)' },
              { value: 'Tons', label: 'Metric Tons (1,000 Kg)' },
              { value: 'Kg', label: 'Kilograms' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            label="Expected Price (₹ / Unit)"
            type="number"
            value={expectedPrice}
            onChange={e => setExpectedPrice(e.target.value)}
            helperText="Base target rate"
            required
          />
          <Input
            label="Harvest / Readiness Date"
            type="date"
            value={harvestDate}
            onChange={e => setHarvestDate(e.target.value)}
            required
          />
          <Select
            label="Quality Grade"
            value={qualityGrade}
            onChange={e => setQualityGrade(e.target.value as QualityGrade)}
            options={[
              { value: 'A+ Export', label: 'A+ Export Grade' },
              { value: 'Grade A', label: 'Grade A Commercial' },
              { value: 'Grade B', label: 'Grade B Standard' },
              { value: 'Standard Commercial', label: 'Standard Commercial' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Min Contract Lot Size"
            type="number"
            value={minContractQuantity}
            onChange={e => setMinContractQuantity(e.target.value)}
            helperText={`Minimum order quantity in ${unit}`}
          />
          <Input
            label="Sample Image URL"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            helperText="Provide image URL or keep default fallback"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/80 mb-1.5">
            Crop Description & Cultivation Practices
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Mention soil condition, irrigation method, grading size, or packaging specifications..."
            className="w-full rounded-xl border border-bordercolor p-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="organic"
            checked={organicCertified}
            onChange={e => setOrganicCertified(e.target.checked)}
            className="rounded text-primary focus:ring-primary h-4 w-4"
          />
          <label htmlFor="organic" className="text-xs text-charcoal font-medium cursor-pointer">
            Crop is certified organic or cultivated without synthetic chemicals
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-bordercolor">
          <Button variant="outline" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" type="submit">
            Publish Produce Listing
          </Button>
        </div>
      </form>
    </Modal>
  );
};

import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { useApp } from '../../context/AppContext';
import { CropCategory, QualityGrade } from '../../types';

interface PostRequirementModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PostRequirementModal: React.FC<PostRequirementModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addBuyerRequirement } = useApp();

  const [cropName, setCropName] = useState('');
  const [variety, setVariety] = useState('');
  const [category, setCategory] = useState<CropCategory>('Vegetables');
  const [requiredQuantity, setRequiredQuantity] = useState('250');
  const [unit, setUnit] = useState<'Quintals' | 'Tons' | 'Kg'>('Quintals');
  const [targetPriceMin, setTargetPriceMin] = useState('2200');
  const [targetPriceMax, setTargetPriceMax] = useState('2400');
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>('Grade A');
  const [deliveryLocation, setDeliveryLocation] = useState('Central Cold Chain Hub, Pune');
  const [deliveryDateRange, setDeliveryDateRange] = useState('Nov 15 – Nov 30, 2026');
  const [contractDurationMonths, setContractDurationMonths] = useState('2');
  const [additionalTerms, setAdditionalTerms] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropName || !variety || !requiredQuantity || !deliveryLocation) {
      alert('Please fill all required sourcing fields.');
      return;
    }

    addBuyerRequirement({
      cropName,
      variety,
      category,
      requiredQuantity: Number(requiredQuantity),
      unit,
      targetPricePerUnit: Number(targetPriceMin),
      targetPriceMax: Number(targetPriceMax),
      qualityGrade,
      deliveryLocation,
      deliveryDateRange,
      status: 'Active',
      contractDurationMonths: Number(contractDurationMonths),
      additionalTerms: additionalTerms || '50kg mesh bags. Unloading within 3 hours of dock arrival.',
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Post Sourcing Requirement"
      subtitle="Publish procurement specifications to match with verified cultivators"
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Required Produce"
            placeholder="e.g. Nashik Red Onions"
            value={cropName}
            onChange={e => setCropName(e.target.value)}
            required
          />
          <Input
            label="Preferred Variety"
            placeholder="e.g. Garwa Export Grade"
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
            label="Target Volume"
            type="number"
            value={requiredQuantity}
            onChange={e => setRequiredQuantity(e.target.value)}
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
            label="Target Price Min (₹)"
            type="number"
            value={targetPriceMin}
            onChange={e => setTargetPriceMin(e.target.value)}
            required
          />
          <Input
            label="Ceiling Price Max (₹)"
            type="number"
            value={targetPriceMax}
            onChange={e => setTargetPriceMax(e.target.value)}
            required
          />
          <Select
            label="Mandatory Quality Grade"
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
            label="Delivery Location / Hub"
            placeholder="e.g. AgriFresh Hub, Chakan, Pune"
            value={deliveryLocation}
            onChange={e => setDeliveryLocation(e.target.value)}
            required
          />
          <Input
            label="Required Delivery Window"
            placeholder="e.g. Nov 15 – Nov 30, 2026"
            value={deliveryDateRange}
            onChange={e => setDeliveryDateRange(e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Contract Duration (Months)"
            type="number"
            value={contractDurationMonths}
            onChange={e => setContractDurationMonths(e.target.value)}
          />
          <Input
            label="Packaging & QC Specifications"
            placeholder="e.g. 50kg ventilated mesh bags, TSS > 4.8"
            value={additionalTerms}
            onChange={e => setAdditionalTerms(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-bordercolor">
          <Button variant="outline" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" type="submit">
            Publish Sourcing Demand
          </Button>
        </div>
      </form>
    </Modal>
  );
};

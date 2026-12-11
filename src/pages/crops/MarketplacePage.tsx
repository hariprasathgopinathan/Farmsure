import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  SlidersHorizontal,
  Grid,
  List,
  MapPin,
  Calendar,
  CheckCircle2,
  Sparkles,
  RotateCcw,
  PlusCircle,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { formatINR, formatDate } from '../../utils/formatters';
import { PostCropModal } from './PostCropModal';
import { CropCategory, QualityGrade } from '../../types';

export const MarketplacePage: React.FC = () => {
  const { cropListings, currentRole } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'date' | 'price-asc' | 'price-desc' | 'qty-desc'>('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [postModalOpen, setPostModalOpen] = useState(false);

  // Categories list
  const categories: string[] = ['All', 'Vegetables', 'Grains & Cereals', 'Fruits', 'Spices', 'Commercial / Cash'];
  const states: string[] = ['All', 'Maharashtra', 'Tamil Nadu', 'Punjab', 'Andhra Pradesh', 'Karnataka'];

  // Filtering & sorting logic
  const filteredCrops = useMemo(() => {
    return cropListings
      .filter(crop => {
        const matchesSearch =
          crop.cropName.toLowerCase().includes(search.toLowerCase()) ||
          crop.variety.toLowerCase().includes(search.toLowerCase()) ||
          crop.farmerName.toLowerCase().includes(search.toLowerCase()) ||
          crop.farmerLocation.district.toLowerCase().includes(search.toLowerCase());

        const matchesCategory = selectedCategory === 'All' || crop.category === selectedCategory;
        const matchesGrade = selectedGrade === 'All' || crop.qualityGrade === selectedGrade;
        const matchesState = selectedState === 'All' || crop.farmerLocation.state === selectedState;
        const matchesOrganic = !organicOnly || crop.organicCertified;

        return matchesSearch && matchesCategory && matchesGrade && matchesState && matchesOrganic;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.expectedPricePerUnit - b.expectedPricePerUnit;
        if (sortBy === 'price-desc') return b.expectedPricePerUnit - a.expectedPricePerUnit;
        if (sortBy === 'qty-desc') return b.quantity - a.quantity;
        return new Date(a.harvestDate).getTime() - new Date(b.harvestDate).getTime();
      });
  }, [cropListings, search, selectedCategory, selectedGrade, selectedState, organicOnly, sortBy]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedGrade('All');
    setSelectedState('All');
    setOrganicOnly(false);
    setSortBy('date');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Live Agricultural Exchange
            </span>
            <span className="text-xs text-secondary">• {filteredCrops.length} Produce Batches</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
            Produce Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-secondary mt-0.5">
            Discover verified crops ready for pre-harvest assured farming contracts
          </p>
        </div>

        <div className="flex items-center gap-3">
          {currentRole === 'farmer' && (
            <Button
              variant="primary"
              size="sm"
              icon={<PlusCircle className="w-4 h-4" />}
              onClick={() => setPostModalOpen(true)}
            >
              List My Produce
            </Button>
          )}
          <Link to="/matching">
            <Button variant="secondary" size="sm" icon={<Sparkles className="w-4 h-4 text-emerald-700" />}>
              AI Match Engine
            </Button>
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar Container */}
      <Card className="p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Input */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search crop, variety, cultivator, or district..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl border border-bordercolor bg-offwhite focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20"
            />
          </div>

          {/* State Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedState}
              onChange={e => setSelectedState(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-bordercolor bg-offwhite text-charcoal focus:outline-none focus:border-primary"
            >
              <option value="All">All States (Nationwide)</option>
              {states.filter(s => s !== 'All').map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Quality Grade Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedGrade}
              onChange={e => setSelectedGrade(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-bordercolor bg-offwhite text-charcoal focus:outline-none focus:border-primary"
            >
              <option value="All">All Quality Grades</option>
              <option value="A+ Export">A+ Export Grade</option>
              <option value="Grade A">Grade A Commercial</option>
              <option value="Grade B">Grade B Standard</option>
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-bordercolor bg-offwhite text-charcoal focus:outline-none focus:border-primary"
            >
              <option value="date">Harvest: Earliest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="qty-desc">Quantity: High to Low</option>
            </select>
          </div>
        </div>

        {/* Secondary Filter Row: Category Pills, Organic Checkbox, View Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-bordercolor">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3 py-1 rounded-full border transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-forest text-white border-forest font-semibold'
                    : 'bg-white text-secondary border-bordercolor hover:border-secondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Organic filter checkbox */}
            <label className="flex items-center gap-1.5 text-xs text-charcoal font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={organicOnly}
                onChange={e => setOrganicOnly(e.target.checked)}
                className="rounded text-primary focus:ring-primary h-3.5 w-3.5 border-bordercolor"
              />
              <span>Organic Only</span>
            </label>

            {/* Clear filters button */}
            {(search || selectedCategory !== 'All' || selectedGrade !== 'All' || selectedState !== 'All' || organicOnly) && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-rose-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}

            {/* Grid / List toggle */}
            <div className="hidden sm:flex items-center border border-bordercolor rounded-lg overflow-hidden bg-offwhite">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 transition ${viewMode === 'grid' ? 'bg-white text-primary shadow-xs' : 'text-secondary hover:text-charcoal'}`}
                title="Grid view"
              >
                <Grid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 transition ${viewMode === 'list' ? 'bg-white text-primary shadow-xs' : 'text-secondary hover:text-charcoal'}`}
                title="List view"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Results View */}
      {filteredCrops.length === 0 ? (
        <EmptyState
          title="No produce found matching your filters"
          description="Try broadening your search term, clearing location filters, or resetting quality criteria."
          actionLabel="Clear All Filters"
          onAction={handleResetFilters}
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCrops.map(crop => (
            <Card
              key={crop.id}
              hoverable
              onClick={() => navigate(`/marketplace/${crop.id}`)}
              className="p-0 overflow-hidden flex flex-col justify-between"
            >
              {/* Image banner */}
              <div className="relative h-48 bg-stone-100 overflow-hidden">
                <img
                  src={crop.imageUrl}
                  alt={crop.cropName}
                  className="w-full h-full object-cover transition duration-300 hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="primary" size="sm">
                    {crop.qualityGrade}
                  </Badge>
                </div>
                {crop.organicCertified && (
                  <div className="absolute top-3 right-3">
                    <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                      Organic
                    </span>
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-xs font-bold text-forest border border-bordercolor shadow-xs">
                  {formatINR(crop.expectedPricePerUnit)} / {crop.unit.slice(0, -1)}
                </div>
              </div>

              {/* Content Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-secondary">
                    <span>{crop.category}</span>
                    <span className="flex items-center gap-1 font-medium text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      {crop.verificationStatus}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-charcoal mt-1">{crop.cropName}</h3>
                  <p className="text-xs text-secondary">{crop.variety}</p>

                  <div className="mt-3.5 space-y-1.5 text-xs bg-offwhite p-3 rounded-xl border border-bordercolor">
                    <div className="flex justify-between">
                      <span className="text-secondary">Available Quantity:</span>
                      <span className="font-semibold text-charcoal">{crop.quantity} {crop.unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-secondary">Expected Harvest:</span>
                      <span className="font-medium text-charcoal flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-secondary" />
                        {formatDate(crop.harvestDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-secondary">Location:</span>
                      <span className="text-secondary flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-secondary" />
                        {crop.farmerLocation.district}, {crop.farmerLocation.state}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-secondary/90 line-clamp-2 mt-3 leading-relaxed">
                    {crop.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-bordercolor flex items-center justify-between">
                  <span className="text-xs font-semibold text-charcoal truncate">
                    {crop.farmerName}
                  </span>
                  <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                    View & Propose
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="space-y-3">
          {filteredCrops.map(crop => (
            <Card
              key={crop.id}
              hoverable
              onClick={() => navigate(`/marketplace/${crop.id}`)}
              className="p-4 flex flex-col sm:flex-row items-center gap-4 justify-between"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={crop.imageUrl}
                  alt={crop.cropName}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-charcoal">{crop.cropName}</h3>
                    <Badge variant="primary" size="sm">{crop.qualityGrade}</Badge>
                    {crop.organicCertified && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Organic
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-secondary mt-0.5">{crop.variety} • {crop.farmerName}</p>
                  <p className="text-xs text-secondary flex items-center gap-2 mt-1">
                    <span><MapPin className="w-3 h-3 inline mr-0.5" />{crop.farmerLocation.district}, {crop.farmerLocation.state}</span>
                    <span>•</span>
                    <span><Calendar className="w-3 h-3 inline mr-0.5" />Harvest: {formatDate(crop.harvestDate)}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-bordercolor">
                <div className="text-left sm:text-right">
                  <p className="text-base font-bold text-primary">
                    {formatINR(crop.expectedPricePerUnit)} <span className="text-xs font-normal text-secondary">/{crop.unit.slice(0, -1)}</span>
                  </p>
                  <p className="text-xs text-secondary font-medium">{crop.quantity} {crop.unit} available</p>
                </div>
                <Button variant="primary" size="sm" icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
                  Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Post Produce Modal */}
      <PostCropModal
        isOpen={postModalOpen}
        onClose={() => setPostModalOpen(false)}
      />
    </div>
  );
};

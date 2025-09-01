'use client';

import { useState } from 'react';
import { ScholarshipFilters } from '@/components/scholarships/scholarship-filters';
import { ScholarshipCard } from '@/components/scholarships/scholarship-card';
import { ScholarshipHeader } from '@/components/scholarships/scholarship-header';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

// Mock data - in production this would come from API
const mockScholarships = [
  {
    id: '1',
    title: 'Oxford Rhodes Scholarship',
    slug: 'oxford-rhodes-scholarship',
    summary: 'Full funding for graduate study at Oxford University',
    level: 'Masters',
    field: ['Any Field'],
    fundingType: 'Full',
    amount: '£50,000',
    currency: 'GBP',
    deadline: '2024-10-15',
    country: ['United Kingdom'],
    isPublished: true,
    viewCount: 1250,
    savedBy: [],
  },
  {
    id: '2',
    title: 'Chevening Scholarship',
    slug: 'chevening-scholarship',
    summary: 'UK government scholarship for future leaders',
    level: 'Masters',
    field: ['Any Field'],
    fundingType: 'Full',
    amount: '£45,000',
    currency: 'GBP',
    deadline: '2024-11-02',
    country: ['United Kingdom'],
    isPublished: true,
    viewCount: 2100,
    savedBy: [],
  },
  {
    id: '3',
    title: 'Mastercard Foundation Scholars Program',
    slug: 'mastercard-foundation-scholars',
    summary: 'Comprehensive scholarship for African students',
    level: 'Undergraduate',
    field: ['STEM', 'Business', 'Agriculture'],
    fundingType: 'Full',
    amount: '$60,000',
    currency: 'USD',
    deadline: '2024-12-15',
    country: ['USA', 'Canada'],
    isPublished: true,
    viewCount: 890,
    savedBy: [],
  },
];

export default function ScholarshipsPage() {
  const [scholarships, setScholarships] = useState(mockScholarships);
  const [filters, setFilters] = useState({
    search: '',
    level: '',
    field: '',
    country: '',
    fundingType: '',
    deadline: '',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ScholarshipHeader />
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <ScholarshipFilters 
              filters={filters}
              onFiltersChange={setFilters}
            />
          </div>

          {/* Results */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                Showing {scholarships.length} scholarships
              </p>
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option>Sort by Deadline</option>
                <option>Sort by Amount</option>
                <option>Sort by Relevance</option>
              </select>
            </div>

            <div className="grid gap-6">
              {scholarships.map((scholarship) => (
                <ScholarshipCard 
                  key={scholarship.id}
                  scholarship={scholarship}
                />
              ))}
            </div>

            {scholarships.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No scholarships found matching your criteria.</p>
                <p className="text-gray-500 mt-2">Try adjusting your filters.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
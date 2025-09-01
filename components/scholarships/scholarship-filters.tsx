'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Search, Filter } from 'lucide-react';

interface ScholarshipFiltersProps {
  filters: any;
  onFiltersChange: (filters: any) => void;
}

export function ScholarshipFilters({ filters, onFiltersChange }: ScholarshipFiltersProps) {
  const levels = ['Undergraduate', 'Masters', 'PhD', 'Postdoc'];
  const fields = [
    'Engineering & Technology',
    'Medicine & Health Sciences',
    'Business & Economics',
    'Natural Sciences',
    'Social Sciences',
    'Arts & Humanities',
    'Agriculture & Environmental Sciences',
    'Law',
    'Education',
  ];
  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 
    'Germany', 'Netherlands', 'Sweden', 'France', 'Switzerland'
  ];

  const handleFilterChange = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      level: '',
      field: '',
      country: '',
      fundingType: '',
      deadline: '',
    });
  };

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Filter className="w-5 h-5 mr-2" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label htmlFor="search">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              id="search"
              placeholder="Search scholarships..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Level */}
        <div className="space-y-2">
          <Label>Education Level</Label>
          <Select 
            value={filters.level} 
            onValueChange={(value) => handleFilterChange('level', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Field of Study */}
        <div className="space-y-2">
          <Label>Field of Study</Label>
          <Select 
            value={filters.field} 
            onValueChange={(value) => handleFilterChange('field', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select field" />
            </SelectTrigger>
            <SelectContent>
              {fields.map((field) => (
                <SelectItem key={field} value={field}>
                  {field}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Country */}
        <div className="space-y-2">
          <Label>Country</Label>
          <Select 
            value={filters.country} 
            onValueChange={(value) => handleFilterChange('country', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Funding Type */}
        <div className="space-y-2">
          <Label>Funding Type</Label>
          <Select 
            value={filters.fundingType} 
            onValueChange={(value) => handleFilterChange('fundingType', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select funding" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Full">Full Funding</SelectItem>
              <SelectItem value="Partial">Partial Funding</SelectItem>
              <SelectItem value="Tuition">Tuition Only</SelectItem>
              <SelectItem value="Living">Living Expenses Only</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Deadline */}
        <div className="space-y-2">
          <Label>Application Deadline</Label>
          <Select 
            value={filters.deadline} 
            onValueChange={(value) => handleFilterChange('deadline', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">Next 30 days</SelectItem>
              <SelectItem value="60">Next 60 days</SelectItem>
              <SelectItem value="90">Next 3 months</SelectItem>
              <SelectItem value="180">Next 6 months</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button 
          variant="outline" 
          className="w-full" 
          onClick={clearFilters}
        >
          Clear All Filters
        </Button>
      </CardContent>
    </Card>
  );
}
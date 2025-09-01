'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  ExternalLink, 
  Calendar, 
  DollarSign, 
  MapPin, 
  GraduationCap,
  Clock,
  Eye
} from 'lucide-react';
import { toast } from 'sonner';

interface Scholarship {
  id: string;
  title: string;
  slug: string;
  summary: string;
  level: string;
  field: string[];
  fundingType: string;
  amount: string;
  deadline: string;
  country: string[];
  viewCount: number;
}

interface ScholarshipCardProps {
  scholarship: Scholarship;
}

export function ScholarshipCard({ scholarship }: ScholarshipCardProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const daysUntilDeadline = Math.ceil(
    (new Date(scholarship.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const getUrgencyColor = (days: number) => {
    if (days <= 30) return 'bg-red-100 text-red-800';
    if (days <= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsSaved(!isSaved);
      toast.success(isSaved ? 'Scholarship removed from saved' : 'Scholarship saved successfully');
    } catch (error) {
      toast.error('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 group">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <Link href={`/scholarships/${scholarship.slug}`}>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                {scholarship.title}
              </h3>
            </Link>
            <p className="text-gray-600 mb-3 leading-relaxed">
              {scholarship.summary}
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSave}
            disabled={isLoading}
            className={isSaved ? 'text-red-500 hover:text-red-600' : 'text-gray-400 hover:text-red-500'}
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Scholarship Details */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <GraduationCap className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">{scholarship.level}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">{scholarship.amount}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">{scholarship.country[0]}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">{scholarship.viewCount} views</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {scholarship.level}
          </Badge>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            {scholarship.fundingType} Funding
          </Badge>
          {scholarship.field.slice(0, 2).map((field) => (
            <Badge key={field} variant="outline" className="text-xs">
              {field}
            </Badge>
          ))}
        </div>

        {/* Deadline and Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              Deadline: {new Date(scholarship.deadline).toLocaleDateString()}
            </span>
            <Badge className={`text-xs ${getUrgencyColor(daysUntilDeadline)}`}>
              {daysUntilDeadline} days left
            </Badge>
          </div>

          <div className="flex items-center space-x-2">
            <Link href={`/scholarships/${scholarship.slug}`}>
              <Button size="sm" variant="outline">
                View Details
                <ExternalLink className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
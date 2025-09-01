'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, FileText, ArrowRight, Download, RotateCcw } from 'lucide-react';

interface Assessment {
  id: string;
  name: string;
  description: string;
  duration: number;
  questions: number;
  icon: any;
  color: string;
  status: 'available' | 'completed' | 'in_progress';
  lastTaken?: string;
  score?: number;
}

interface AssessmentCardProps {
  assessment: Assessment;
}

export function AssessmentCard({ assessment }: AssessmentCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusBadge = () => {
    switch (assessment.status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'in_progress':
        return <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>;
      default:
        return <Badge variant="outline">Available</Badge>;
    }
  };

  const getActionButton = () => {
    switch (assessment.status) {
      case 'completed':
        return (
          <div className="flex space-x-2">
            <Link href={`/reports/${assessment.id}-latest`}>
              <Button size="sm" variant="outline">
                <FileText className="w-4 h-4 mr-1" />
                View Report
              </Button>
            </Link>
            <Link href={`/assessments/${assessment.id}`}>
              <Button size="sm" variant="ghost">
                <RotateCcw className="w-4 h-4 mr-1" />
                Retake
              </Button>
            </Link>
          </div>
        );
      case 'in_progress':
        return (
          <Link href={`/assessments/${assessment.id}`}>
            <Button size="sm" className="bg-green-600 hover:bg-green-700">
              Continue Test
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        );
      default:
        return (
          <Link href={`/assessments/${assessment.id}`}>
            <Button size="sm" className="bg-green-600 hover:bg-green-700">
              Start Assessment
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        );
    }
  };

  return (
    <Card 
      className="hover:shadow-lg transition-all duration-300 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-lg ${assessment.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <assessment.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {assessment.name}
              </h3>
              {getStatusBadge()}
            </div>
          </div>
          
          {assessment.status === 'completed' && assessment.score && (
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">{assessment.score}%</div>
              <div className="text-xs text-gray-500">Your Score</div>
            </div>
          )}
        </div>

        <p className="text-gray-600 mb-4 leading-relaxed">
          {assessment.description}
        </p>

        {/* Assessment Info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{assessment.duration} minutes</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <FileText className="w-4 h-4" />
            <span>{assessment.questions} questions</span>
          </div>
        </div>

        {/* Progress Bar for In Progress */}
        {assessment.status === 'in_progress' && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>65%</span>
            </div>
            <Progress value={65} className="h-2" />
          </div>
        )}

        {/* Last Taken Info */}
        {assessment.lastTaken && (
          <div className="text-sm text-gray-500 mb-4">
            Last taken: {new Date(assessment.lastTaken).toLocaleDateString()}
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-between items-center">
          {getActionButton()}
        </div>
      </CardContent>
    </Card>
  );
}
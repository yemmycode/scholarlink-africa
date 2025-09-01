'use client';

import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { AssessmentCard } from '@/components/assessments/assessment-card';
import { AssessmentHistory } from '@/components/assessments/assessment-history';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, TrendingUp, Target, Users, Lightbulb } from 'lucide-react';

export default function AssessmentsPage() {
  const assessments = [
    {
      id: 'aptitude',
      name: 'Cognitive Aptitude Test',
      description: 'Measure your logical reasoning, numerical ability, and verbal comprehension skills.',
      duration: 45,
      questions: 60,
      icon: Brain,
      color: 'bg-blue-100 text-blue-600',
      status: 'available',
      lastTaken: null,
    },
    {
      id: 'big5',
      name: 'Personality Assessment (Big Five)',
      description: 'Understand your personality traits and how they influence your academic and career choices.',
      duration: 30,
      questions: 50,
      icon: Users,
      color: 'bg-purple-100 text-purple-600',
      status: 'completed',
      lastTaken: '2024-01-15',
      score: 85,
    },
    {
      id: 'riasec',
      name: 'Career Interest Assessment (RIASEC)',
      description: 'Discover careers and fields of study that align with your interests and passions.',
      duration: 25,
      questions: 40,
      icon: Target,
      color: 'bg-green-100 text-green-600',
      status: 'available',
      lastTaken: null,
    },
    {
      id: 'vark',
      name: 'Learning Style Assessment (VARK)',
      description: 'Identify your preferred learning modalities to optimize your study approach.',
      duration: 15,
      questions: 20,
      icon: Lightbulb,
      color: 'bg-yellow-100 text-yellow-600',
      status: 'available',
      lastTaken: null,
    },
    {
      id: 'eq',
      name: 'Emotional Intelligence Assessment',
      description: 'Evaluate your emotional awareness and interpersonal skills for academic success.',
      duration: 20,
      questions: 30,
      icon: TrendingUp,
      color: 'bg-orange-100 text-orange-600',
      status: 'available',
      lastTaken: null,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Psychometric Assessments
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Take comprehensive assessments to better understand yourself and make informed decisions 
            about your academic and career path. Get detailed PDF reports with personalized recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Assessments Grid */}
          <div className="lg:col-span-2">
            <div className="grid gap-6">
              {assessments.map((assessment) => (
                <AssessmentCard 
                  key={assessment.id}
                  assessment={assessment}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Assessment Benefits</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Personalized career recommendations</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Detailed PDF reports with insights</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Scholarship matching based on results</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2"></div>
                    <span>Study strategy recommendations</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <AssessmentHistory />
          </div>
        </div>
      </main>
    </div>
  );
}
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, Brain, Users, FileText, Star, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export function QuickActions() {
  const actions = [
    {
      title: 'Find Scholarships',
      description: 'Search for new opportunities',
      icon: Search,
      href: '/scholarships',
      color: 'bg-green-600 hover:bg-green-700',
    },
    {
      title: 'Take Assessment',
      description: 'Discover your strengths',
      icon: Brain,
      href: '/assessments',
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      title: 'Book Mentor',
      description: 'Get expert guidance',
      icon: Users,
      href: '/mentors',
      color: 'bg-purple-600 hover:bg-purple-700',
    },
    {
      title: 'Get SOP Review',
      description: 'Polish your application',
      icon: FileText,
      href: '/services',
      color: 'bg-orange-600 hover:bg-orange-700',
    },
    {
      title: 'Upgrade to Premium',
      description: 'Unlock all features',
      icon: Star,
      href: '/premium',
      color: 'bg-yellow-600 hover:bg-yellow-700',
    },
    {
      title: 'Refer Friends',
      description: 'Earn rewards',
      icon: TrendingUp,
      href: '/referrals',
      color: 'bg-pink-600 hover:bg-pink-700',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action, index) => (
          <Link key={index} href={action.href}>
            <Button
              variant="ghost"
              className="w-full justify-start p-4 h-auto hover:bg-gray-50"
            >
              <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center mr-3`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="font-medium text-gray-900">{action.title}</div>
                <div className="text-sm text-gray-600">{action.description}</div>
              </div>
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
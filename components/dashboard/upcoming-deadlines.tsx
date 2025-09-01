import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export function UpcomingDeadlines() {
  const deadlines = [
    {
      id: 1,
      title: 'Chevening Scholarship',
      deadline: '2024-02-15',
      daysLeft: 12,
      status: 'saved',
      urgency: 'high',
    },
    {
      id: 2,
      title: 'Commonwealth Scholarship',
      deadline: '2024-02-28',
      daysLeft: 25,
      status: 'in_progress',
      urgency: 'medium',
    },
    {
      id: 3,
      title: 'Mastercard Foundation',
      deadline: '2024-03-15',
      daysLeft: 40,
      status: 'saved',
      urgency: 'low',
    },
  ];

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'saved': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-orange-100 text-orange-800';
      case 'applied': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
        <Link href="/scholarships?view=deadlines">
          <Button variant="ghost" size="sm">
            View All
            <ExternalLink className="w-4 h-4 ml-1" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {deadlines.map((deadline) => (
            <div key={deadline.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-gray-900 leading-tight">
                  {deadline.title}
                </h4>
                <Badge className={`text-xs ${getUrgencyColor(deadline.urgency)}`}>
                  {deadline.daysLeft} days
                </Badge>
              </div>
              
              <div className="flex items-center space-x-2 mb-3">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {new Date(deadline.deadline).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <Badge className={`text-xs ${getStatusColor(deadline.status)}`}>
                  {deadline.status.replace('_', ' ')}
                </Badge>
                <Link href={`/scholarships/${deadline.id}`}>
                  <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
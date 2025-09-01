import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, BookOpen, Users, Clock } from 'lucide-react';

export function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: 'scholarship',
      title: 'Saved Oxford Rhodes Scholarship',
      description: 'Full funding for graduate study',
      time: '2 hours ago',
      icon: Award,
      badge: 'New',
      badgeColor: 'bg-green-100 text-green-800',
    },
    {
      id: 2,
      type: 'assessment',
      title: 'Completed RIASEC Interest Assessment',
      description: 'Results available in reports section',
      time: '1 day ago',
      icon: BookOpen,
      badge: 'Completed',
      badgeColor: 'bg-blue-100 text-blue-800',
    },
    {
      id: 3,
      type: 'mentorship',
      title: 'Mentor Session with Dr. Adebayo',
      description: 'Discussed PhD application strategy',
      time: '3 days ago',
      icon: Users,
      badge: 'Completed',
      badgeColor: 'bg-purple-100 text-purple-800',
    },
    {
      id: 4,
      type: 'deadline',
      title: 'Chevening Scholarship Deadline',
      description: 'Application deadline in 15 days',
      time: '1 week ago',
      icon: Clock,
      badge: 'Reminder',
      badgeColor: 'bg-orange-100 text-orange-800',
    },
    {
      id: 5,
      type: 'scholarship',
      title: 'Applied to Mastercard Foundation',
      description: 'Application submitted successfully',
      time: '2 weeks ago',
      icon: Award,
      badge: 'Applied',
      badgeColor: 'bg-yellow-100 text-yellow-800',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <activity.icon className="w-5 h-5 text-gray-600" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-gray-900 truncate">
                    {activity.title}
                  </h4>
                  <Badge className={`text-xs ${activity.badgeColor}`}>
                    {activity.badge}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  {activity.description}
                </p>
                <p className="text-xs text-gray-500">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function AdminStats() {
  const stats = [
    {
      title: 'Total Revenue',
      value: '₦2,450,000',
      change: '+12.5%',
      changeType: 'positive',
      period: 'vs last month',
    },
    {
      title: 'Active Users',
      value: '8,342',
      change: '+18.2%',
      changeType: 'positive',
      period: 'vs last month',
    },
    {
      title: 'Premium Subscribers',
      value: '1,234',
      change: '+25.1%',
      changeType: 'positive',
      period: 'vs last month',
    },
    {
      title: 'Conversion Rate',
      value: '14.8%',
      change: '-2.1%',
      changeType: 'negative',
      period: 'vs last month',
    },
    {
      title: 'Scholarships Applied',
      value: '3,567',
      change: '+8.7%',
      changeType: 'positive',
      period: 'this month',
    },
    {
      title: 'Assessments Taken',
      value: '2,891',
      change: '+15.3%',
      changeType: 'positive',
      period: 'this month',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {stat.title}
            </CardTitle>
            <div className={`flex items-center space-x-1 text-sm ${
              stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}>
              {stat.changeType === 'positive' ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{stat.change}</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stat.value}
            </div>
            <p className="text-xs text-gray-600">
              {stat.period}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function RevenueChart() {
  const data = [
    { month: 'Jul', revenue: 125000 },
    { month: 'Aug', revenue: 180000 },
    { month: 'Sep', revenue: 240000 },
    { month: 'Oct', revenue: 320000 },
    { month: 'Nov', revenue: 410000 },
    { month: 'Dec', revenue: 680000 },
    { month: 'Jan', revenue: 950000 },
  ];

  const formatCurrency = (value: number) => `₦${(value / 1000).toFixed(0)}K`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={formatCurrency} />
            <Tooltip formatter={(value: number) => [formatCurrency(value), 'Revenue']} />
            <Bar dataKey="revenue" fill="#16A34A" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
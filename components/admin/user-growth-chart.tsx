'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function UserGrowthChart() {
  const data = [
    { month: 'Jul', users: 1200 },
    { month: 'Aug', users: 1800 },
    { month: 'Sep', users: 2400 },
    { month: 'Oct', users: 3200 },
    { month: 'Nov', users: 4100 },
    { month: 'Dec', users: 5600 },
    { month: 'Jan', users: 8342 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Growth</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="users" 
              stroke="#16A34A" 
              strokeWidth={3}
              dot={{ fill: '#16A34A', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
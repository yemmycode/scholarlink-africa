import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, Download } from 'lucide-react';

export function RecentOrders() {
  const orders = [
    {
      id: 'ORD-001',
      customer: 'Adaora Okafor',
      email: 'adaora@example.com',
      product: 'Premium Pass',
      amount: '₦10,000',
      status: 'paid',
      provider: 'paystack',
      date: '2024-01-20',
    },
    {
      id: 'ORD-002',
      customer: 'Kwame Asante',
      email: 'kwame@example.com',
      product: 'SOP Review Service',
      amount: '₦7,000',
      status: 'paid',
      provider: 'flutterwave',
      date: '2024-01-19',
    },
    {
      id: 'ORD-003',
      customer: 'Nomsa Mthembu',
      email: 'nomsa@example.com',
      product: 'Premium Pass',
      amount: 'R370',
      status: 'pending',
      provider: 'paystack',
      date: '2024-01-19',
    },
    {
      id: 'ORD-004',
      customer: 'Ibrahim Kone',
      email: 'ibrahim@example.com',
      product: 'CV Polish Service',
      amount: '₦5,000',
      status: 'failed',
      provider: 'flutterwave',
      date: '2024-01-18',
    },
  ];

  const getStatusBadge = (status: string) => {
    const colors = {
      paid: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      failed: 'bg-red-100 text-red-800',
      refunded: 'bg-gray-100 text-gray-800',
    };
    
    return (
      <Badge className={colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Recent Orders</CardTitle>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-600">Order ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Customer</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Product</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Provider</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-mono text-sm">{order.id}</td>
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-900">{order.customer}</div>
                      <div className="text-sm text-gray-600">{order.email}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">{order.product}</td>
                  <td className="py-3 px-4 font-semibold">{order.amount}</td>
                  <td className="py-3 px-4">{getStatusBadge(order.status)}</td>
                  <td className="py-3 px-4 capitalize text-sm">{order.provider}</td>
                  <td className="py-3 px-4 text-sm">
                    {new Date(order.date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
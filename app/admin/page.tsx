'use client';

import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { AdminStats } from '@/components/admin/admin-stats';
import { RecentOrders } from '@/components/admin/recent-orders';
import { UserGrowthChart } from '@/components/admin/user-growth-chart';
import { RevenueChart } from '@/components/admin/revenue-chart';

export default function AdminDashboard() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (!session || !session.user?.roles?.includes('ADMIN')) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Monitor platform performance, manage users, and track key metrics
          </p>
        </div>

        <div className="space-y-8">
          {/* Stats Overview */}
          <AdminStats />

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <UserGrowthChart />
            <RevenueChart />
          </div>

          {/* Recent Activity */}
          <RecentOrders />
        </div>
      </main>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Check, 
  Crown, 
  Zap, 
  Shield, 
  Star, 
  Users, 
  BookOpen, 
  MessageCircle,
  Download,
  Calendar
} from 'lucide-react';
import { toast } from 'sonner';

export default function PremiumPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('NGN');

  const features = [
    {
      icon: Crown,
      title: 'Priority Access',
      description: 'Get first access to new scholarships and opportunities',
    },
    {
      icon: Users,
      title: 'Expert Mentorship',
      description: '1-on-1 sessions with successful alumni and industry experts',
    },
    {
      icon: BookOpen,
      title: 'Premium Resources',
      description: 'Access exclusive templates, guides, and success strategies',
    },
    {
      icon: MessageCircle,
      title: 'Priority Support',
      description: '24/7 premium support via chat, email, and WhatsApp',
    },
    {
      icon: Download,
      title: 'Unlimited Downloads',
      description: 'Download all templates, reports, and resources',
    },
    {
      icon: Calendar,
      title: 'Advanced Planning',
      description: 'Smart deadline tracking and application planning tools',
    },
  ];

  const pricing = {
    NGN: { amount: 10000, symbol: '₦', label: 'Nigerian Naira' },
    ZAR: { amount: 370, symbol: 'R', label: 'South African Rand' },
    USD: { amount: 12, symbol: '$', label: 'US Dollar' },
  };

  const handlePurchase = async () => {
    setIsLoading(true);
    try {
      // Mock payment initiation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In production, this would redirect to payment provider
      toast.success('Redirecting to payment...');
      
      // Simulate payment process
      setTimeout(() => {
        toast.success('Payment successful! Welcome to Premium!');
        setIsLoading(false);
      }, 2000);
      
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4" />
            <span>Most Popular</span>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ScholarLink Africa Premium Pass
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Unlock everything you need to secure scholarships and study abroad. 
            One-time payment, lifetime access.
          </p>
        </div>

        {/* Pricing Card */}
        <Card className="mb-12 shadow-xl border-2 border-green-200">
          <CardHeader className="text-center bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
            <div className="flex items-center justify-center mb-4">
              <Crown className="w-8 h-8 text-yellow-400" />
            </div>
            <CardTitle className="text-2xl">Premium Pass</CardTitle>
            <div className="text-center mt-4">
              {/* Currency Selector */}
              <div className="flex justify-center space-x-2 mb-4">
                {Object.entries(pricing).map(([currency, info]) => (
                  <button
                    key={currency}
                    onClick={() => setSelectedCurrency(currency)}
                    className={`px-3 py-1 rounded-full text-sm transition-colors ${
                      selectedCurrency === currency
                        ? 'bg-white/20 text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {currency}
                  </button>
                ))}
              </div>
              
              <div className="text-5xl font-bold mb-2">
                {pricing[selectedCurrency as keyof typeof pricing].symbol}
                {pricing[selectedCurrency as keyof typeof pricing].amount.toLocaleString()}
              </div>
              <p className="text-green-100">One-time payment • Lifetime access</p>
            </div>
          </CardHeader>
          
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              onClick={handlePurchase}
              disabled={isLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-semibold"
            >
              {isLoading ? 'Processing...' : `Get Premium Pass Now - ${pricing[selectedCurrency as keyof typeof pricing].symbol}${pricing[selectedCurrency as keyof typeof pricing].amount.toLocaleString()}`}
              <Zap className="w-5 h-5 ml-2" />
            </Button>

            <div className="text-center mt-6 space-y-2">
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>30-Day Guarantee</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Payment powered by Paystack, Flutterwave, and Stripe
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Success Stories */}
        <Card>
          <CardHeader>
            <CardTitle>Success Stories from Premium Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: 'Chinelo Okonkwo',
                  school: 'Harvard University',
                  amount: '$85,000',
                  image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=300',
                },
                {
                  name: 'Kwame Boateng',
                  school: 'Stanford University',
                  amount: '$70,000',
                  image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
                },
                {
                  name: 'Amara Sesay',
                  school: 'Cambridge University',
                  amount: '£45,000',
                  image: 'https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg?auto=compress&cs=tinysrgb&w=300',
                },
              ].map((story, index) => (
                <div key={index} className="text-center">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h4 className="font-semibold text-gray-900">{story.name}</h4>
                  <p className="text-sm text-gray-600">{story.school}</p>
                  <Badge className="bg-green-100 text-green-800 mt-2">
                    {story.amount} scholarship
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

export function CTASection() {
  const benefits = [
    'Access to 500+ curated scholarships',
    'Comprehensive psychometric assessments',
    'Expert mentorship and career guidance',
    'Professional document review services',
    'Premium templates and resources',
    'Priority customer support',
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-green-600 to-green-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Transform Your Future?
        </h2>
        <p className="text-xl text-green-100 mb-8">
          Join the Premium Pass community and get everything you need to succeed in your international education journey.
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6 text-left">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                <span className="text-white">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-center">
            <span className="text-3xl font-bold text-yellow-400">₦10,000</span>
            <span className="text-white text-lg ml-2">one-time payment</span>
          </div>
          
          <Link href="/auth/signup">
            <Button 
              size="lg" 
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-12 py-4 text-lg"
            >
              Get Premium Pass Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          
          <p className="text-green-100 text-sm">
            30-day money-back guarantee • Secure payment with Paystack
          </p>
        </div>
      </div>
    </section>
  );
}
import { Card, CardContent } from '@/components/ui/card';
import { 
  Search, 
  Brain, 
  Users, 
  FileText, 
  Award, 
  TrendingUp,
  Shield,
  Globe
} from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Search,
      title: 'Smart Scholarship Discovery',
      description: 'AI-powered search and filtering to find scholarships that match your profile, field of study, and career goals.',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Brain,
      title: 'Psychometric Assessments',
      description: 'Comprehensive personality, aptitude, and interest tests with detailed PDF reports and career guidance.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Users,
      title: 'Expert Mentorship',
      description: 'Connect with successful alumni and industry experts for personalized guidance and career advice.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: FileText,
      title: 'Admissions Support',
      description: 'Professional SOP writing, CV optimization, and document review services to strengthen your applications.',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Award,
      title: 'Premium Resources',
      description: 'Access exclusive templates, webinars, and success stories with our Premium Pass membership.',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description: 'Monitor your application progress, deadlines, and achievements with our comprehensive dashboard.',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Shield,
      title: 'Secure & Trusted',
      description: 'Bank-grade security for your documents and data, with GDPR compliance and data protection.',
      color: 'bg-indigo-100 text-indigo-600',
    },
    {
      icon: Globe,
      title: 'Global Opportunities',
      description: 'Access scholarships from universities across Europe, North America, Asia, and Australia.',
      color: 'bg-teal-100 text-teal-600',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Study Abroad
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From scholarship discovery to visa support, we provide comprehensive tools 
            and resources to help African students achieve their international education dreams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 shadow-lg"
            >
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
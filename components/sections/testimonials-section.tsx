import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Adaora Okafor',
      role: 'Oxford University Student',
      country: 'Nigeria',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'ScholarLink Africa changed my life. The psychometric assessment helped me understand my strengths, and the mentorship program guided me through the Oxford application process. I received a full scholarship!',
    },
    {
      name: 'Kwame Asante',
      role: 'MIT Graduate Student',
      country: 'Ghana',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'The SOP review service was incredible. My mentor helped me craft a compelling story that secured my admission to MIT with funding. The investment in Premium Pass paid off 100x.',
    },
    {
      name: 'Nomsa Mthembu',
      role: 'Cambridge University Student',
      country: 'South Africa',
      image: 'https://images.pexels.com/photos/3194521/pexels-photo-3194521.jpeg?auto=compress&cs=tinysrgb&w=400',
      content: 'The platform made scholarship hunting so much easier. I found 15+ relevant opportunities and got accepted to Cambridge. The deadline reminders and application tracking were game-changers.',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories from African Students
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of African students who have successfully secured scholarships 
            and admissions to top universities worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <Quote className="w-8 h-8 text-green-600 mb-4" />
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {testimonial.content}
                </p>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-sm text-green-600">{testimonial.country}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
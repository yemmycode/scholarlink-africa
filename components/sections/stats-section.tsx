export function StatsSection() {
  const stats = [
    { value: '₦2.5B+', label: 'Scholarships Secured' },
    { value: '10,000+', label: 'Students Helped' },
    { value: '50+', label: 'Countries Reached' },
    { value: '95%', label: 'Success Rate' },
  ];

  return (
    <section className="py-16 bg-green-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-green-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
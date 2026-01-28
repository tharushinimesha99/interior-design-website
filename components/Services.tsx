export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🏠',
      title: 'Residential Design',
      description: 'Create your perfect home with personalized interior design solutions that reflect your lifestyle.',
    },
    {
      id: 2,
      icon: '🏢',
      title: 'Commercial Design',
      description: 'Transform your business space into a professional environment that impresses clients and boosts productivity.',
    },
    {
      id: 3,
      icon: '🎨',
      title: 'Consultation',
      description: 'Expert advice on color schemes, furniture selection, and space planning tailored to your needs.',
    },
    {
      id: 4,
      icon: '✨',
      title: 'Full Renovation',
      description: 'Complete renovation services from concept to completion with attention to every detail.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Our Services
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg max-w-2xl mx-auto">
          We offer comprehensive interior design services to meet all your needs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

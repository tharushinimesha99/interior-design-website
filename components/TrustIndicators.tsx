export default function TrustIndicators() {
  const indicators = [
    {
      id: 1,
      icon: '🏆',
      number: '15+',
      label: 'Years of Experience',
    },
    {
      id: 2,
      icon: '🎖️',
      number: '25+',
      label: 'Awards & Recognition',
    },
    {
      id: 3,
      icon: '✅',
      number: '500+',
      label: 'Completed Projects',
    },
    {
      id: 4,
      icon: '😊',
      number: '98%',
      label: 'Client Satisfaction',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Why Choose Ravo-Studio?
        </h2>
        <p className="text-center text-gray-300 mb-12 text-lg max-w-2xl mx-auto">
          Our proven track record speaks for itself
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {indicators.map((indicator) => (
            <div
              key={indicator.id}
              className="text-center p-6 border-l-4 border-yellow-500 hover:border-yellow-400 transition-colors duration-300"
            >
              <div className="text-5xl mb-4">{indicator.icon}</div>
              <p className="text-4xl md:text-5xl font-bold text-yellow-500 mb-2">
                {indicator.number}
              </p>
              <p className="text-lg text-gray-300">{indicator.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-white/10 rounded-lg backdrop-blur text-center">
          <p className="text-lg leading-relaxed">
            Every project is a testament to our commitment to excellence, creativity, and client satisfaction.
            We do not just design spaces—we create experiences.
          </p>
        </div>
      </div>
    </section>
  )
}

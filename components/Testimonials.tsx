export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      role: 'Homeowner',
      image: '👩‍💼',
      text: 'Ravo-Studio transformed our living space completely! The team listened to every detail and created a home that exceeds our expectations. Highly recommended!',
      rating: 5,
    },
    {
      id: 2,
      name: 'James Anderson',
      role: 'Business Owner',
      image: '👨‍💼',
      text: 'Professional, creative, and efficient. They redesigned our office and our clients have noticed the difference. The team went above and beyond our expectations.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emily Richardson',
      role: 'Homeowner',
      image: '👩‍🦰',
      text: 'From consultation to completion, the experience was seamless. They understood my vision and brought it to life beautifully. Worth every penny!',
      rating: 5,
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Client Testimonials
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          See what our satisfied clients have to say
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">&quot;{testimonial.text}&quot;</p>
              <div className="flex items-center">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-yellow-500">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
          Ready to Transform Your Space?
        </h2>
        <p className="text-lg md:text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
          Get a free consultation with our design experts. Let's discuss your project and bring your vision to life.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 text-lg">
            Start Your Project
          </button>
          <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 text-lg">
            Schedule Consultation
          </button>
        </div>

        <p className="mt-8 text-gray-800">
          📞 Call us: <span className="font-bold">(555) 123-4567</span> | 📧 Email: <span className="font-bold">hello@ravostudio.com</span>
        </p>
      </div>
    </section>
  )
}

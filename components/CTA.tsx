export default function CTA() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-600 overflow-hidden">
      {/* Organic pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <pattern
            id="organic-pattern-cta"
            x="0"
            y="0"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="25" cy="25" r="20" fill="white" opacity="0.5" />
            <circle cx="75" cy="75" r="15" fill="white" opacity="0.3" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#organic-pattern-cta)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 relative">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg md:text-xl text-cyan-50 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get a free consultation with our design experts. Let&apos;s discuss your project and bring your vision to life.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">
            <button className="group px-8 py-4 bg-white text-cyan-600 font-bold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg">
              <span className="flex items-center justify-center gap-2">
                Start Your Project
                <svg
                  className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-cyan-600 transition-all duration-300 text-lg">
              Schedule Consultation
            </button>
          </div>

          {/* Contact info with icons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 text-white text-sm md:text-base">
            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 text-cyan-100"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.26.559.738 1.272 1.398 1.931.66.66 1.372 1.138 1.931 1.398l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 4 14.18 4 9.5V5a1 1 0 011-1h2.153z" />
              </svg>
              <span>
                Call us: <span className="font-bold">+1 (555) 123-4567</span>
              </span>
            </div>

            <div className="hidden md:block w-px h-6 bg-white/30"></div>

            <div className="flex items-center gap-3">
              <svg
                className="w-6 h-6 text-cyan-100"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              <span>
                Email: <span className="font-bold">hello@ravostudio.com</span>
              </span>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mt-10 pt-10 border-t border-white/30 text-cyan-50 text-sm">
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              No Obligation
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Free Design Tips
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Instant Booking
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
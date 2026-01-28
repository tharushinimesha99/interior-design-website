'use client';

export default function Introduction() {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-white via-cyan-50/30 to-white overflow-hidden">
      {/* Flowing water-inspired background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#67e8f9', stopOpacity: 0.1}} />
              <stop offset="100%" style={{stopColor: '#0ea5e9', stopOpacity: 0.1}} />
            </linearGradient>
          </defs>
          <path d="M0,160 Q320,120 640,160 T1280,160 L1280,0 L0,0 Z" fill="url(#wave-gradient)" />
          <path d="M0,200 Q320,240 640,200 T1280,200 L1280,0 L0,0 Z" fill="url(#wave-gradient)" opacity="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        {/* Nature badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white border-2 border-cyan-200 rounded-full shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            </div>
            <span className="text-sm font-semibold text-gray-700">Transforming Spaces Since 2010</span>
          </div>
        </div>

        {/* Main headline with organic emphasis */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-[1.1]">
            Your Space Should
            <br />
            <span className="relative inline-block">
              <span className="relative z-10">Make You Feel</span>
              <svg className="absolute -bottom-2 left-0 w-full h-4" viewBox="0 0 300 12" preserveAspectRatio="none">
                <path d="M0,6 Q75,0 150,6 T300,6" stroke="#06b6d4" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            Something <span className="relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-600">
                Extraordinary
              </span>
            </span>
            <br />
            <span className="text-4xl md:text-5xl text-gray-600">Every Single Day</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            That&apos;s exactly what we create at{' '}
            <span className="font-semibold text-cyan-600">Ravo-Studio</span>interiors that don&apos;t just look beautiful, but transform how you live, work, and feel.
          </p>
        </div>

        {/* Testimonial with organic card design */}
        <div className="relative max-w-6xl mx-auto mb-20">
          <div className="relative">
            {/* Organic shape background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-cyan-50 rounded-[3rem] transform rotate-1"></div>

            <div className="relative bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-cyan-100/50 border border-cyan-100">
              <div className="grid md:grid-cols-3 gap-8 items-center mb-10">
                {/* Avatar cluster with nature theme */}
                <div className="flex flex-col items-center md:items-start gap-4">
                  <div className="relative">
                    <div className="flex -space-x-3">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-300 via-cyan-400 to-cyan-500 border-4 border-white shadow-xl"></div>
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-300 via-blue-400 to-blue-500 border-4 border-white shadow-xl"></div>
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-300 via-teal-400 to-teal-500 border-4 border-white shadow-xl"></div>
                    </div>
                    {/* Floating particles effect */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
                  </div>
                  <div>
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">5.0 Rating</p>
                  </div>
                </div>

                {/* Testimonial text */}
                <div className="md:col-span-2">
                  <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed mb-4">
                    &quot;Ravo-Studio did not just redesign our home they gave us a space that finally feels like us. The attention to detail and understanding of our family&apos;s needs was incredible.&quot;
                  </p>
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="font-bold text-gray-900 text-lg">Sarah &amp; Michael Chen</p>
                      <p className="text-sm text-gray-500">Residential Project, 2024</p>
                    </div>
                    <div className="ml-auto">
                      <div className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold rounded-full shadow-lg">
                        VERIFIED CLIENT
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats with flowing dividers */}
              <div className="relative">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent"></div>
                <div className="grid grid-cols-3 gap-6 pt-10">
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-bold mb-2">
                      <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-600 to-blue-600">
                        500+
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 font-medium uppercase tracking-wide">Happy Clients</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-bold mb-2">
                      <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-600 to-blue-600">
                        15
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 font-medium uppercase tracking-wide">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-bold mb-2">
                      <span className="text-transparent bg-clip-text bg-gradient-to-br from-cyan-600 to-blue-600">
                        4.9
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 font-medium uppercase tracking-wide">Average Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose - Nature-inspired grid */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Clients Choose{' '}
              <span className="text-cyan-600">Ravo-Studio</span>
            </h2>
            <div className="flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 rounded-full"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                ),
                title: 'We Actually Listen',
                description:
                  'Your vision isn&apos;t just a checklist item—it&apos;s our starting point. We dive deep into understanding your lifestyle, preferences, and dreams before sketching a single line.',
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                ),
                title: 'Design That Works',
                description:
                  'Beautiful spaces that don&apos;t function well are just pretty mistakes. We balance aesthetics with practical living, ensuring every element serves a purpose.',
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                ),
                title: 'Transparent Process',
                description:
                  'No surprises, no hidden costs. You&apos;ll know exactly what&apos;s happening, when, and why at every stage of your project.',
              },
              {
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                ),
                title: 'Award-Winning Excellence',
                description:
                  'Our team&apos;s expertise is recognized industry-wide, but what matters most is that your finished space exceeds your expectations.',
              },
            ].map((item, index) => (
              <div key={index} className="group relative">
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>

                <div className="relative bg-white border-2 border-cyan-100 rounded-3xl p-8 group-hover:border-cyan-300 transition-all">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-cyan-200 group-hover:scale-110 transition-transform">
                      <svg
                        className="w-7 h-7 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        {item.icon}
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA with nature-inspired design */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-600 rounded-3xl p-12 md:p-16 shadow-2xl shadow-cyan-200 overflow-hidden">
            {/* Organic pattern overlay */}
            <div className="absolute inset-0 opacity-10">
              <svg
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <pattern
                  id="organic-pattern"
                  x="0"
                  y="0"
                  width="100"
                  height="100"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="25" cy="25" r="20" fill="white" opacity="0.5" />
                  <circle cx="75" cy="75" r="15" fill="white" opacity="0.3" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#organic-pattern)" />
              </svg>
            </div>

            <div className="relative text-center text-white">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Transform Your Space?
              </h3>
              <p className="text-xl mb-8 text-cyan-50">
                Let&apos;s create something truly special together
              </p>

              <button className="group px-10 py-5 bg-white text-cyan-600 font-bold text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
                <span className="flex items-center justify-center gap-3">
                  Schedule Your Free Consultation
                  <svg
                    className="w-6 h-6 group-hover:translate-x-2 transition-transform"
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

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mt-8 text-cyan-50 text-sm">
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
        </div>
      </div>
    </section>
  );
}
'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-slate-200'
          : 'bg-white/98 backdrop-blur-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 lg:py-5">
          {/* Logo */}
          <Link href="/" className="group">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg blur-sm opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-500 via-blue-500 to-slate-700 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-md shadow-cyan-300/40">
                  <span className="text-white font-bold text-2xl">R</span>
                </div>
              </div>
              <span className="text-2xl lg:text-3xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-slate-700 bg-clip-text text-transparent">
                  Ravo
                </span>
                <span className="text-slate-500">-Studio</span>
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2">
            {[
              { name: 'Home', href: '/' },
              { name: 'About', href: '/about' },
              { name: 'Portfolio', href: '/portfolio' },
              { name: 'Services', href: '/services' },
              { name: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative px-5 py-2.5 text-slate-700 font-semibold text-[15px] tracking-wide group overflow-hidden"
              >
                <span className="relative z-10 group-hover:text-cyan-600 transition-colors duration-300">
                  {item.name}
                </span>
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-slate-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <button className="relative px-8 py-3 font-bold text-[15px] text-white bg-gradient-to-r from-cyan-500 via-blue-500 to-slate-700 rounded-full overflow-hidden group shadow-lg shadow-cyan-300/40 hover:shadow-cyan-400/60 transition-all duration-300">
              <span className="relative z-10 tracking-wide">Get Free Quote</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-slate-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-[2.5px] bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`w-6 h-[2.5px] bg-blue-500 rounded-full transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-6 h-[2.5px] bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-slate-50/98 backdrop-blur-lg border-t border-cyan-200/50 px-6 py-6 space-y-2">
          {[
            { name: 'Home', href: '/' },
            { name: 'About', href: '/about' },
            { name: 'Portfolio', href: '/portfolio' },
            { name: 'Services', href: '/services' },
            { name: 'Contact', href: '/contact' },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block px-5 py-3.5 text-slate-700 font-semibold rounded-xl hover:bg-gradient-to-r hover:from-cyan-100 hover:to-blue-100 transition-all duration-300 border border-cyan-200/40 hover:border-cyan-400/60 hover:shadow-md hover:shadow-cyan-200/40"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4">
            <button className="w-full px-6 py-4 font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-500 to-slate-700 rounded-full hover:from-cyan-600 hover:via-blue-600 hover:to-slate-800 transition-all duration-300 shadow-lg shadow-cyan-300/40">
              Get Free Quote
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
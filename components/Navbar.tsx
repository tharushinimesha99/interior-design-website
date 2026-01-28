'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full bg-white shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl md:text-3xl font-bold text-gray-900">
          Ravo<span className="text-yellow-500">-Studio</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className="text-gray-700 hover:text-yellow-500 font-medium transition">
            Home
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-yellow-500 font-medium transition">
            About
          </Link>
          <Link href="/portfolio" className="text-gray-700 hover:text-yellow-500 font-medium transition">
            Portfolio
          </Link>
          <Link href="/services" className="text-gray-700 hover:text-yellow-500 font-medium transition">
            Services
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-yellow-500 font-medium transition">
            Contact
          </Link>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded-lg transition">
            Get Free Quote
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-900 text-2xl"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col gap-4 px-4 py-4">
            <Link href="/" className="text-gray-700 hover:text-yellow-500 font-medium">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-yellow-500 font-medium">
              About
            </Link>
            <Link href="/portfolio" className="text-gray-700 hover:text-yellow-500 font-medium">
              Portfolio
            </Link>
            <Link href="/services" className="text-gray-700 hover:text-yellow-500 font-medium">
              Services
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-yellow-500 font-medium">
              Contact
            </Link>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-6 rounded-lg transition w-full">
              Get Free Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

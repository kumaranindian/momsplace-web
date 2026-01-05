import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Mom's Place</h3>
                <p className="text-sm text-gray-300">Pre-Playschool</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Nurturing young minds with love, care, and quality education in a safe and stimulating environment.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-pink-500 cursor-pointer" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-500 cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-pink-500 cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:text-pink-500">About Us</Link></li>
              <li><Link href="/programs" className="text-gray-300 hover:text-pink-500">Programs</Link></li>
              <li><Link href="/gallery" className="text-gray-300 hover:text-pink-500">Gallery</Link></li>
              <li><Link href="/testimonials" className="text-gray-300 hover:text-pink-500">Testimonials</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-pink-500">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Programs</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Nursery (1.5-2.5 years)</span></li>
              <li><span className="text-gray-300">Pre-KG (2.5-3.5 years)</span></li>
              <li><span className="text-gray-300">Kindergarten (3.5-5 years)</span></li>
              <li><span className="text-gray-300">Daycare Services</span></li>
              <li><span className="text-gray-300">Summer Programs</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-pink-500 mt-0.5" />
                <div>
                  <p className="text-gray-300">No.61, Santhoshstreet</p>
                  <p className="text-gray-300">VGP Shanthi Nagar</p>
                  <p className="text-gray-300">Pallikaranai, Chennai-600100</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-pink-500" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-pink-500" />
                <span className="text-gray-300">info@momsplacepreschool.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-pink-500" />
                <span className="text-gray-300">Mon-Fri: 8:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Mom's Place Pre-Playschool. All rights reserved. | 
            <Link href="/privacy" className="hover:text-pink-500 ml-1">Privacy Policy</Link> | 
            <Link href="/terms" className="hover:text-pink-500 ml-1">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

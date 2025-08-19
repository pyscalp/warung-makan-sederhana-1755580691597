import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4">Warung Sederhana</h3>
          <p className="text-gray-200">
            Menyajikan masakan rumahan lezat dengan harga terjangkau dan suasana nyaman untuk keluarga Anda.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Informasi Kontak</h3>
          <ul className="space-y-2">
            <li className="flex items-center">
              <MapPin size={20} className="mr-2 text-accent" />
              Jl. Kenangan Indah No. 123, Kota Bahagia
            </li>
            <li className="flex items-center">
              <Phone size={20} className="mr-2 text-accent" />
              (021) 123-4567
            </li>
            <li className="flex items-center">
              <Mail size={20} className="mr-2 text-accent" />
              info@warungsederhana.com
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Jam Operasional</h3>
          <ul className="space-y-2">
            <li className="flex items-center">
              <Clock size={20} className="mr-2 text-accent" />
              Senin - Jumat: 09:00 - 21:00
            </li>
            <li className="flex items-center">
              <Clock size={20} className="mr-2 text-accent" />
              Sabtu - Minggu: 08:00 - 22:00
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
        &copy; {new Date().getFullYear()} Warung Makan Sederhana. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
import React from 'react'
import SectionHeader from '../components/SectionHeader'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Hubungi Kami"
          subtitle="Kami siap melayani Anda. Jangan ragu untuk menghubungi kami!"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            className="bg-white rounded-lg shadow-lg p-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-primary mb-6">Informasi Kontak</h3>
            <ul className="space-y-6 text-lg text-gray-700">
              <li className="flex items-start">
                <MapPin size={28} className="mr-4 text-accent flex-shrink-0" />
                <div>
                  <span className="font-bold">Alamat:</span>
                  <p>Jl. Kenangan Indah No. 123, RT.001/RW.002, Kel. Bahagia, Kec. Damai, Kota Bahagia, 12345</p>
                </div>
              </li>
              <li className="flex items-start">
                <Phone size={28} className="mr-4 text-accent flex-shrink-0" />
                <div>
                  <span className="font-bold">Telepon:</span>
                  <p>(021) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start">
                <Mail size={28} className="mr-4 text-accent flex-shrink-0" />
                <div>
                  <span className="font-bold">Email:</span>
                  <p>info@warungsederhana.com</p>
                </div>
              </li>
              <li className="flex items-start">
                <Clock size={28} className="mr-4 text-accent flex-shrink-0" />
                <div>
                  <span className="font-bold">Jam Operasional:</span>
                  <p>Senin - Jumat: 09:00 - 21:00 WIB</p>
                  <p>Sabtu - Minggu: 08:00 - 22:00 WIB</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-white rounded-lg shadow-lg p-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-primary mb-6">Kirim Pesan kepada Kami</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Nama Anda"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="email@contoh.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">
                  Pesan Anda
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out shadow-md"
              >
                Kirim Pesan
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact
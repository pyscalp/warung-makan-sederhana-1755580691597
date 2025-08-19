import React from 'react'
import SectionHeader from '../components/SectionHeader'
import { motion } from 'framer-motion'
import { Users, Heart, Check } from 'lucide-react'

const About = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Tentang Warung Makan Sederhana"
          subtitle="Kisah di Balik Setiap Hidangan Lezat"
        />

        <motion.div
          className="bg-white rounded-lg shadow-lg p-8 mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-semibold text-secondary mb-6">Filosofi Kami</h3>
          <p className="text-gray-700 leading-relaxed text-lg mb-4">
            Warung Makan Sederhana berawal dari kecintaan kami terhadap masakan rumahan yang otentik dan keinginan untuk berbagi kelezatan tersebut dengan lebih banyak orang. Kami percaya bahwa makanan adalah jembatan untuk kebersamaan dan kebahagiaan. Oleh karena itu, setiap hidangan yang kami sajikan tidak hanya lezat, tetapi juga membawa nuansa kehangatan dan kenyamanan seperti di rumah sendiri.
          </p>
          <p className="text-gray-700 leading-relaxed text-lg">
            Kami berkomitmen untuk menggunakan bahan-bahan segar berkualitas tinggi, diolah dengan resep turun-temurun yang telah teruji, dan disajikan dengan senyum tulus. Kami ingin setiap kunjungan Anda menjadi pengalaman yang menyenangkan dan memuaskan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="bg-white rounded-lg shadow-lg p-8 text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Users size={60} className="text-primary mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-primary mb-3">Keluarga & Komunitas</h4>
            <p className="text-gray-600">
              Kami membangun tempat ini sebagai wadah bagi keluarga dan teman untuk berkumpul, berbagi cerita, dan menikmati hidangan bersama.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-lg shadow-lg p-8 text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Heart size={60} className="text-accent mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-accent mb-3">Cinta dalam Setiap Sajian</h4>
            <p className="text-gray-600">
              Setiap hidangan kami disiapkan dengan sepenuh hati, memastikan rasa dan kualitas terbaik untuk Anda.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-lg shadow-lg p-8 text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Check size={60} className="text-secondary mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-secondary mb-3">Kualitas Terjamin</h4>
            <p className="text-gray-600">
              Kami hanya menggunakan bahan-bahan segar dan berkualitas tinggi untuk menjaga standar rasa kami.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default About
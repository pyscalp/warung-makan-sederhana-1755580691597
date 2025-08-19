import React from 'react'
import HeroSection from '../components/HeroSection'
import SectionHeader from '../components/SectionHeader'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <div className="bg-gray-50">
      <HeroSection />

      <section className="container mx-auto px-4 py-16">
        <SectionHeader
          title="Selamat Datang di Warung Makan Sederhana"
          subtitle="Tempat di mana kehangatan keluarga bertemu dengan kelezatan masakan rumahan."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="text-gray-700 leading-relaxed">
            <p className="mb-4 text-lg">
              Warung Makan Sederhana adalah impian keluarga kami untuk menyajikan hidangan lezat dan otentik yang mengingatkan Anda pada masakan ibu di rumah. Kami percaya bahwa makanan yang baik tidak harus mahal, dan suasana yang nyaman adalah kunci untuk pengalaman bersantap yang tak terlupakan.
            </p>
            <p className="mb-4 text-lg">
              Setiap hidangan kami dibuat dengan cinta, menggunakan bahan-bahan segar pilihan dari petani lokal. Dari nasi goreng yang gurih hingga soto ayam yang hangat, setiap suapan adalah perayaan rasa dan tradisi.
            </p>
            <p className="text-lg">
              Datang dan rasakan sendiri kehangatan dan kelezatan di Warung Makan Sederhana. Kami menantikan kedatangan Anda dan keluarga!
            </p>
          </div>
          <div className="relative">
            <img
              src="/images/food-shot-1.svg"
              alt="Delicious Food"
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
            <div className="absolute -bottom-4 -right-4 bg-accent text-white p-4 rounded-lg shadow-lg text-center">
              <p className="text-xl font-bold">Rasa Otentik</p>
              <p className="text-sm">Sejak 2020</p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

export default Home
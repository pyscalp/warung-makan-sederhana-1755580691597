import React from 'react'
import SectionHeader from '../components/SectionHeader'
import { motion } from 'framer-motion'

const galleryImages = [
  { id: 1, src: '/images/interior-1.svg', alt: 'Suasana Warung Makan', title: 'Suasana Nyaman' },
  { id: 2, src: '/images/food-shot-1.svg', alt: 'Hidangan Nasi Goreng', title: 'Nasi Goreng Spesial' },
  { id: 3, src: '/images/ayam-bakar.svg', alt: 'Ayam Bakar Madu', title: 'Ayam Bakar Madu' },
  { id: 4, src: '/images/soto-ayam.svg', alt: 'Soto Ayam Lamongan', title: 'Soto Ayam Hangat' },
  { id: 5, src: '/images/es-teh.svg', alt: 'Es Teh Manis', title: 'Minuman Segar' },
  { id: 6, src: '/images/mendoan.svg', alt: 'Tempe Mendoan', title: 'Cemilan Favorit' },
]

const Gallery = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Galeri Warung Makan Sederhana"
          subtitle="Lihat Lebih Dekat Kelezatan dan Suasana Kami"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative group rounded-lg overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl font-semibold">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery
import React from 'react'
import SectionHeader from '../components/SectionHeader'
import MenuItemCard from '../components/MenuItemCard'
import { motion } from 'framer-motion'

const menuItems = [
  {
    id: 1,
    name: 'Nasi Goreng Spesial',
    description: 'Nasi goreng dengan bumbu rahasia, telur, ayam suwir, dan kerupuk.',
    price: 'Rp 25.000',
    image: '/images/nasi-goreng.svg',
    rating: 4.8,
    category: 'makanan-utama'
  },
  {
    id: 2,
    name: 'Ayam Bakar Madu',
    description: 'Ayam bakar empuk dengan olesan madu manis gurih, disajikan dengan sambal.',
    price: 'Rp 35.000',
    image: '/images/ayam-bakar.svg',
    rating: 4.9,
    category: 'makanan-utama'
  },
  {
    id: 3,
    name: 'Soto Ayam Lamongan',
    description: 'Soto ayam kuah kuning khas Lamongan dengan koya dan telur rebus.',
    price: 'Rp 28.000',
    image: '/images/soto-ayam.svg',
    rating: 4.7,
    category: 'makanan-utama'
  },
  {
    id: 4,
    name: 'Es Teh Manis',
    description: 'Teh pilihan disajikan dingin dengan gula asli.',
    price: 'Rp 8.000',
    image: '/images/es-teh.svg',
    rating: 4.5,
    category: 'minuman'
  },
  {
    id: 5,
    name: 'Jus Jeruk Segar',
    description: 'Perasan jeruk asli tanpa tambahan pengawet.',
    price: 'Rp 15.000',
    image: '/images/jus-jeruk.svg',
    rating: 4.6,
    category: 'minuman'
  },
  {
    id: 6,
    name: 'Tempe Mendoan',
    description: 'Tempe goreng tepung khas Banyumas, renyah di luar lembut di dalam.',
    price: 'Rp 12.000',
    image: '/images/mendoan.svg',
    rating: 4.7,
    category: 'cemilan'
  },
]

const Services = () => {
  const categories = ['Makanan Utama', 'Minuman', 'Cemilan']

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Menu Warung Makan Sederhana"
          subtitle="Pilihan Hidangan Lezat untuk Seluruh Keluarga"
        />

        {categories.map((category) => (
          <div key={category} className="mb-16">
            <h3 className="text-3xl font-bold text-secondary mb-8 text-center md:text-left">{category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems
                .filter(item => item.category === category.toLowerCase().replace(' ', '-'))
                .map((item, index) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
import React from 'react'
import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

const MenuItemCard = ({ item }) => {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-secondary mb-2">{item.name}</h3>
        <p className="text-gray-700 mb-4">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-primary text-xl font-bold">{item.price}</span>
          <div className="flex items-center text-yellow-500">
            <Star size={18} fill="currentColor" stroke="none" />
            <span className="ml-1 text-gray-600">{item.rating}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default MenuItemCard
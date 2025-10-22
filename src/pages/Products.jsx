import React, { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'
import ProductCard from '../components/ProductCard' // Ensure this is imported

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // ✅ NEW STATE: for filtering
  const [selectedCategory, setSelectedCategory] = useState('All') 

  // Placeholder API endpoint
  const endpoint = 'https://example.com/api/products'

  // Fallback static data (6 products) - (Content remains the same, omitted for brevity)
  const fallbackData = [
    // ... [6 product objects with "category" defined] ...
    { name: 'Tactical Surveillance Camera', description: '...', category: 'Defense & Security', pictures: ['https://picsum.photos/seed/surveillance/800/600'] },
    { name: 'CyberShield SOC Platform', description: '...', category: 'Cybersecurity', pictures: ['https://picsum.photos/seed/datacenter/800/600'] },
    { name: 'Secure Military Radio Network', description: '...', category: 'Telecommunications', pictures: ['https://picsum.photos/seed/radiocomms/800/600'] },
    { name: 'Mobile Command Vehicle Integration', description: '...', category: 'Critical Infrastructure', pictures: ['https://picsum.photos/seed/commandcenter/800/600'] },
    { name: 'Advanced Drone Neutralizer', description: '...', category: 'Defense & Security', pictures: ['https://picsum.photos/seed/antidrone/800/600'] },
    { name: 'Fiber Optic Network Deployment', description: '...', category: 'Telecommunications', pictures: ['https://picsum.photos/seed/fiberoptic/800/600'] },
  ]; // Note: The actual full array of fallback data must be present here

  useEffect(() => {
    const fetchProductsData = async () => {
      try {
        const res = await axios.get(endpoint, { timeout: 5000 }) 
        
        if (Array.isArray(res.data) && res.data.length > 0) {
          setProducts(res.data)
          setError(null) 
        } else {
          setProducts(fallbackData)
          setError('API returned no products. Showing sample data instead.')
        }
      } catch (err) {
        setProducts(fallbackData)
        setError('Unable to connect to the API. Showing sample products instead.')
      } finally {
        setLoading(false)
      }
    }
    fetchProductsData()
  }, [])

  // ✅ NEW: Calculate unique categories
  const categories = useMemo(() => {
    const unique = new Set(products.map(p => p.category));
    return ['All', ...Array.from(unique)];
  }, [products]);

  // ✅ NEW: Filter products based on selectedCategory
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return products;
    }
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);


  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
    }),
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-24 pb-20">
      {/* Hero Section */}
      <section className="text-center px-6 mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-gatec-navy"
        >
          Our Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
        >
          Discover advanced technologies and solutions that empower defense, cybersecurity,
          and communication systems worldwide.
        </motion.p>
      </section>

      {/* ✅ NEW: Category Filter Bar */}
      {!loading && products.length > 0 && (
        <div className="container mx-auto px-6 mb-10 flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 shadow-sm ${
                selectedCategory === cat
                  ? 'bg-gatec-accent text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Loading / Error */}
      {loading && (
        <div className="text-center text-gray-500 text-lg mt-20">Loading products...</div>
      )}
      {error && (
        <div className="text-center text-red-500 font-semibold text-base mt-10">{error}</div>
      )}
      
      {/* Products Grid - NOW USES FILTERED PRODUCTS */}
      {!loading && filteredProducts.length > 0 && (
        <section className="container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((p, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
            >
              <img
                src={p.pictures?.[0] || '/hero.jpg'}
                alt={p.name}
                className="w-full h-56 object-cover rounded-t-xl"
              />
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-gatec-navy">{p.name}</h3>
                <p className="text-gray-600 mt-2 flex-1">{p.description}</p>
                <p className="text-sm text-gray-500 mt-3 italic">{p.category}</p>
                <a
                  href="/contact"
                  className="mt-6 inline-block bg-gatec-accent hover:bg-gatec-navy text-white px-5 py-2 rounded-md font-medium text-sm text-center transition"
                >
                  Learn More
                </a>
              </div>
            </motion.div>
          ))}
        </section>
      )}
      
      {!loading && filteredProducts.length === 0 && selectedCategory !== 'All' && (
        <div className="text-center text-gray-600 text-lg mt-20">No products found in the selected category ({selectedCategory}).</div>
      )}
    </div>
  )
}
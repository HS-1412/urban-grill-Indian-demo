import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, ShoppingBag } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import DishCard from '../components/DishCard'
import { categories, menuItems } from '../data/menuData'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  return (
    <PageTransition>
      <PageHero
        eyebrow="Culinary Artistry"
        title="Our Menu"
        subtitle="A refined selection of Indian dishes crafted from the finest seasonal ingredients, prepared with precision and served with elegance."
        image="https://images.unsplash.com/photo-1559528896-c5310744cce8?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          {/* Search + Filters */}
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-14">
            <div className="relative w-full lg:max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-400" size={18} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
                className="input-luxe pl-11"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-center">
              <SlidersHorizontal className="text-gold-400 mr-1 hidden sm:block" size={18} />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-sans uppercase tracking-wider transition-all duration-300 border ${
                    activeCategory === cat
                      ? 'bg-gold-gradient text-charcoal-900 border-transparent font-semibold'
                      : 'border-white/15 text-charcoal-300 hover:border-gold-400/50 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <p className="text-charcoal-400 font-sans text-sm">
              Showing <span className="text-gold-400">{filteredItems.length}</span> {filteredItems.length === 1 ? 'dish' : 'dishes'} · Prices in ₹ (INR), inclusive of taxes
            </p>
            <div className="flex items-center gap-2 text-charcoal-400 font-sans text-xs uppercase tracking-wider">
              <span>Also available for delivery on</span>
              <a href="https://www.zomato.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 transition-colors">
                <ShoppingBag size={13} /> Zomato
              </a>
              <span>&amp;</span>
              <a href="https://www.swiggy.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 transition-colors">
                <ShoppingBag size={13} /> Swiggy
              </a>
            </div>
          </div>

          {/* Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((dish, i) => (
                <DishCard key={dish.id} dish={dish} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="font-display text-2xl text-charcoal-300 mb-2">No dishes found</p>
              <p className="text-charcoal-500 font-body text-lg">Try adjusting your search or filters.</p>
            </motion.div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}

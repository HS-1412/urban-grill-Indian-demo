import { motion } from 'framer-motion'
import { Flame, Leaf, Star } from 'lucide-react'

export default function DishCard({ dish, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group glass-panel overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {dish.popular && (
            <span className="flex items-center gap-1 bg-gold-gradient text-charcoal-900 text-[11px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Star size={11} fill="currentColor" /> Popular
            </span>
          )}
          {dish.vegetarian && (
            <span className="flex items-center gap-1 bg-emerald-500/90 text-white text-[11px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Leaf size={11} /> Veg
            </span>
          )}
          {dish.spicy && (
            <span className="flex items-center gap-1 bg-red-500/90 text-white text-[11px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Flame size={11} /> Spicy
            </span>
          )}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-xl text-white leading-snug">{dish.name}</h3>
          <span className="font-display text-xl text-gold-400 whitespace-nowrap">₹{dish.price.toLocaleString('en-IN')}</span>
        </div>
        <p className="text-charcoal-400 font-body text-base leading-relaxed flex-1">{dish.description}</p>
        <span className="mt-4 inline-block w-fit text-[11px] uppercase tracking-[0.2em] text-charcoal-500 font-sans border-t border-white/10 pt-3">
          {dish.category}
        </span>
      </div>
    </motion.div>
  )
}

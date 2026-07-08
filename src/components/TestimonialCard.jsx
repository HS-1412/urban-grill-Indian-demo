import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-panel p-8 flex flex-col h-full relative"
    >
      <Quote className="text-gold-500/30 mb-4" size={36} />
      <p className="font-body text-lg text-charcoal-200 leading-relaxed italic flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-1 my-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={15} className="text-gold-400" fill="currentColor" />
        ))}
      </div>
      <div className="flex items-center gap-4 pt-4 border-t border-white/10">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          loading="lazy"
          className="w-12 h-12 rounded-full object-cover border-2 border-gold-400/40"
        />
        <div>
          <p className="font-sans font-semibold text-white text-sm">{testimonial.name}</p>
          <p className="font-sans text-charcoal-400 text-xs">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

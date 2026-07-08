import { motion } from 'framer-motion'
import { UtensilsCrossed, Home } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop"
            alt="Dim restaurant ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-950/90" />
        </div>

        <div className="relative container-luxe text-center flex flex-col items-center gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <UtensilsCrossed className="text-gold-400" size={48} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-8xl sm:text-9xl gold-text font-bold"
          >
            404
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="heading-md text-white"
          >
            This Table Doesn&apos;t Exist
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="body-luxe max-w-md"
          >
            The page you&apos;re looking for may have been moved or no longer exists. Let&apos;s get you back to the dining room.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Button to="/" icon={Home}>Back to Home</Button>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}

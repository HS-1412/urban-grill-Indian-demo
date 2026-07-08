import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <div className="glass-panel p-8 sm:p-12 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-center lg:text-left max-w-md">
          <h3 className="font-display text-2xl sm:text-3xl text-white mb-2">Join Our Inner Circle</h3>
          <p className="text-charcoal-300 font-body text-lg">
            Subscribe for exclusive offers, chef&apos;s specials and first access to seasonal tasting menus.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full lg:w-auto flex-1 max-w-md">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="input-luxe flex-1"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-4 bg-gold-gradient text-charcoal-900 font-sans font-semibold text-sm uppercase tracking-widest rounded-lg whitespace-nowrap"
            >
              Subscribe <Send size={16} />
            </motion.button>
          </div>
          {error && <p className="text-red-400 text-sm mt-2 font-sans">{error}</p>}
          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-gold-400 text-sm mt-2 font-sans flex items-center gap-2"
            >
              <CheckCircle2 size={16} /> Thank you for subscribing!
            </motion.p>
          )}
        </form>
      </div>
    </div>
  )
}

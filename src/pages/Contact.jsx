import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, User, ShoppingBag } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'

const initialForm = { name: '', email: '', message: '' }

const hours = [
  { day: 'Monday – Thursday', time: '12:30 PM – 3:30 PM, 7:00 PM – 11:00 PM' },
  { day: 'Friday – Saturday', time: '12:30 PM – 3:30 PM, 7:00 PM – 11:30 PM' },
  { day: 'Sunday', time: '12:00 PM – 4:00 PM, 7:00 PM – 11:00 PM' },
]

const deliveryPartners = [
  { name: 'Order on Zomato', href: 'https://www.zomato.com' },
  { name: 'Order on Swiggy', href: 'https://www.swiggy.com' },
]

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Please enter a valid email.'
    if (!form.message.trim() || form.message.trim().length < 10) newErrors.message = 'Please enter a message (min 10 characters).'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm(initialForm)
      setTimeout(() => setSubmitted(false), 6000)
    }
  }

  return (
    <PageTransition>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out for reservations, private events, or any inquiries."
        image="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 flex flex-col items-center text-center gap-3"
          >
            <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center">
              <MapPin className="text-charcoal-900" size={22} />
            </div>
            <h3 className="font-display text-lg text-white">Our Location</h3>
            <p className="text-charcoal-400 font-body text-base">14th Road, Bandra West, Mumbai, Maharashtra 400050</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-8 flex flex-col items-center text-center gap-3"
          >
            <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center">
              <Phone className="text-charcoal-900" size={22} />
            </div>
            <h3 className="font-display text-lg text-white">Call Us</h3>
            <p className="text-charcoal-400 font-body text-base">+91 98765 43210</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-8 flex flex-col items-center text-center gap-3"
          >
            <div className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center">
              <Mail className="text-charcoal-900" size={22} />
            </div>
            <h3 className="font-display text-lg text-white">Email Us</h3>
            <p className="text-charcoal-400 font-body text-base">reservations@urbangrill.in</p>
          </motion.div>
        </div>

        <div className="container-luxe grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Map + hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="relative rounded-2xl overflow-hidden h-72 border border-white/10">
              <div className="absolute inset-0 bg-charcoal-800 flex flex-col items-center justify-center gap-3">
                <MapPin className="text-gold-400" size={36} />
                <p className="text-charcoal-300 font-sans text-sm">Map preview unavailable in this environment</p>
                <p className="text-charcoal-500 font-sans text-xs">14th Road, Bandra West, Mumbai, Maharashtra 400050</p>
              </div>
            </div>

            <div className="glass-panel p-6">
              <div className="flex items-center gap-3 mb-5">
                <Clock className="text-gold-400" size={20} />
                <h3 className="font-display text-lg text-white">Opening Hours</h3>
              </div>
              <ul className="space-y-3">
                {hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between font-body text-lg border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-charcoal-300">{h.day}</span>
                    <span className="text-gold-400">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-sans font-semibold text-sm uppercase tracking-widest py-4 rounded-full hover:opacity-90 transition-opacity duration-300"
            >
              <MessageCircle size={19} /> Chat on WhatsApp
            </a>

            <div className="grid grid-cols-2 gap-3">
              {deliveryPartners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-gold-400/50 text-gold-300 font-sans font-semibold text-xs uppercase tracking-widest py-3.5 rounded-full hover:bg-gold-400/10 transition-all duration-300"
                >
                  <ShoppingBag size={15} /> {partner.name}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="glass-panel p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center py-16"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-gold-gradient flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 className="text-charcoal-900" size={38} />
                    </motion.div>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">Message sent successfully.</h3>
                    <p className="text-charcoal-400 font-body text-lg max-w-md">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    noValidate
                  >
                    <h3 className="font-display text-2xl text-white mb-1">Send Us a Message</h3>
                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <User size={15} className="text-gold-400" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="input-luxe"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Mail size={15} className="text-gold-400" /> Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="input-luxe"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <MessageCircle size={15} className="text-gold-400" /> Message
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="How can we help you?"
                        className="input-luxe resize-none"
                      />
                      {errors.message && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.message}</p>}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="btn-gold w-full sm:w-auto mt-2"
                    >
                      Send Message <Send size={16} />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}

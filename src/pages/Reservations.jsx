import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Phone, Users, Calendar, Clock, MessageSquare, CheckCircle2, Send } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  guests: '2',
  date: '',
  time: '',
  request: '',
}

const timeSlots = ['12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM']

export default function Reservations() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!/^[\d+\-\s()]{7,20}$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.date) {
      newErrors.date = 'Please select a date.'
    }
    if (!form.time) {
      newErrors.time = 'Please select a time.'
    }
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
        eyebrow="Book Your Table"
        title="Reservations"
        subtitle="Secure your table for an unforgettable evening of exquisite dining and impeccable service."
        image="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <span className="eyebrow">Dining Experience</span>
              <h2 className="heading-md text-white mt-5">Reserve Your Evening</h2>
              <p className="body-luxe mt-5">
                Whether it&apos;s an intimate dinner, a celebration, or a business gathering, our team is dedicated to crafting a seamless and memorable experience tailored to your occasion.
              </p>
            </div>

            <div className="glass-panel p-6 space-y-5">
              <div className="flex items-start gap-4">
                <Clock className="text-gold-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Reservation Hours</p>
                  <p className="text-charcoal-400 font-body text-base">12:30 PM – 3:30 PM &amp; 7:00 PM – 11:00 PM Daily</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="text-gold-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Large Parties</p>
                  <p className="text-charcoal-400 font-body text-base">For groups of 9 or more, please contact us directly.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-gold-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Need Assistance?</p>
                  <p className="text-charcoal-400 font-body text-base">+91 98765 43210</p>
                </div>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop"
              alt="Elegant table setting"
              className="rounded-2xl object-cover w-full h-56"
            />
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="glass-panel p-8 sm:p-10 relative overflow-hidden">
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
                    <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">Reservation request received.</h3>
                    <p className="text-charcoal-400 font-body text-lg max-w-md">
                      Thank you for choosing Urban Grill. Our reservations team will confirm your booking via email shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    noValidate
                  >
                    <div className="sm:col-span-2">
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <User size={15} className="text-gold-400" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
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
                        placeholder="jane@example.com"
                        className="input-luxe"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Phone size={15} className="text-gold-400" /> Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="input-luxe"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Users size={15} className="text-gold-400" /> Guests
                      </label>
                      <select name="guests" value={form.guests} onChange={handleChange} className="input-luxe appearance-none">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <option key={i} value={i + 1} className="bg-charcoal-900">
                            {i + 1} {i + 1 === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Calendar size={15} className="text-gold-400" /> Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        min={today}
                        value={form.date}
                        onChange={handleChange}
                        className="input-luxe"
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Clock size={15} className="text-gold-400" /> Time
                      </label>
                      <select name="time" value={form.time} onChange={handleChange} className="input-luxe appearance-none">
                        <option value="" className="bg-charcoal-900">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot} className="bg-charcoal-900">{slot}</option>
                        ))}
                      </select>
                      {errors.time && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.time}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <MessageSquare size={15} className="text-gold-400" /> Special Request (optional)
                      </label>
                      <textarea
                        name="request"
                        value={form.request}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Anniversary, dietary restrictions, seating preference..."
                        className="input-luxe resize-none"
                      />
                    </div>

                    <div className="sm:col-span-2 mt-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="btn-gold w-full sm:w-auto"
                      >
                        Confirm Reservation <Send size={16} />
                      </motion.button>
                    </div>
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

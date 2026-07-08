import { motion } from 'framer-motion'
import { ChevronDown, UtensilsCrossed, Award, ChefHat, Instagram, ArrowRight, ShoppingBag } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import DishCard from '../components/DishCard'
import TestimonialCard from '../components/TestimonialCard'
import StatCounter from '../components/StatCounter'
import Newsletter from '../components/Newsletter'
import { menuItems } from '../data/menuData'
import { testimonials } from '../data/testimonials'
import { awards } from '../data/awards'
import { instagramImages } from '../data/awards'

const featured = menuItems.filter((d) => d.popular).slice(0, 4)

export default function Home() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop"
            alt="Urban Grill luxury interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/80 via-charcoal-950/50 to-charcoal-950" />
          <div className="absolute inset-0 bg-charcoal-950/30" />
        </div>

        <div className="relative container-luxe pt-16">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="eyebrow"
            >
              India&apos;s Award-Winning Fine Dining
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="heading-xl text-white mt-6"
            >
              An Extraordinary <span className="gold-text italic font-normal">Indian</span> Culinary Journey Awaits
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="body-luxe mt-6 max-w-xl"
            >
              Where centuries-old Indian culinary tradition meets timeless elegance. Experience exquisite tandoor, curry and biryani craftsmanship with impeccable service in the heart of Mumbai.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <Button to="/reservations" icon={ArrowRight}>Reserve a Table</Button>
              <Button to="/menu" variant="outline">View Menu</Button>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-charcoal-400 text-xs uppercase tracking-[0.3em] font-sans">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown className="text-gold-400" size={22} />
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="relative bg-charcoal-950 py-16 border-y border-white/10">
        <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-10">
          <StatCounter end={14} suffix="+" label="Years of Excellence" />
          <StatCounter end={5} suffix="+" label="National Awards" />
          <StatCounter end={48} suffix="k+" label="Guests Served" />
          <StatCounter end={4} suffix=".8★" label="Rating on Zomato & Swiggy" />
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Chef's Selection"
            title="Featured Dishes"
            description="A curated selection of our most celebrated creations, each dish telling its own story of passion and precision."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {featured.map((dish, i) => (
              <DishCard key={dish.id} dish={dish} index={i} />
            ))}
          </div>
          <div className="flex justify-center mt-14">
            <Button to="/menu" variant="outline" icon={ArrowRight}>Explore Full Menu</Button>
          </div>
        </div>
      </section>

      {/* CHEF SECTION */}
      <section className="section-padding bg-charcoal-950 overflow-hidden">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=900&auto=format&fit=crop"
                alt="Executive Chef Vikram Malhotra"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 glass-panel px-6 py-5 flex items-center gap-4 shadow-gold-lg">
              <ChefHat className="text-gold-400" size={32} />
              <div>
                <p className="text-white font-display text-lg leading-none">14+ Years</p>
                <p className="text-charcoal-400 text-xs font-sans uppercase tracking-widest mt-1">Tandoor Mastery</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Meet Our Chef</span>
            <h2 className="heading-lg text-white mt-6">Vikram Malhotra</h2>
            <p className="body-luxe mt-6">
              With over fourteen years of experience across acclaimed kitchens in Delhi, Lucknow and Hyderabad, Chef Vikram brings an unparalleled mastery of the tandoor and dum cooking to every plate. His philosophy centers on honoring regional Indian traditions while refining them for the modern palate.
            </p>
            <p className="body-luxe mt-4">
              &ldquo;Indian cooking is a language passed down through generations. Every dish on our table should tell a story that lingers long after the last bite.&rdquo;
            </p>
            <div className="mt-8">
              <Button to="/about" variant="outline" icon={ArrowRight}>Our Story</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Recognition"
            title="Awards & Accolades"
            description="Our commitment to culinary excellence has been recognized by the world's most respected institutions."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {awards.slice(0, 3).map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-panel p-8 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center mb-5">
                  <Award className="text-charcoal-900" size={28} />
                </div>
                <h3 className="font-display text-xl text-white mb-1">{award.title}</h3>
                <p className="text-gold-400 text-sm font-sans uppercase tracking-widest mb-3">{award.year} · {award.org}</p>
                <p className="text-charcoal-400 font-body text-base">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Guest Experiences"
            title="What Our Guests Say"
            description="Every review is a testament to the unforgettable moments crafted in our dining room."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Follow Along"
            title={
              <span className="flex items-center gap-3 justify-center">
                <Instagram className="text-gold-400" size={30} /> @urbangrill
              </span>
            }
            description="Get a behind-the-scenes look at our kitchen, our people and our passion."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-16">
            {instagramImages.map((src, i) => (
              <motion.a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <img src={src} alt={`Instagram post ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/50 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={22} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="pb-24 sm:pb-32 bg-charcoal-900">
        <div className="container-luxe">
          <Newsletter />
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600&auto=format&fit=crop"
            alt="Fine dining ambience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-950/85" />
        </div>
        <div className="relative container-luxe text-center flex flex-col items-center gap-6">
          <UtensilsCrossed className="text-gold-400" size={40} />
          <h2 className="heading-lg text-white max-w-2xl">Reserve Your Table for an Unforgettable Evening</h2>
          <Button to="/reservations" icon={ArrowRight}>Book Now</Button>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-charcoal-400 font-sans text-xs uppercase tracking-widest">Prefer delivery?</span>
            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-charcoal-200 text-xs font-sans uppercase tracking-wider hover:text-gold-400 hover:border-gold-400/60 transition-all duration-300"
            >
              <ShoppingBag size={13} /> Zomato
            </a>
            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-charcoal-200 text-xs font-sans uppercase tracking-wider hover:text-gold-400 hover:border-gold-400/60 transition-all duration-300"
            >
              <ShoppingBag size={13} /> Swiggy
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

import { motion } from 'framer-motion'
import { ChefHat, Award, Leaf, Flame, Sparkles } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { awards, timeline, galleryImages } from '../data/awards'

const philosophy = [
  {
    icon: Leaf,
    title: 'Seasonal Sourcing',
    description: 'We partner with local farms and artisanal producers to source the freshest seasonal ingredients.',
  },
  {
    icon: Flame,
    title: 'Precision Technique',
    description: 'Every dish is crafted with meticulous attention to technique, temperature and timing.',
  },
  {
    icon: Sparkles,
    title: 'Creative Innovation',
    description: 'We continually push culinary boundaries while honoring timeless classical foundations.',
  },
]

const kitchenGallery = galleryImages.filter((img) => img.category === 'Kitchen' || img.category === 'Food').slice(0, 6)

export default function About() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Our Story"
        title="About Urban Grill"
        subtitle="A story of passion, precision and an unwavering pursuit of culinary excellence."
        image="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop"
      />

      {/* STORY */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Since 2011</span>
            <h2 className="heading-lg text-white mt-6">A Legacy Built on Passion</h2>
            <p className="body-luxe mt-6">
              Urban Grill began as a bold vision to redefine Indian fine dining in Mumbai — a place where centuries-old culinary craft, warm hospitality and refined ambiance converge into a single unforgettable experience.
            </p>
            <p className="body-luxe mt-4">
              What started in a modest space in Bandra has grown into one of the most celebrated dining destinations in the country, earning national recognition and consistently high ratings on Zomato and Swiggy, all while staying true to our founding belief: exceptional Indian food is an art form worth honoring.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=700&auto=format&fit=crop"
              alt="Restaurant table setting"
              className="rounded-2xl object-cover w-full h-64 mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=700&auto=format&fit=crop"
              alt="Restaurant interior"
              className="rounded-2xl object-cover w-full h-64"
            />
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="The Principles That Guide Us"
            description="Three pillars form the foundation of every dish we create."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
            {philosophy.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-panel p-8 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 border border-gold-400/30 flex items-center justify-center mb-5">
                  <p.icon className="text-gold-400" size={26} />
                </div>
                <h3 className="font-display text-xl text-white mb-3">{p.title}</h3>
                <p className="text-charcoal-400 font-body text-base">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHEF */}
      <section className="section-padding bg-charcoal-900 overflow-hidden">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="eyebrow">Culinary Leadership</span>
            <h2 className="heading-lg text-white mt-6">Chef Vikram Malhotra</h2>
            <p className="body-luxe mt-6">
              Trained in Delhi and refined across acclaimed kitchens in Lucknow and Hyderabad, Chef Vikram leads our culinary team with an unwavering dedication to craft. His tasting menus are a dialogue between classical Mughlai technique and modern regional Indian influence.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center">
                <ChefHat className="text-charcoal-900" size={22} />
              </div>
              <div>
                <p className="text-white font-display text-lg">Executive Chef</p>
                <p className="text-charcoal-400 text-sm font-sans">Est. 2011 · 14+ Years Experience</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <img
              src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=900&auto=format&fit=crop"
              alt="Chef Vikram Malhotra"
              className="rounded-2xl object-cover w-full h-[420px]"
            />
          </motion.div>
        </div>
      </section>

      {/* KITCHEN GALLERY */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading eyebrow="Behind the Scenes" title="Inside Our Kitchen" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-16">
            {kitchenGallery.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl overflow-hidden aspect-square"
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our Journey" title="A Timeline of Milestones" />
          <div className="mt-20 relative max-w-3xl mx-auto">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-gold-400/60 via-gold-400/30 to-transparent sm:-translate-x-1/2" />
            <div className="space-y-14">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 pl-12 sm:pl-0 ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse sm:text-right'
                  }`}
                >
                  <div className="absolute left-4 sm:left-1/2 top-1 w-3.5 h-3.5 rounded-full bg-gold-gradient -translate-x-1/2 shadow-gold" />
                  <div className="sm:w-1/2" />
                  <div className={`glass-panel p-6 sm:w-1/2 ${i % 2 === 0 ? '' : ''}`}>
                    <span className="text-gold-400 font-display text-2xl">{item.year}</span>
                    <h3 className="font-display text-xl text-white mt-1 mb-2">{item.title}</h3>
                    <p className="text-charcoal-400 font-body text-base">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading eyebrow="Recognition" title="Awards & Achievements" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {awards.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass-panel p-7 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                  <Award className="text-charcoal-900" size={22} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-white leading-snug">{award.title}</h3>
                  <p className="text-gold-400 text-xs font-sans uppercase tracking-widest mt-1 mb-2">{award.year} · {award.org}</p>
                  <p className="text-charcoal-400 font-body text-base">{award.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}

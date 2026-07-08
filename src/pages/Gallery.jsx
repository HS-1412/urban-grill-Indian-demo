import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import { galleryImages } from '../data/awards'

const galleryCategories = ['All', 'Interior', 'Food', 'Kitchen', 'Bar']

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const filteredImages = useMemo(() => {
    return activeCategory === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)
  }, [activeCategory])

  const openLightbox = (index) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const nextImage = () => setLightboxIndex((i) => (i + 1) % filteredImages.length)
  const prevImage = () => setLightboxIndex((i) => (i - 1 + filteredImages.length) % filteredImages.length)

  return (
    <PageTransition>
      <PageHero
        eyebrow="Visual Journey"
        title="Gallery"
        subtitle="A glimpse into the ambiance, artistry and atmosphere that define the Urban Grill experience."
        image="https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=1600&auto=format&fit=crop"
      />

      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <div className="flex items-center gap-2 flex-wrap justify-center mb-14">
            {galleryCategories.map((cat) => (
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

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredImages.map((img, i) => (
              <motion.button
                key={img.id}
                onClick={() => openLightbox(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
                className="relative w-full block break-inside-avoid rounded-2xl overflow-hidden group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="text-white font-sans text-sm uppercase tracking-wider">{img.category}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal-950/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-6 right-6 text-white/70 hover:text-gold-400 transition-colors p-2"
            >
              <X size={30} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevImage() }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-8 text-white/70 hover:text-gold-400 transition-colors p-2"
            >
              <ChevronLeft size={36} />
            </button>

            <motion.img
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].alt}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            />

            <button
              onClick={(e) => { e.stopPropagation(); nextImage() }}
              aria-label="Next image"
              className="absolute right-3 sm:right-8 text-white/70 hover:text-gold-400 transition-colors p-2"
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}

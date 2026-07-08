import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, UtensilsCrossed } from 'lucide-react'
import useScrollPosition from '../hooks/useScrollPosition'

const links = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'About', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const scrolled = useScrollPosition(30)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || open ? 'bg-charcoal-900/85 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'
        }`}
      >
        <nav className="container-luxe flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <UtensilsCrossed className="text-gold-400 group-hover:rotate-12 transition-transform duration-500" size={26} strokeWidth={1.5} />
            <span className="font-display text-2xl tracking-wide text-white">
              Urban <span className="gold-text">Grill</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative font-sans text-sm uppercase tracking-[0.15em] transition-colors duration-300 py-1 ${
                    isActive ? 'text-gold-400' : 'text-charcoal-200 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative">
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-gold-400"
                      />
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:block">
            <Link
              to="/reservations"
              className="inline-flex items-center px-6 py-3 bg-gold-gradient text-charcoal-900 font-sans font-semibold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-500 hover:shadow-gold hover:scale-[1.03]"
            >
              Reserve a Table
            </Link>
          </div>

          <button
            aria-label="Toggle menu"
            className="lg:hidden text-white p-2"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-charcoal-950/98 backdrop-blur-2xl lg:hidden flex flex-col justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `font-display text-3xl ${isActive ? 'text-gold-400' : 'text-white'}`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + links.length * 0.07 }}
                className="mt-6"
              >
                <Link
                  to="/reservations"
                  className="btn-gold"
                >
                  Reserve a Table
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

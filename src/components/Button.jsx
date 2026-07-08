import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Button({ children, to, href, onClick, variant = 'gold', type = 'button', icon: Icon, className = '' }) {
  const base = variant === 'gold' ? 'btn-gold' : 'btn-outline'
  const content = (
    <motion.span
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${className}`}
    >
      {children}
      {Icon && <Icon size={16} strokeWidth={2} />}
    </motion.span>
  )

  if (to) {
    return (
      <Link to={to} className="inline-block">
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className="inline-block">
      {content}
    </button>
  )
}

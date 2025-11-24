import { motion } from 'framer-motion'

const GlassCard = ({ 
  children, 
  className = '', 
  hover = true,
  onClick,
  animate = true 
}) => {
  const baseClasses = "backdrop-blur-md bg-white/10 dark:bg-white/5 border border-white/20 rounded-2xl p-6 transition-all duration-300"
  const hoverClasses = hover ? "hover:bg-white/15 hover:border-white/30 hover:shadow-2xl hover:scale-[1.02] cursor-pointer" : ""
  
  const Component = animate ? motion.div : 'div'
  
  return (
    <Component
      className={`${baseClasses} ${hoverClasses} ${className}`}
      onClick={onClick}
      initial={animate ? { opacity: 0, y: 20 } : {}}
      animate={animate ? { opacity: 1, y: 0 } : {}}
      transition={animate ? { duration: 0.5 } : {}}
      whileHover={hover && animate ? { y: -5 } : {}}
    >
      {children}
    </Component>
  )
}

export default GlassCard
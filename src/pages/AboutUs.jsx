// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Award, Users, Heart, Target } from 'lucide-react'
import GlassCard from '../components/common/GlassCard'

const AboutUs = () => {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We source only the finest materials and work with trusted brands to ensure every product meets our high standards.',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'Our customers are at the heart of everything we do. We strive to provide exceptional service and experience.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Heart,
      title: 'Passion Driven',
      description: 'We love fashion and believe in helping people express their unique style and personality.',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We constantly evolve and adapt to bring you the latest trends and shopping technologies.',
      gradient: 'from-purple-500 to-indigo-500'
    },
  ]

  const team = [
    { name: 'Sarah Johnson', role: 'Founder & CEO', avatar: '👩‍💼' },
    { name: 'Michael Chen', role: 'Creative Director', avatar: '👨‍🎨' },
    { name: 'Emma Williams', role: 'Head of Operations', avatar: '👩‍💻' },
    { name: 'David Brown', role: 'Customer Success', avatar: '👨‍💼' },
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="neon-text">BrandedTees</span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Your destination for premium branded t-shirts. We believe fashion is more than just clothing—it's a form of self-expression.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <GlassCard className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-white/70 leading-relaxed">
                  <p>
                    Founded in 2020, BrandedTees started with a simple mission: to make premium branded fashion accessible to everyone. What began as a small online store has grown into a trusted destination for fashion enthusiasts worldwide.
                  </p>
                  <p>
                    We partner with the world's leading brands to bring you an curated collection of t-shirts that combine style, comfort, and quality. Every product in our store is carefully selected to meet our rigorous standards.
                  </p>
                  <p>
                    Today, we serve over 10,000 happy customers and continue to expand our collection with the latest trends and timeless classics.
                  </p>
                </div>
              </div>
              <div className="text-center text-8xl">
                👕
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="neon-text">Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard className="text-center h-full">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center`}
                  >
                    <value.icon size={32} className="text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-white/60 text-sm">{value.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Meet Our <span className="neon-text">Team</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-6xl mb-4"
                  >
                    {member.avatar}
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-white/60">{member.role}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: '10K+', label: 'Happy Customers' },
                { number: '500+', label: 'Products' },
                { number: '50+', label: 'Brands' },
                { number: '4.9', label: 'Average Rating' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, type: 'spring' }}
                >
                  <div className="text-4xl md:text-5xl font-bold neon-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}

export default AboutUs
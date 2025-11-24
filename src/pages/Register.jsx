/* eslint-disable no-unused-vars */
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, UserPlus, Loader2 } from 'lucide-react'
import { signUp } from '../lib/supabase'
import { useStore } from '../store/useStore'
import GlassCard from '../components/common/GlassCard'
import GlassInput from '../components/common/GlassInput'
import GlassButton from '../components/common/GlassButton'

const Register = () => {
  const navigate = useNavigate()
  const { setUser } = useStore()
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long')
      return
    }

    setLoading(true)

    try {
      const { data, error } = await signUp(
        formData.email,
        formData.password,
        { name: formData.name }
      )
      
      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }

      if (data.user) {
        setUser(data.user)
        navigate('/')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 -left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Register Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        <GlassCard className="p-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center"
            >
              <UserPlus size={40} />
            </motion.div>
            <h1 className="text-3xl font-bold mb-2">
              Create <span className="neon-text">Account</span>
            </h1>
            <p className="text-white/60">
              Join us and start shopping today
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 backdrop-blur-md bg-red-500/20 border border-red-500/30 rounded-xl text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <GlassInput
              label="Full Name"
              type="text"
              placeholder="John Doe"
              icon={User}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <GlassInput
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              icon={Mail}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <GlassInput
              label="Password"
              type="password"
              placeholder="Create a strong password"
              icon={Lock}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />

            <GlassInput
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              icon={Lock}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />

            {/* Terms & Conditions */}
            <label className="flex items-start gap-3 cursor-pointer text-sm">
              <input
                type="checkbox"
                required
                className="w-4 h-4 mt-0.5 rounded accent-purple-500"
              />
              <span className="text-white/80">
                I agree to the{' '}
                <Link to="/terms" className="text-purple-400 hover:text-purple-300">
                  Terms of Service
                </Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-purple-400 hover:text-purple-300">
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Submit Button */}
            <GlassButton
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              icon={loading ? Loader2 : UserPlus}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </GlassButton>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10"></div>
            <span className="text-white/40 text-sm">OR</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          {/* Social Sign Up */}
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full backdrop-blur-md bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl px-6 py-3 font-semibold flex items-center justify-center gap-3 transition-all"
            >
              <span className="text-xl">🔍</span>
              Sign up with Google
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full backdrop-blur-md bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl px-6 py-3 font-semibold flex items-center justify-center gap-3 transition-all"
            >
              <span className="text-xl">👤</span>
              Sign up with Facebook
            </motion.button>
          </div>

          {/* Login Link */}
          <p className="mt-8 text-center text-white/60">
            Already have an account?{' '}
            <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold transition-colors">
              Sign in
            </Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  )
}

export default Register
'use client'

import { motion } from 'motion/react'
import { useState } from 'react'
import { Lock, User } from 'lucide-react'

interface LoginFormProps {
  onLogin: (credentials: { loginName: string; password: string }) => void
  isLoading?: boolean
  error?: string
}

const LoginForm = ({ onLogin, isLoading = false, error }: LoginFormProps) => {
  const [loginName, setLoginName] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginName.trim() && password.trim()) {
      onLogin({ loginName: loginName.trim(), password: password.trim() })
    }
  }

  return (
    <motion.div
      className="relative z-10 w-full max-w-md mx-auto p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <motion.div
        className="bg-black/80 backdrop-blur-sm border border-green-500/30 rounded-2xl p-8 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        whileHover={{
          boxShadow: '0 0 40px rgba(0, 255, 0, 0.3)',
          borderColor: 'rgba(0, 255, 0, 0.5)'
        }}
      >
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.h1
            className="text-4xl font-bold text-green-400 mb-2 font-mono"
            animate={{
              textShadow: ['0 0 10px rgba(0, 255, 0, 0.8)', '0 0 20px rgba(0, 255, 0, 0.4)', '0 0 10px rgba(0, 255, 0, 0.8)']
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
          >
            HR TOOLS
          </motion.h1>
          <motion.p
            className="text-green-300 text-sm font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            ACCESS PORTAL v2.0
          </motion.p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4 }}
          >
            <label className="block text-green-300 text-sm font-mono mb-2">
              LOGIN NAME
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
              <input
                type="text"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-green-500/50 rounded-lg text-green-300 font-mono text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300"
                placeholder="Enter login name"
                disabled={isLoading}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6 }}
          >
            <label className="block text-green-300 text-sm font-mono mb-2">
              PASSWORD
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-black/50 border border-green-500/50 rounded-lg text-green-300 font-mono text-sm focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300"
                placeholder="Enter password"
                disabled={isLoading}
              />
            </div>
          </motion.div>

          {error && (
            <motion.div
              className="text-red-400 text-sm font-mono text-center p-2 bg-red-900/20 border border-red-500/30 rounded"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {error}
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={isLoading || !loginName.trim() || !password.trim()}
            className="w-full py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 disabled:from-green-800 disabled:to-green-900 text-white font-mono text-sm font-bold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                AUTHENTICATING...
              </motion.span>
            ) : (
              <span>ACCESS SYSTEM</span>
            )}
          </motion.button>
        </form>

        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <p className="text-green-500/60 text-xs font-mono">
            SECURE CONNECTION • ENCRYPTED CHANNEL
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default LoginForm
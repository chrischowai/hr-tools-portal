'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Building2, Users, BookOpen, Heart, LogOut, ExternalLink, Clock } from 'lucide-react'

interface Tool {
  id: string
  name: string
  description: string
  category: string
  status: 'ready' | 'developing'
  url?: string
  icon: React.ReactNode
}

const tools: Tool[] = [
  {
    id: 'resume-screening',
    name: 'Resume Screening Tool',
    description: 'AI-powered resume analysis and candidate screening',
    category: 'Talent Acquisition',
    status: 'ready',
    url: 'https://resume-screening-v3-git-backup.netlify.app/',
    icon: <Building2 className="w-6 h-6" />
  },
  {
    id: 'linkedin-talent',
    name: 'LinkedIn Talent Search Tool',
    description: 'Advanced talent sourcing and candidate discovery',
    category: 'Talent Acquisition',
    status: 'ready',
    url: 'https://in-search-talent-launchv1.netlify.app/',
    icon: <Users className="w-6 h-6" />
  },
  {
    id: 'professional-coach',
    name: 'Personal Professional Coach',
    description: 'AI-driven career development and coaching',
    category: 'Training',
    status: 'developing',
    icon: <BookOpen className="w-6 h-6" />
  },
  {
    id: 'certificate-generator',
    name: 'Training Certificate Generator',
    description: 'Automated certificate creation and management',
    category: 'Training',
    status: 'developing',
    icon: <BookOpen className="w-6 h-6" />
  },
  {
    id: 'social-media-generator',
    name: 'Social Media Post Generator',
    description: 'Create engaging social media content for HR',
    category: 'Staff Engagement',
    status: 'developing',
    icon: <Heart className="w-6 h-6" />
  },
  {
    id: 'fitness-advisor',
    name: 'Calories and Fitness Advisor',
    description: 'Employee wellness and fitness tracking',
    category: 'Staff Engagement',
    status: 'developing',
    icon: <Heart className="w-6 h-6" />
  }
]

const categories = ['Talent Acquisition', 'Training', 'Staff Engagement']

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<{ loginName: string } | null>(null)

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
    if (!isAuthenticated) {
      router.push('/')
      return
    }

    // Get user data
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')

    // Clear authentication cookie
    document.cookie = 'isAuthenticated=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT'

    router.push('/')
  }

  const handleToolClick = (tool: Tool) => {
    if (tool.status === 'ready' && tool.url) {
      window.open(tool.url, '_blank')
    }
  }

  const getStatusColor = (status: Tool['status']) => {
    return status === 'ready' ? 'text-green-400 bg-green-400/10' : 'text-yellow-400 bg-yellow-400/10'
  }

  const getStatusIcon = (status: Tool['status']) => {
    return status === 'ready' ? <ExternalLink className="w-4 h-4" /> : <Clock className="w-4 h-4" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Header */}
      <motion.header
        className="bg-black/50 backdrop-blur-sm border-b border-gray-700/50 sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Building2 className="w-8 h-8 text-blue-400" />
              <h1 className="text-2xl font-bold text-white font-sans">HR Tools Portal</h1>
            </motion.div>

            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {user && (
                <span className="text-gray-300 text-sm hidden sm:block">
                  Welcome, {user.loginName}
                </span>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">Welcome to HR Tools Portal</h2>
          <p className="text-gray-400 text-lg">
            Streamline your HR processes with our comprehensive suite of professional tools
          </p>
        </motion.div>

        {/* Categories */}
        {categories.map((category, categoryIndex) => {
          const categoryTools = tools.filter(tool => tool.category === category)

          return (
            <motion.div
              key={category}
              className="mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + categoryIndex * 0.2 }}
            >
              <div className="flex items-center mb-6">
                <div className="w-1 h-6 bg-blue-500 rounded-full mr-3" />
                <h3 className="text-2xl font-semibold text-white">{category}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryTools.map((tool, toolIndex) => (
                  <motion.div
                    key={tool.id}
                    className={`bg-gray-800/50 backdrop-blur-sm border rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
                      tool.status === 'ready'
                        ? 'border-blue-500/30 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/20'
                        : 'border-gray-600/30 hover:border-gray-500'
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + categoryIndex * 0.2 + toolIndex * 0.1 }}
                    whileHover={{
                      y: -5,
                      boxShadow: tool.status === 'ready'
                        ? '0 10px 30px rgba(59, 130, 246, 0.3)'
                        : '0 10px 30px rgba(107, 114, 128, 0.3)'
                    }}
                    onClick={() => handleToolClick(tool)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          tool.status === 'ready' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-600/20 text-gray-400'
                        }`}>
                          {tool.icon}
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-1">{tool.name}</h4>
                          <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tool.status)}`}>
                            {getStatusIcon(tool.status)}
                            <span className="uppercase">{tool.status}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {tool.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{tool.category}</span>
                      {tool.status === 'ready' && (
                        <div className="flex items-center space-x-1 text-blue-400 text-sm">
                          <ExternalLink className="w-4 h-4" />
                          <span>Launch</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}

        {/* Future Tools Section */}
        <motion.div
          className="mt-16 p-8 bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">More Tools Coming Soon</h3>
            <p className="text-gray-400 mb-6">
              We&apos;re continuously expanding our HR tools suite. Stay tuned for more innovative solutions to streamline your HR workflows.
            </p>
            <div className="flex justify-center space-x-2">
              <motion.div
                className="w-2 h-2 bg-purple-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="w-2 h-2 bg-blue-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              />
              <motion.div
                className="w-2 h-2 bg-green-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              />
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        className="bg-black/50 backdrop-blur-sm border-t border-gray-700/50 mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-400 text-sm">
            <p>© 2024 HR Tools Portal. All rights reserved. | Built with Next.js</p>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import LoginForm from '@/components/LoginForm'
import MatrixRain from '@/components/MatrixRain'

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (credentials: { loginName: string; password: string }) => {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('https://wvtojojfwkryzixshczr.supabase.co/functions/v1/validate-login-HR-TOOLS', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2dG9qb2pmd2tyeXppeHNoY3pyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0NzMxNjcsImV4cCI6MjA3MzA0OTE2N30.8eQ8YMRn2uYfF_PprMeRoIBDxpGaiCjvyWHKmmuepco',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          loginName: credentials.loginName,
          password: credentials.password
        })
      })

      const data = await response.json()

      if (response.ok && data.success) {
        localStorage.setItem('isAuthenticated', 'true')
        localStorage.setItem('user', JSON.stringify(data.user || { loginName: credentials.loginName }))

        // Set authentication cookie for middleware
        document.cookie = 'isAuthenticated=true; path=/; max-age=3600'

        router.push('/dashboard')
      } else {
        setError('Wrong Login Name or Password. Please check.')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('Connection error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <MatrixRain />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <LoginForm
            onLogin={handleLogin}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  )
}

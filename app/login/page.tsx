'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Gamepad2 } from 'lucide-react'

export default function LoginPage() {
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.')
      return
    }
    if (isSignup && !name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setMessage(
      isSignup
        ? 'Account created! (This is a demo — authentication is mocked.)'
        : 'Logged in successfully! (This is a demo — authentication is mocked.)'
    )
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10">
      <div className="rounded-2xl border border-panel bg-panel/40 p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <Gamepad2 className="mb-2 h-10 w-10 text-neon" />
          <h1 className="text-2xl font-extrabold text-white">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            {isSignup ? 'Join NeonVault today' : 'Log in to continue'}
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-300">
            {error}
          </div>
        )}
        {message && (
          <div className="mb-4 rounded-lg border border-neon/40 bg-neon/10 px-4 py-2 text-sm text-neon">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <div>
              <label className="mb-1 block text-sm text-gray-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
                placeholder="Player One"
              />
            </div>
          )}
          <div>
            <label className="mb-1 block text-sm text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-panel-light bg-ink px-4 py-2.5 text-white outline-none focus:border-neon"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="neon-btn w-full">
            {isSignup ? 'Sign Up' : 'Log In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => {
              setIsSignup((v) => !v)
              setError('')
              setMessage('')
            }}
            className="font-semibold text-neon hover:brightness-110"
          >
            {isSignup ? 'Log in' : 'Sign up'}
          </button>
        </p>
        <p className="mt-4 text-center text-sm">
          <Link href="/" className="text-gray-500 hover:text-neon">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
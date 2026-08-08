'use client'

import { useState, useTransition, use } from 'react'
import Link from 'next/link'
import { login, signup } from '@/app/auth/actions'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const params = use(searchParams)
  const initialError = typeof params.error === 'string' ? params.error : ''

  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login')
  const [error, setError] = useState<string>(initialError)
  const [success, setSuccess] = useState<boolean>(false)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess(false)

    const formData = new FormData(event.currentTarget)

    startTransition(async () => {
      if (activeTab === 'login') {
        const result = await login(formData)
        if (result?.error) {
          setError(result.error)
        }
      } else {
        const result = await signup(formData)
        if (result?.error) {
          setError(result.error)
        } else if (result?.success) {
          setSuccess(true)
        }
      }
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-[#051b0e] px-margin-mobile md:px-margin-desktop overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 opacity-40 mix-blend-overlay"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#051b0e]/80 via-transparent to-[#051b0e]/95 z-0"></div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo and title */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 justify-center mb-4">
            <span className="font-display-lg text-headline-md tracking-widest text-secondary-fixed-dim uppercase">H</span>
            <span className="font-label-caps text-label-caps text-on-primary uppercase tracking-widest">Majestic Verdure</span>
          </Link>
          <p className="text-on-primary-container text-body-md">Enter your private sanctuary.</p>
        </div>

        {/* Card */}
        <div className="backdrop-blur-xl bg-primary/40 border border-secondary-fixed-dim/15 rounded-xl shadow-2xl overflow-hidden p-8">
          {/* Tabs */}
          <div className="flex border-b border-outline-variant/20 mb-8">
            <button
              onClick={() => { setActiveTab('login'); setError(''); setSuccess(false); }}
              className={`flex-1 pb-4 text-center font-label-caps text-label-caps tracking-widest uppercase transition-colors ${
                activeTab === 'login'
                  ? 'text-secondary-fixed-dim border-b-2 border-secondary-fixed-dim'
                  : 'text-on-primary/60 hover:text-on-primary'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setActiveTab('signup'); setError(''); setSuccess(false); }}
              className={`flex-1 pb-4 text-center font-label-caps text-label-caps tracking-widest uppercase transition-colors ${
                activeTab === 'signup'
                  ? 'text-secondary-fixed-dim border-b-2 border-secondary-fixed-dim'
                  : 'text-on-primary/60 hover:text-on-primary'
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {error && (
              <div className="p-4 bg-error-container/20 border border-error/30 text-[#ffb4ab] text-sm rounded">
                {error}
              </div>
            )}

            {success && (
              <div className="p-4 bg-primary-container/35 border border-[#809985]/30 text-primary-fixed-dim text-sm rounded">
                Registration successful! Please check your email to verify your account before logging in.
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-label-caps text-label-caps text-on-primary/70 uppercase">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-3 bg-[#051b0e]/60 border border-outline-variant/30 rounded focus:outline-none focus:border-secondary-fixed-dim text-on-primary transition-colors text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="font-label-caps text-label-caps text-on-primary/70 uppercase">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-4 py-3 bg-[#051b0e]/60 border border-outline-variant/30 rounded focus:outline-none focus:border-secondary-fixed-dim text-on-primary transition-colors text-sm"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="mt-4 w-full py-4 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  PROCESSING...
                </>
              ) : (
                activeTab === 'login' ? 'SIGN IN' : 'REGISTER'
              )}
            </button>
          </form>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link href="/" className="text-xs font-label-caps text-on-primary/50 hover:text-secondary-fixed-dim transition-colors tracking-widest uppercase">
            ← BACK TO HOMEPAGE
          </Link>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { signout } from '@/app/auth/actions'

interface HeaderClientProps {
  user: any // User object from Supabase auth
  transparent?: boolean
}

export default function HeaderClient({ user, transparent = false }: HeaderClientProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    // Run once initially
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const headerBgClass = transparent && !isScrolled
    ? 'bg-transparent'
    : 'bg-[#051b0e]/95 backdrop-blur-md border-b border-[#e9c176]/10'

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${headerBgClass}`} 
      id="main-header"
    >
      <div className="h-20 max-w-[container-max] mx-auto px-margin-mobile md:px-margin-desktop flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-4">
            <img 
              alt="Logo" 
              className="h-8 w-auto object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn1eEqYOIvvCMg6RLSNIfvFVdAuHzKjhO0xJDTcje2AgKsC_pkEj46_K1Qkv-sMsuh9JEjHcw2TMZtNOxNWuwZQEyVdJaV9QYQp9BvgEMzEa1GMXcBgsrpm3oedwp760ayiKB_pvpG9f9ihLBCT0Lq_olFjV0nniAK6DWpuM1YDRpvJTD5PldOld0nVScUJqNMfnlf2zW-7XpT1Q8L2JdEawSXzIqP6Al1KQlLlFrzzpReUepkfMVU" 
            />
            <span className="font-display-lg text-headline-sm tracking-widest text-secondary uppercase">H</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-10">
          <Link 
            href="/rooms" 
            className="font-label-caps text-label-caps text-[#fcf9f8] hover:text-secondary-fixed-dim transition-colors"
          >
            Rooms
          </Link>
          <Link 
            href="/#amenities" 
            className="font-label-caps text-label-caps text-[#fcf9f8] hover:text-secondary-fixed-dim transition-colors"
          >
            Amenities
          </Link>
          <Link 
            href="/gallery" 
            className="font-label-caps text-label-caps text-[#fcf9f8] hover:text-secondary-fixed-dim transition-colors"
          >
            Gallery
          </Link>
          <Link 
            href="/reviews" 
            className="font-label-caps text-label-caps text-[#fcf9f8] hover:text-secondary-fixed-dim transition-colors"
          >
            Reviews
          </Link>
          <Link 
            href="/#contact" 
            className="font-label-caps text-label-caps text-[#fcf9f8] hover:text-secondary-fixed-dim transition-colors"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-6">
          <button className="hidden sm:block px-8 py-3 bg-secondary text-on-secondary font-label-caps text-label-caps tracking-widest hover:bg-secondary-fixed-dim transition-all">
            BOOK NOW
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="hidden lg:inline text-xs font-label-caps text-on-primary/70 truncate max-w-[120px]">
                {user.email}
              </span>
              <form action={signout}>
                <button 
                  type="submit"
                  className="px-4 py-2 border border-[#e9c176]/30 text-secondary-fixed-dim hover:bg-secondary hover:text-on-secondary font-label-caps text-[11px] tracking-widest transition-all rounded"
                >
                  SIGN OUT
                </button>
              </form>
            </div>
          ) : (
            <Link 
              href="/login" 
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-on-secondary hover:bg-secondary-fixed-dim font-label-caps text-[11px] tracking-widest transition-all rounded"
            >
              <span className="material-symbols-outlined text-[16px]">person</span>
              SIGN IN
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

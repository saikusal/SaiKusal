import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Impact', href: '#impact' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px clamp(20px, 5vw, 48px)',
        background: scrolled ? 'rgba(3,6,15,0.72)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'background .3s, border .3s',
      }}
    >
      <a href="#top" style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, letterSpacing: '-0.5px' }}>
        SK<span style={{ color: 'var(--accent)' }}>.</span>
      </a>
      <div style={{ display: 'flex', gap: 'clamp(14px, 2.4vw, 32px)', alignItems: 'center' }} className="nav-links">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            style={{ fontSize: 14, color: 'var(--text-dim)', transition: 'color .2s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
          >
            {l.label}
          </a>
        ))}
        <a
          href={profile.resume}
          download
          style={{
            fontSize: 13.5,
            padding: '8px 18px',
            borderRadius: 22,
            border: '1px solid var(--border-strong)',
            color: 'var(--text)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
          Résumé
        </a>
        <a
          href={`mailto:${profile.email}`}
          style={{
            fontSize: 13.5,
            padding: '8px 18px',
            borderRadius: 22,
            border: '1px solid var(--border-strong)',
            color: 'var(--text)',
            background: 'rgba(55,138,221,0.12)',
          }}
        >
          Get in touch
        </a>
      </div>
    </motion.nav>
  )
}

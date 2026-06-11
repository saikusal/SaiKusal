import { Suspense } from 'react'
import { motion, type Variants } from 'framer-motion'
import AICore from '../three/AICore'
import { profile, heroTags, stats } from '../data/portfolio'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="top"
      style={{ position: 'relative', height: '100vh', minHeight: 620, overflow: 'hidden' }}
    >
      <div style={{ position: 'absolute', inset: 0 }}>
        <Suspense fallback={null}>
          <AICore />
        </Suspense>
      </div>

      {/* vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 70% 50%, transparent 30%, rgba(3,6,15,0.5) 80%), linear-gradient(90deg, rgba(3,6,15,0.85) 0%, transparent 55%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          position: 'relative',
          zIndex: 5,
          height: '100%',
          maxWidth: 1180,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 clamp(20px, 5vw, 48px)',
          pointerEvents: 'none',
        }}
      >
        <motion.div variants={item} className="section-kicker" style={{ marginBottom: 18, fontSize: 16, letterSpacing: 5 }}>
          {profile.title}
        </motion.div>
        <motion.h1
          variants={item}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(44px, 8vw, 86px)',
            fontWeight: 700,
            lineHeight: 0.98,
            letterSpacing: '-2px',
          }}
        >
          Sai <span className="grad-text">Kusal</span>
        </motion.h1>
        <motion.p
          variants={item}
          style={{ fontSize: 'clamp(16px, 2.4vw, 22px)', color: 'var(--text-dim)', marginTop: 20, fontWeight: 400 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} style={{ display: 'flex', gap: 9, flexWrap: 'wrap', marginTop: 28, maxWidth: 540 }}>
          {heroTags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 12.5,
                padding: '6px 14px',
                borderRadius: 22,
                border: '1px solid var(--border)',
                background: 'rgba(20,44,82,0.4)',
                color: 'var(--text-dim)',
                backdropFilter: 'blur(4px)',
              }}
            >
              {t}
            </span>
          ))}
        </motion.div>

        <motion.div
          variants={item}
          style={{ display: 'flex', gap: 16, marginTop: 40, pointerEvents: 'auto' }}
        >
          <a
            href="#projects"
            style={{
              padding: '13px 26px',
              borderRadius: 28,
              background: 'linear-gradient(100deg, #378add, #5dcaa5)',
              color: '#04101f',
              fontWeight: 600,
              fontSize: 14.5,
            }}
          >
            View my work
          </a>
          <a
            href={profile.resume}
            download
            style={{
              padding: '13px 26px',
              borderRadius: 28,
              border: '1px solid var(--border-strong)',
              color: 'var(--text)',
              fontSize: 14.5,
              fontWeight: 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download résumé
          </a>
        </motion.div>
      </motion.div>

      {/* stat rail */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: 34,
          left: 0,
          right: 0,
          zIndex: 5,
          maxWidth: 1180,
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 48px)',
          display: 'flex',
          gap: 'clamp(20px, 5vw, 60px)',
          flexWrap: 'wrap',
        }}
        className="hero-stats"
      >
        {stats.map((s) => (
          <div key={s.label}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 600 }}>
              {s.num}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-faint)', letterSpacing: 0.5, marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: 'M3 5h18v14H3z M3 5l9 7 9-7' },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone}`, icon: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1-1a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z' },
  { label: 'LinkedIn', value: 'in/sai-kusal', href: profile.linkedin, icon: 'M16 8a6 6 0 016 6v6h-4v-6a2 2 0 00-4 0v6h-4v-6a6 6 0 016-6z M2 9h4v12H2z M4 2a2 2 0 110 4 2 2 0 010-4z' },
  { label: 'GitHub', value: 'saikusal', href: profile.github, icon: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 00-1-2.6c3-.3 6-1.5 6-6.5a5 5 0 00-1.4-3.5 4.6 4.6 0 00-.1-3.5s-1.1-.3-3.5 1.3a12 12 0 00-6.4 0C6.5.8 5.4 1 5.4 1a4.6 4.6 0 00-.1 3.5A5 5 0 004 8c0 5 3 6.2 6 6.5a3.4 3.4 0 00-1 2.6V21' },
]

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ paddingBottom: 80 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center' }}
      >
        <div className="section-kicker" style={{ textAlign: 'center' }}>Let's talk</div>
        <h2 className="section-title" style={{ fontSize: 'clamp(32px, 6vw, 60px)' }}>
          Building something <span className="grad-text">intelligent?</span>
        </h2>
        <p className="section-sub" style={{ margin: '0 auto 48px' }}>
          I'm open to senior AI engineering roles and agentic AI collaborations. Reach out — I reply fast.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, maxWidth: 760, margin: '0 auto' }}>
        {links.map((l, i) => (
          <motion.a
            key={l.label}
            href={l.href}
            target={l.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              borderRadius: 14,
              border: '1px solid var(--border)',
              background: 'rgba(16,28,52,0.4)',
              padding: '18px 20px',
            }}
          >
            <span
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: 'rgba(55,138,221,0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                color: 'var(--blue)',
              }}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={l.icon} />
              </svg>
            </span>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-faint)', letterSpacing: 0.5 }}>{l.label}</div>
              <div style={{ fontSize: 14.5, color: 'var(--text)', marginTop: 2 }}>{l.value}</div>
            </div>
          </motion.a>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: 72, fontSize: 13, color: 'var(--text-faint)' }}>
        © {new Date().getFullYear()} Sai Kusal
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">Featured Work</div>
        <h2 className="section-title">Agentic AI, shipped to production</h2>
        <p className="section-sub">
          Systems I architected and built end-to-end — from LLM orchestration and code-aware RCA to GPU-backed video AI.
        </p>
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            style={{
              position: 'relative',
              borderRadius: 18,
              border: '1px solid var(--border)',
              background: 'linear-gradient(160deg, rgba(16,28,52,0.55), rgba(6,11,24,0.5))',
              padding: 'clamp(24px, 4vw, 40px)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -60,
                right: -60,
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: p.accent,
                filter: 'blur(90px)',
                opacity: 0.22,
              }}
            />
            <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'baseline', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: 600, letterSpacing: '-0.5px' }}>
                  {p.name}
                </h3>
                <div style={{ fontSize: 15, color: 'var(--text-dim)', marginTop: 4 }}>{p.subtitle}</div>
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: 13.5,
                    color: p.accent,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    border: `1px solid ${p.accent}55`,
                    padding: '7px 15px',
                    borderRadius: 20,
                  }}
                >
                  Live site
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H8M17 7v9" />
                  </svg>
                </a>
              )}
            </div>

            <div
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                marginTop: 18,
                fontSize: 13.5,
                fontWeight: 600,
                color: p.accent,
                background: `${p.accent}1a`,
                padding: '6px 14px',
                borderRadius: 20,
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={p.metricIcon} />
              </svg>
              {p.metric}
            </div>

            <p style={{ position: 'relative', fontSize: 15.5, color: 'var(--text-dim)', lineHeight: 1.7, marginTop: 18, maxWidth: 760 }}>
              {p.description}
            </p>

            <ul style={{ position: 'relative', listStyle: 'none', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 9 }}>
              {p.highlights.map((h, j) => (
                <li key={j} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.6 }}>
                  <span style={{ color: p.accent, flexShrink: 0, marginTop: 1 }}>▹</span>
                  {h}
                </li>
              ))}
            </ul>

            <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 22 }}>
              {p.tags.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 12,
                    padding: '4px 12px',
                    borderRadius: 14,
                    background: 'rgba(120,180,255,0.07)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-dim)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

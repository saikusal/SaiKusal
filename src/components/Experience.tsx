import { motion } from 'framer-motion'
import { experience, certifications, education, achievements } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">Career</div>
        <h2 className="section-title">A track record of reliability</h2>
        <p className="section-sub">Nearly five years across AI engineering, fintech platforms, and mission-critical production operations.</p>
      </motion.div>

      <div style={{ position: 'relative', paddingLeft: 34 }}>
        <div
          style={{
            position: 'absolute',
            left: 11,
            top: 6,
            bottom: 6,
            width: 1.5,
            background: 'linear-gradient(180deg, var(--accent), rgba(120,180,255,0.12))',
          }}
        />
        {experience.map((e, i) => (
          <motion.div
            key={e.company}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ position: 'relative', marginBottom: 44 }}
          >
            <span
              style={{
                position: 'absolute',
                left: -29,
                top: 4,
                width: 13,
                height: 13,
                borderRadius: '50%',
                background: e.current ? 'var(--accent)' : 'var(--bg)',
                border: `2px solid ${e.current ? 'var(--accent)' : 'var(--text-faint)'}`,
                boxShadow: e.current ? '0 0 14px var(--accent)' : 'none',
              }}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(19px, 2.6vw, 24px)', fontWeight: 600 }}>
                {e.company}
              </h3>
              {e.current && (
                <span
                  style={{
                    fontSize: 11.5,
                    padding: '3px 11px',
                    borderRadius: 12,
                    background: 'rgba(55,138,221,0.18)',
                    color: 'var(--blue)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  Current
                </span>
              )}
            </div>
            <div style={{ fontSize: 15, color: 'var(--text-dim)', marginTop: 3 }}>{e.role}</div>
            <div style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 4 }}>{e.period}</div>
            <ul style={{ listStyle: 'none', marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {e.bullets.map((b, j) => (
                <li key={j} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--text-dim)', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--accent)', flexShrink: 0 }}>▹</span>
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* certs + education + achievements */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18, marginTop: 40 }}>
        <Card title="Certifications" icon="cert">
          {certifications.map((c) => (
            <div key={c.name} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 14.5, color: 'var(--text)', fontWeight: 500 }}>{c.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-faint)', marginTop: 2 }}>
                {c.issuer} · {c.period}
              </div>
            </div>
          ))}
        </Card>

        <Card title="Education" icon="edu">
          <div style={{ fontSize: 15, color: 'var(--text)', fontWeight: 500 }}>{education.school}</div>
          <div style={{ fontSize: 13.5, color: 'var(--text-dim)', marginTop: 4 }}>{education.degree}</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-faint)', marginTop: 4 }}>
            {education.period} · {education.detail}
          </div>
        </Card>

        <Card title="Achievements" icon="star">
          {achievements.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 9, fontSize: 13.5, color: 'var(--text-dim)', marginBottom: 12, lineHeight: 1.55 }}>
              <span style={{ color: 'var(--amber)', flexShrink: 0 }}>★</span>
              {a}
            </div>
          ))}
        </Card>
      </div>
    </section>
  )
}

function Card({ title, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      style={{
        borderRadius: 16,
        border: '1px solid var(--border)',
        background: 'rgba(16,28,52,0.4)',
        padding: 24,
      }}
    >
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, marginBottom: 16, color: 'var(--text)' }}>
        {title}
      </div>
      {children}
    </motion.div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

type Metric = {
  label: string
  value: number
  prefix?: string
  suffix?: string
  sub: string
  color: string
}

const metrics: Metric[] = [
  { label: 'Mean time to resolution', value: 42, suffix: '%', sub: 'Reduced via AI-driven RCA & automated troubleshooting on OpsMitra', color: '#378add' },
  { label: 'Deployment time', value: 50, suffix: '%', sub: 'Cut with Jenkins CI/CD pipelines at NPCI Bharat BillPay', color: '#5dcaa5' },
  { label: 'Query latency', value: 1, prefix: '<', suffix: 's', sub: 'Sub-second observability via multi-layer caching', color: '#b39cff' },
  { label: 'Operational signals unified', value: 6, sub: 'Metrics, logs, traces, SOPs, policies & code in one plane', color: '#ffb968' },
]

function Counter({ to, prefix = '', suffix = '', play }: { to: number; prefix?: string; suffix?: string; play: boolean }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!play) return
    let raf = 0
    const start = performance.now()
    const dur = 1100
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(to * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [play, to])
  return (
    <span>
      {prefix}
      {Math.round(n)}
      {suffix}
    </span>
  )
}

export default function Impact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="impact" className="section" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">By the numbers</div>
        <h2 className="section-title">Measurable impact</h2>
        <p className="section-sub">Outcomes that moved real production systems — faster incidents, faster ships, faster queries.</p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            style={{
              position: 'relative',
              borderRadius: 16,
              border: '1px solid var(--border)',
              background: 'linear-gradient(160deg, rgba(16,28,52,0.55), rgba(6,11,24,0.45))',
              padding: 24,
              overflow: 'hidden',
              minHeight: 180,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 130,
                height: 130,
                borderRadius: '50%',
                background: m.color,
                filter: 'blur(60px)',
                opacity: 0.4,
              }}
            />
            <div style={{ position: 'relative', fontSize: 12, color: 'var(--text-faint)', letterSpacing: 1, textTransform: 'uppercase' }}>
              {m.label}
            </div>
            <div
              style={{
                position: 'relative',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(40px, 6vw, 52px)',
                fontWeight: 700,
                marginTop: 8,
                lineHeight: 1,
                color: '#fff',
              }}
            >
              <Counter to={m.value} prefix={m.prefix} suffix={m.suffix} play={inView} />
            </div>
            <div style={{ position: 'relative', fontSize: 13.5, color: 'var(--text-dim)', marginTop: 14, lineHeight: 1.5 }}>
              {m.sub}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

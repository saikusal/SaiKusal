import { motion } from 'framer-motion'
import { skills, skillCategories, type SkillCat } from '../data/portfolio'

const order: SkillCat[] = ['ai', 'lang', 'data', 'obs', 'devops', 'media']

const blurb: Record<SkillCat, string> = {
  ai: 'Agentic orchestration, retrieval, and model tooling',
  lang: 'Backend, frontend, and full-stack product engineering',
  data: 'Streaming, caching, and distributed data stores',
  obs: 'Metrics, logs, traces, and incident intelligence',
  devops: 'Containers, pipelines, and cloud infrastructure',
  media: 'Speech, vision, and real-time content pipelines',
}

function hexA(hex: string, a: number) {
  const v = parseInt(hex.slice(1), 16)
  const r = (v >> 16) & 255
  const g = (v >> 8) & 255
  const b = v & 255
  return `rgba(${r}, ${g}, ${b}, ${a})`
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">Capabilities</div>
        <h2 className="section-title">Skills &amp; technologies</h2>
        <p className="section-sub">
          A production-grade toolkit spanning agentic AI, platform engineering, observability, and media AI.
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 18 }}>
        {order.map((cat, ci) => {
          const meta = skillCategories[cat]
          const items = skills.filter((s) => s.cat === cat)
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
              style={{
                position: 'relative',
                borderRadius: 18,
                border: '1px solid var(--border)',
                background: 'linear-gradient(160deg, rgba(16,28,52,0.5), rgba(6,11,24,0.4))',
                padding: '28px 28px 30px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -50,
                  left: -50,
                  width: 150,
                  height: 150,
                  borderRadius: '50%',
                  background: meta.color,
                  filter: 'blur(80px)',
                  opacity: 0.16,
                }}
              />
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 11, marginBottom: 6 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: meta.color,
                    boxShadow: `0 0 12px ${hexA(meta.color, 0.7)}`,
                  }}
                />
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 18,
                    fontWeight: 600,
                    color: 'var(--text)',
                    letterSpacing: '-0.2px',
                  }}
                >
                  {meta.label}
                </h3>
              </div>
              <p style={{ position: 'relative', fontSize: 13, color: 'var(--text-faint)', marginBottom: 22, paddingLeft: 21 }}>
                {blurb[cat]}
              </p>

              <div style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                {items.map((s) => (
                  <motion.span
                    key={s.name}
                    whileHover={{ y: -2 }}
                    style={{
                      fontSize: 13.5,
                      padding: '8px 15px',
                      borderRadius: 10,
                      color: 'var(--text)',
                      background: hexA(meta.color, 0.08),
                      border: `1px solid ${hexA(meta.color, 0.22)}`,
                      cursor: 'default',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {s.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

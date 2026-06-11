export const profile = {
  name: 'Sai Kusal',
  title: 'Senior AI Engineer',
  tagline: 'Agentic AI · AIDevOps · Intelligent Observability',
  location: 'India',
  email: 'ajithsaikusal@gmail.com',
  phone: '+91-7013055337',
  linkedin: 'https://www.linkedin.com/in/sai-kusal-82b016165/',
  github: 'https://github.com/saikusal',
  resume: '/Sai_Kusal_Resume.pdf',
  summary:
    'Senior AI Engineer with nearly 5 years of experience building agentic AI systems, AIDevOps platforms, intelligent observability, and production-grade media AI workflows. Specialized in LLM-based root cause analysis, RAG architectures, dynamic tool orchestration, real-time incident intelligence, and full-stack product development across Kafka, microservices, AWS, Docker, Kubernetes, Django, React, and monitoring platforms.',
}

export const heroTags = [
  'LLM Orchestration',
  'RAG & pgvector',
  'Code-aware RCA',
  'Real-time Incident Intelligence',
  'Video AI',
]

export const stats = [
  { num: '5+', label: 'Years Experience' },
  { num: '30–50%', label: 'MTTR Reduction' },
  { num: '50%', label: 'Faster Deploys' },
  { num: '3×', label: 'Star of the Month' },
]

export type Project = {
  name: string
  subtitle: string
  link?: string
  accent: string
  metric: string
  metricIcon: string
  description: string
  highlights: string[]
  tags: string[]
}

export const projects: Project[] = [
  {
    name: 'OpsMitra',
    subtitle: 'Enterprise AIDevOps Platform',
    link: 'https://opsmitra-site.vercel.app',
    accent: '#378add',
    metric: 'MTTR reduced 30–50%',
    metricIcon: 'M3 17l6-6 4 4 8-8',
    description:
      'A self-hosted, air-gapped AIDevOps incident control plane combining observability, code-aware RCA, governed remediation, and enterprise connectors.',
    highlights: [
      'Aggregated VictoriaMetrics metrics, Elasticsearch logs, and Jaeger traces into a unified operational intelligence layer.',
      'Built agentic AI orchestration for automated RCA across logs, metrics, traces, SOPs, policies, and historical incidents using LLM-driven tool execution and pgvector-backed RAG.',
      'Implemented zero-SSH remediation, multi-layer caching, and resilience patterns — reducing MTTR by 30–50% and query latency to sub-second.',
      'Designed the EGAP (Event-Graph-Action-Plan) protocol for deterministic, auditable agentic reasoning.',
      'Implemented RBAC, multi-tenancy, and signal analytics; led Prometheus→VictoriaMetrics & Redis→Valkey migrations with zero downtime.',
    ],
    tags: ['Agentic AI', 'RAG', 'pgvector', 'EGAP Protocol', 'Django', 'React', 'Kubernetes', 'VictoriaMetrics'],
  },
  {
    name: 'Kramik',
    subtitle: 'AI Subtitle & Live Censorship Platform',
    link: 'https://kramik.vercel.app',
    accent: '#1d9e75',
    metric: 'Real-time multi-modal safety',
    metricIcon: 'M23 7l-7 5 7 5V7zM1 5h15v14H1z',
    description:
      'A two-product AI video platform: Subtitle Studio for batch subtitle generation and a Live Censorship Pipeline for real-time moderation of live and uploaded streams.',
    highlights: [
      'Built Django/Celery/Redis/PostgreSQL/FFmpeg workflows for upload, transcription, SRT generation, subtitle burn-in, and downloads.',
      'Built RTMP/SRT ingestion with MediaMTX, FFmpeg 30s segmentation, Celery processing, nginx HLS output, and hls.js live playback.',
      'Implemented multi-modal content safety using Whisper large-v3 timestamps, fuzzy profanity matching, Llama Guard 3 8B, NudeNet, and YOLOv8.',
      'Designed severity actions — mute, bleep, blur, blackout — using FFmpeg/NVENC, WebVTT redaction cues, and NVIDIA runtime.',
    ],
    tags: ['Whisper large-v3', 'Llama Guard 3', 'NudeNet', 'YOLOv8', 'FFmpeg', 'HLS/RTMP', 'Celery', 'NVENC'],
  },
  {
    name: 'ASSISTRO',
    subtitle: 'Agentic AI Assistant — ITSM Automation',
    accent: '#7f77dd',
    metric: 'L0/L1 operations automated',
    metricIcon: 'M12 2a2 2 0 012 2v2h4a2 2 0 012 2v3h-2a2 2 0 000 4h2v3a2 2 0 01-2 2h-3v-2a2 2 0 00-4 0v2H6a2 2 0 01-2-2v-3H2a2 2 0 010-4h2V8a2 2 0 012-2h4V4a2 2 0 012-2z',
    description:
      'An agentic AI assistant for L0/L1 IT support automation — service restarts, access provisioning, incident creation, operational checks, and service requests.',
    highlights: [
      'Architected a multi-tool LLM framework integrating APIs, Prometheus, system commands, and RAG-based knowledge retrieval.',
      'Built semantic caching and monitoring-driven insights for fast, context-aware responses.',
      'Automated end-to-end IT operations with dynamic tool orchestration.',
    ],
    tags: ['Agentic AI', 'LangChain', 'Semantic Caching', 'Prometheus', 'RAG', 'Tool Orchestration'],
  },
]

export type SkillCat = 'ai' | 'lang' | 'data' | 'obs' | 'devops' | 'media'

export const skillCategories: Record<SkillCat, { label: string; color: string }> = {
  ai: { label: 'AI / ML', color: '#5dcaff' },
  lang: { label: 'Languages & Frameworks', color: '#5dcaa5' },
  data: { label: 'Data & Messaging', color: '#ff8a73' },
  obs: { label: 'Observability', color: '#b39cff' },
  devops: { label: 'DevOps & Cloud', color: '#7f9cff' },
  media: { label: 'Media AI', color: '#ffb968' },
}

export const skills: { name: string; cat: SkillCat }[] = [
  // AI / ML
  { name: 'Agentic AI', cat: 'ai' },
  { name: 'LLMs', cat: 'ai' },
  { name: 'LLM Tool Orchestration', cat: 'ai' },
  { name: 'RAG', cat: 'ai' },
  { name: 'Semantic Retrieval', cat: 'ai' },
  { name: 'Prompt Engineering', cat: 'ai' },
  { name: 'LangChain', cat: 'ai' },
  { name: 'pgvector', cat: 'ai' },
  { name: 'Sentence Transformers', cat: 'ai' },
  { name: 'Semantic Caching', cat: 'ai' },
  { name: 'EGAP Protocol', cat: 'ai' },
  { name: 'PyTorch', cat: 'ai' },
  { name: 'scikit-learn', cat: 'ai' },
  // Languages & Frameworks
  { name: 'Python', cat: 'lang' },
  { name: 'TypeScript', cat: 'lang' },
  { name: 'Django', cat: 'lang' },
  { name: 'Django REST Framework', cat: 'lang' },
  { name: 'Celery', cat: 'lang' },
  { name: 'React', cat: 'lang' },
  { name: 'Next.js', cat: 'lang' },
  { name: 'REST APIs', cat: 'lang' },
  // Data & Messaging
  { name: 'Apache Kafka', cat: 'data' },
  { name: 'Redis', cat: 'data' },
  { name: 'Valkey', cat: 'data' },
  { name: 'KeyDB', cat: 'data' },
  { name: 'PostgreSQL', cat: 'data' },
  { name: 'Cassandra', cat: 'data' },
  { name: 'Redis Sentinel', cat: 'data' },
  { name: 'API Gateway', cat: 'data' },
  // Observability
  { name: 'Prometheus', cat: 'obs' },
  { name: 'Grafana', cat: 'obs' },
  { name: 'VictoriaMetrics', cat: 'obs' },
  { name: 'Elasticsearch', cat: 'obs' },
  { name: 'Logstash', cat: 'obs' },
  { name: 'Kibana', cat: 'obs' },
  { name: 'Jaeger', cat: 'obs' },
  { name: 'ELK Stack', cat: 'obs' },
  { name: 'Alerting & RCA', cat: 'obs' },
  // DevOps & Cloud
  { name: 'Docker', cat: 'devops' },
  { name: 'Kubernetes', cat: 'devops' },
  { name: 'Jenkins', cat: 'devops' },
  { name: 'CI/CD', cat: 'devops' },
  { name: 'AWS', cat: 'devops' },
  { name: 'nginx', cat: 'devops' },
  { name: 'NVIDIA GPU', cat: 'devops' },
  { name: 'Linux', cat: 'devops' },
  // Media AI
  { name: 'Whisper large-v3', cat: 'media' },
  { name: 'faster-whisper', cat: 'media' },
  { name: 'Llama Guard 3 8B', cat: 'media' },
  { name: 'NudeNet', cat: 'media' },
  { name: 'YOLOv8', cat: 'media' },
  { name: 'FFmpeg', cat: 'media' },
  { name: 'NVENC', cat: 'media' },
  { name: 'HLS', cat: 'media' },
  { name: 'RTMP / SRT', cat: 'media' },
  { name: 'MediaMTX', cat: 'media' },
  { name: 'hls.js', cat: 'media' },
  { name: 'WebVTT', cat: 'media' },
]

export type Experience = {
  company: string
  role: string
  period: string
  current?: boolean
  bullets: string[]
}

export const experience: Experience[] = [
  {
    company: 'ValueLabs',
    role: 'Senior AI Engineer',
    period: 'Mar 2025 – Present',
    current: true,
    bullets: [
      'Engineered OpsMitra — a self-hosted, air-gapped AIDevOps incident control plane with agentic RCA and governed remediation.',
      'Designed the EGAP protocol for deterministic, auditable AI-driven remediation workflows.',
      'Built Kramik, a GPU-backed AI video platform for subtitles and live content censorship.',
      'Architected ASSISTRO, an agentic AI assistant automating L0/L1 IT operations.',
      'Awarded Star of the Month 3× for outstanding performance and incident resolution.',
    ],
  },
  {
    company: 'DBS Technology India (DBS Bank)',
    role: 'Specialist Application Engineer',
    period: 'Nov 2024 – Feb 2025',
    bullets: [
      'Supported DBS production environments across Singapore, Hong Kong, and Indonesia.',
      'Configured PGA alerts using Prometheus/Grafana and performed RCA for high-impact incidents.',
      'Performed end-to-end functional and load testing using internal simulators across Kafka, Redis, KeyDB, and microservices.',
    ],
  },
  {
    company: 'NPCI Bharat BillPay',
    role: 'Senior Application Engineer',
    period: 'Aug 2021 – Nov 2024',
    bullets: [
      'Implemented Jenkins CI/CD pipelines, reducing deployment time by 50%, with Prometheus/Grafana monitoring.',
      'Managed Kafka clusters — tuning, JVM config, capacity planning, backups, DR, and scaling for BBPS pipelines.',
      'Developed ELK dashboards and supported KeyDB multi-master & Redis Sentinel failover for active-active BBPS.',
      'Recognized as part of the Best Team of the Year.',
    ],
  },
]

export const certifications = [
  { name: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', period: 'Jun 2025 – Jun 2028' },
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', period: 'Oct 2025 – Oct 2028' },
]

export const education = {
  school: 'SRM University',
  degree: 'B.Tech, Electronics & Communication Engineering',
  period: 'Jun 2017 – Jun 2021',
  detail: 'CGPA 9.2 · Chennai, India',
}

export const achievements = [
  'Awarded Star of the Month 3× for outstanding performance and incident resolution at ValueLabs.',
  'Part of the team recognized as Best Team of the Year at NPCI Bharat BillPay.',
]

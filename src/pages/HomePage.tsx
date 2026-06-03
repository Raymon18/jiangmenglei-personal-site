import { useEffect, useRef } from 'react'

// ─── Scatter dots background ───
function ScatterDots() {
  const dots = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: 3 + Math.random() * 5,
    delay: `${Math.random() * 4}s`,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {dots.map(d => (
        <div
          key={d.id}
          className="scatter-dot absolute bg-accent/40 rounded-none"
          style={{
            top: d.top,
            left: d.left,
            width: d.size,
            height: d.size,
            animationDelay: d.delay,
          }}
        />
      ))}
    </div>
  )
}

// ─── Scroll reveal hook ───
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    el.querySelectorAll('.reveal-item').forEach(child => obs.observe(child))
    return () => obs.disconnect()
  }, [])
  return ref
}

// ─── Section label ───
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-3 block">
      {children}
    </span>
  )
}

// ─── Data ───
const EDUCATION = [
  {
    period: '2017 — 2020',
    school: '北京邮电大学',
    degree: '信息与通信工程 · 硕士',
    focus: 'UAV 自组网路由算法与移动预测',
    highlights: [
      '研究方向：无人机自组网中的移动预测与虚拟路由机制',
      '以唯一第一作者在 GLOBECOM 2019（国际顶级会议）发表论文',
      '以学生第一作者在 IEEE IoT Journal（中科院一区）发表论文',
      '研究覆盖 IoT-UAV 网络架构、空间分区路由等前沿课题',
    ],
  },
  {
    period: '2013 — 2017',
    school: '北京交通大学',
    degree: '通信工程 · 学士',
    focus: '通信工程基础理论与系统设计',
    highlights: [
      '系统学习信号与系统、通信原理、数字信号处理等核心课程',
      '奠定信息与通信工程学科的理论底座',
      '为硕士阶段 UAV 网络研究提供扎实的通信理论支撑',
    ],
  },
]

const EXPERIENCE = [
  {
    period: '2025.04 — 至今',
    org: '北京达佳互联信息技术有限公司',
    dept: '可灵AI事业部',
    title: '高级工程师',
    desc: '大模型架构方向，负责核心系统设计与工程落地',
  },
  {
    period: '2020.07 — 2025.03',
    org: '北京达佳互联信息技术有限公司',
    dept: '社区科学线',
    title: '高级工程师',
    desc: '社区科学体系架构建设，从零到一搭建技术底座',
  },
]

const PUBLICATIONS = [
  {
    tag: '唯一第一作者',
    authors: 'Jiang Menglei, Zhang Qixun, Feng Zhiyong, Han Zhu, Li Wei',
    title: 'Mobility Prediction Based Virtual Routing for Ad Hoc UAV Network',
    venue: 'GLOBECOM 2019',
    location: '美国夏威夷',
  },
  {
    tag: '学生第一作者',
    authors: 'Zhang Qixun, Jiang Menglei, Feng Zhiyong, Li Wei, Zhang Wei, Pan Miao',
    title: 'IoT Enabled UAV: Network Architecture and Routing Algorithm',
    venue: 'IEEE Internet of Things Journal',
    location: 'Vol.6(2): 3727–3742, 2019',
  },
  {
    tag: '学生第二作者',
    authors: 'Zhang Pengyi, Zhang Qixun, Jiang Menglei, Feng Zhiyong',
    title: 'Cube Based Space Region Partition Routing Algorithm in UAV Networks',
    venue: 'APCC 2019',
    location: '澳大利亚珀斯',
  },
]

const PATENT = {
  title: '工作流优化方法、装置、电子设备及存储介质',
  number: 'CN202510984358.0',
  date: '2025-09-16',
}

const SKILLS = [
  { label: '大模型架构', items: ['LLM Serving', '推理优化', '模型部署', '分布式训练'] },
  { label: '系统设计', items: ['高可用架构', '微服务', '性能调优', '容量规划'] },
  { label: '工程实践', items: ['TypeScript', 'Python', 'Go', 'Kubernetes'] },
]

// ─── Page ───
export default function HomePage() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef} className="min-h-screen bg-surface">
      {/* ── Nav ── */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="font-heading font-bold text-lg tracking-tight text-foreground">
              JML<span className="text-accent">.</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
            <a href="#about" className="hover:text-accent transition-colors duration-150">关于</a>
            <a href="#experience" className="hover:text-accent transition-colors duration-150">经历</a>
            <a href="#research" className="hover:text-accent transition-colors duration-150">学术</a>
            <a href="#skills" className="hover:text-accent transition-colors duration-150">技能</a>
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground hidden sm:block">
            Senior Engineer
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="about" className="relative min-h-[92vh] flex items-center pt-20">
        <ScatterDots />
        <div className="relative max-w-6xl mx-auto px-6 w-full">
          <div className="reveal-item">
            <SectionLabel>大模型架构工程师</SectionLabel>
          </div>
          <h1 className="reveal-item font-heading font-bold tracking-tighter leading-[0.9] text-foreground
            text-5xl sm:text-7xl md:text-8xl lg:text-9xl">
            姜梦磊
          </h1>
          <div className="reveal-item mt-6 flex items-center gap-3">
            <div className="w-12 h-px bg-accent" />
            <span className="font-mono text-sm text-muted-foreground">
              北京达佳互联 · 可灵AI事业部
            </span>
          </div>
          <p className="reveal-item mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            五年快手技术栈深度沉淀，从社区科学线到可灵AI事业部，始终站在大模型落地的第一线。
            硕士毕业于北邮信息与通信工程，研究方向覆盖 UAV 网络路由与移动预测，以第一作者在 GLOBECOM 发表成果。
          </p>
          <div className="reveal-item mt-10 flex flex-wrap gap-4">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-surface font-mono text-xs tracking-[0.15em] uppercase
                hover:bg-accent transition-colors duration-150 rounded-none"
            >
              查看经历 <span className="text-accent group-hover:translate-x-1 transition-transform duration-150">→</span>
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 px-6 py-3 border border-foreground text-foreground font-mono text-xs tracking-[0.15em] uppercase
                hover:bg-foreground hover:text-surface transition-colors duration-150 rounded-none"
            >
              学术成果
            </a>
          </div>
        </div>
      </section>

      {/* ── Education ── */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal-item">
            <SectionLabel>教育与学习经历 / Education</SectionLabel>
          </div>
          <div className="space-y-6">
            {EDUCATION.map((e, i) => (
              <div
                key={i}
                className="reveal-item group border border-border bg-card p-8 hover:border-foreground transition-colors duration-150 rounded-none"
              >
                <div className="flex flex-col md:flex-row md:items-start md:gap-12">
                  {/* Left: school info */}
                  <div className="shrink-0 md:w-56">
                    <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
                      {e.period}
                    </span>
                    <h3 className="mt-2 font-heading font-bold text-xl tracking-tight text-foreground">
                      {e.school}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-muted-foreground">{e.degree}</p>
                    <p className="mt-2 text-sm text-foreground/80 font-medium leading-snug">
                      {e.focus}
                    </p>
                  </div>
                  {/* Right: highlights */}
                  <div className="mt-4 md:mt-0 flex-1">
                    <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
                      核心成果
                    </div>
                    <ul className="space-y-2">
                      {e.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                          <span className="shrink-0 mt-1.5 w-1.5 h-1.5 bg-accent rounded-none" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience (Bento Grid) ── */}
      <section id="experience" className="py-24 md:py-32 bg-surface-alt">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal-item">
            <SectionLabel>工作经历 / Experience</SectionLabel>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Main card — large */}
            <div className="reveal-item md:col-span-8 border border-border bg-card p-8 hover:border-foreground transition-colors duration-150 rounded-none">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
                {EXPERIENCE[0].period}
              </span>
              <h3 className="mt-3 font-heading font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
                {EXPERIENCE[0].title}
              </h3>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                {EXPERIENCE[0].org} · {EXPERIENCE[0].dept}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground max-w-lg">
                {EXPERIENCE[0].desc}
              </p>
              {/* Terminal-style decoration */}
              <div className="mt-6 font-mono text-xs text-muted-foreground/60 border-t border-border pt-4">
                <span className="text-accent">$</span> kling-ai serve --model large <span className="terminal-cursor" />
              </div>
            </div>

            {/* Side card — patent */}
            <div className="reveal-item md:col-span-4 border border-border bg-code-black text-white p-6 hover:border-accent transition-colors duration-150 rounded-none flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-accent">
                  PATENT
                </span>
                <h3 className="mt-3 font-heading font-semibold text-lg tracking-tight leading-snug">
                  {PATENT.title}
                </h3>
              </div>
              <div className="mt-4 font-mono text-[11px] text-white/50">
                <div>{PATENT.number}</div>
                <div>{PATENT.date}</div>
              </div>
            </div>

            {/* Second experience — full width */}
            <div className="reveal-item md:col-span-12 border border-border bg-card p-8 hover:border-foreground transition-colors duration-150 rounded-none">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-accent">
                {EXPERIENCE[1].period}
              </span>
              <h3 className="mt-3 font-heading font-bold text-2xl tracking-tight text-foreground">
                {EXPERIENCE[1].title}
              </h3>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                {EXPERIENCE[1].org} · {EXPERIENCE[1].dept}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground max-w-xl">
                {EXPERIENCE[1].desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Research & Publications (Dark) ── */}
      <section id="research" className="py-24 md:py-32 bg-code-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal-item">
            <SectionLabel className="text-white/40">学术成果 / Publications</SectionLabel>
          </div>

          <div className="space-y-0">
            {PUBLICATIONS.map((p, i) => (
              <div
                key={i}
                className="reveal-item group border-b border-white/10 py-8 hover:bg-white/5 transition-colors duration-150 -mx-4 px-4"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-3 md:gap-8">
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] uppercase text-accent mt-1">
                    {p.tag}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-lg sm:text-xl tracking-tight text-white leading-snug">
                      {p.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs text-white/40 leading-relaxed">
                      {p.authors}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-white/50">
                      <span>{p.venue}</span>
                      <span>·</span>
                      <span>{p.location}</span>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.15em] text-white/20 mt-1">
                    [{String(i + 1).padStart(2, '0')}]
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section id="skills" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal-item">
            <SectionLabel>技术栈 / Skills</SectionLabel>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILLS.map((s, i) => (
              <div
                key={i}
                className="reveal-item border border-border bg-card p-6 hover:border-foreground transition-colors duration-150 rounded-none"
              >
                <h3 className="font-heading font-bold text-lg tracking-tight text-foreground">
                  {s.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map(item => (
                    <span
                      key={item}
                      className="font-mono text-[11px] tracking-wide px-3 py-1.5 bg-surface-alt text-muted-foreground rounded-none"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="font-heading font-bold tracking-tight text-foreground">
            JML<span className="text-accent">.</span>
          </div>
          <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            © {new Date().getFullYear()} Jiang Menglei — All rights reserved
          </div>
        </div>
      </footer>
    </div>
  )
}

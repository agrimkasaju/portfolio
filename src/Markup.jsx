import React, { useEffect } from 'react'
import MacbookShowcase from './MacbookShowcase.jsx'
import ProjectRow from './ProjectRow.jsx'
import { PROJECTS_DATA } from './portfolioData.js'

const Markup = ({
  isDark,
  toggleTheme,
  activeThemeId,
  selectProjectTheme,
  resetTheme,
  projectThemes
}) => {
  const currentTheme = projectThemes[activeThemeId] || projectThemes.default

  useEffect(() => {
    // 1. Omid Hemmati-style IntersectionObserver Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Array.from(revealElements).indexOf(entry.target)
            const delay = (idx >= 0 ? idx % 5 : 0) * 45
            setTimeout(() => {
              entry.target.classList.add('visible')
            }, delay)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    revealElements.forEach((el) => observer.observe(el))

    // 2. 3D Perspective Tilt on Cards (Desktop Pointer Devices)
    const isTouch = window.matchMedia('(hover: none)').matches
    const tiltCards = document.querySelectorAll('.tilt-card')
    const MAX_TILT = 2 // degrees

    const handleMouseMove = (e) => {
      const card = e.currentTarget
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateY = ((x - centerX) / centerX) * MAX_TILT
      const rotateX = ((centerY - y) / centerY) * MAX_TILT
      card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px) scale(1.005)`
    }

    const handleMouseLeave = (e) => {
      const card = e.currentTarget
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)'
    }

    if (!isTouch) {
      tiltCards.forEach((card) => {
        card.addEventListener('mousemove', handleMouseMove)
        card.addEventListener('mouseleave', handleMouseLeave)
      })
    }

    return () => {
      observer.disconnect()
      if (!isTouch) {
        tiltCards.forEach((card) => {
          card.removeEventListener('mousemove', handleMouseMove)
          card.removeEventListener('mouseleave', handleMouseLeave)
        })
      }
    }
  }, [])

  return (
    <div className="page-fadeup max-w-4xl mx-auto px-4 py-8 mt-2 sm:mt-3">
      {/* Hero Section */}
      <section id="heroCard" className="reveal grid grid-cols-[100px_minmax(0,1fr)] sm:grid-cols-[130px_minmax(0,1fr)] md:grid-cols-[140px_minmax(0,1fr)] gap-4 sm:gap-6 mb-8 sm:mb-10 items-center">
        {/* Geometric Monogram Badge */}
        <div
          className="tilt-card relative w-[100px] h-[100px] sm:w-[130px] sm:h-[130px] md:w-[140px] md:h-[140px] bg-zinc-100 dark:bg-zinc-900 border-2 flex flex-col items-center justify-center transition-all duration-300"
          style={{ borderColor: 'var(--accent-color)' }}
        >
          <span className="text-3xl sm:text-4xl font-extrabold tracking-tighter" style={{ color: 'var(--accent-color)' }}>
            AK
          </span>
          <span className="text-[9px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mt-1 font-mono">
            ENGINEERING
          </span>
        </div>

        <div className="min-w-0 flex flex-col justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-zinc-100">
              Agrim Kasaju
            </h1>
            <p className="text-xs sm:text-sm font-medium mt-1.5 leading-relaxed text-zinc-800 dark:text-zinc-200">
              Computer Systems Engineering Student @ Carleton University
            </p>
          </div>

          {/* Quick Action Links */}
          <div className="flex flex-wrap gap-2 mt-4">
            <a
              href="https://github.com/agrimkasaju"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer px-3 py-1.5 text-xs font-semibold border text-white transition-all duration-200 inline-flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--accent-color)', borderColor: 'var(--accent-color)' }}
            >
              <i className="fa-brands fa-github text-sm"></i> GitHub
            </a>
            <a
              href="mailto:agrimkasaju@gmail.com"
              className="btn-shimmer px-3 py-1.5 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-all duration-200 inline-flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Me
            </a>
            <a
              href="/recent-projects"
              className="btn-shimmer px-3 py-1.5 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-all duration-200 inline-flex items-center gap-1.5"
            >
              <i className="fa-solid fa-layer-group text-xs"></i> All Projects
            </a>
            <a
              href="/techstack"
              className="btn-shimmer px-3 py-1.5 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 transition-all duration-200 inline-flex items-center gap-1.5"
            >
              <i className="fa-solid fa-code text-xs"></i> Tech Stack
            </a>
          </div>
        </div>
      </section>

      {/* About & Experience Showcase (Apple-style MacBook Interactive Display) */}
      <MacbookShowcase
        isDark={isDark}
        toggleTheme={toggleTheme}
        activeThemeId={activeThemeId}
        resetTheme={resetTheme}
        currentTheme={currentTheme}
      />

      {/* Featured Projects */}
      <section id="projects" className="reveal mb-4">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <span>Featured Projects</span>
            <span className="text-xs font-normal text-zinc-500">(Select Accent Theme or Watch Demo)</span>
          </h2>
        </div>

        <div>
          {PROJECTS_DATA.map((proj, idx) => (
            <ProjectRow
              key={proj.id}
              project={proj}
              isSelectedTheme={activeThemeId === proj.id}
              onSelectTheme={selectProjectTheme}
              showDivider={idx < PROJECTS_DATA.length - 1}
            />
          ))}
        </div>
      </section>

      {/* Skills & Capabilities Overview */}
      <section className="reveal bg-white dark:bg-zinc-900 p-4 border border-zinc-200 dark:border-zinc-800 mb-4">
        <div className="flex items-center justify-between mb-3 pb-1 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="text-base font-bold">Technical Core Competencies</h2>
          <a href="/techstack" className="text-xs hover:underline font-medium" style={{ color: 'var(--accent-color)' }}>
            Expanded Tech Stack &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <h3 className="font-bold text-zinc-800 dark:text-zinc-200 mb-1.5">Languages</h3>
            <div className="flex flex-wrap gap-1">
              {['C', 'C++', 'Go', 'Python', 'Bash', 'C#', 'TypeScript', 'JavaScript', 'SQL (SQLite)', 'Verilog'].map((s) => (
                <span key={s} className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-zinc-800 dark:text-zinc-200 mb-1.5">AI & Machine Learning</h3>
            <div className="flex flex-wrap gap-1">
              {['ONNX Runtime', 'QLoRA', 'llama.cpp', 'TensorFlow Lite', 'EfficientDet-Lite0', 'INT8 Quantization', 'OpenCV', 'openWakeWord', 'LLM APIs (Gemini, Groq)'].map((s) => (
                <span key={s} className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-zinc-800 dark:text-zinc-200 mb-1.5">Systems & Embedded</h3>
            <div className="flex flex-wrap gap-1">
              {['Linux (POSIX APIs)', 'POSIX Threads', 'Semaphores', 'Shared Memory', 'IPC', 'Xilinx Zynq-7000', 'ARM Cortex-A9', 'TI MSP432', 'AXI', 'Vulkan', 'Raspberry Pi', 'RTOS', 'UART / I2C / SPI'].map((s) => (
                <span key={s} className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-zinc-800 dark:text-zinc-200 mb-1.5">Security, Web & DevOps</h3>
            <div className="flex flex-wrap gap-1">
              {['Mutual TLS (mTLS)', 'X.509 Certificates', 'ZTP/BootZ', 'gRPC', 'SHA-256', 'RBAC', 'Bcrypt', 'STRIDE', 'iptables', '.NET', 'React', 'Vite', 'asyncio', 'WebSockets', 'Docker', 'GitHub Actions CI/CD', 'Pytest'].map((s) => (
                <span key={s} className="px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Connect / Footer */}
      <footer className="reveal border-t border-zinc-200 dark:border-zinc-800 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-2">
        <p>&copy; 2026 Agrim Kasaju · Computer Systems Engineering</p>
        <div className="flex gap-4">
          <a href="https://github.com/agrimkasaju" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
          <a href="mailto:agrimkasaju@gmail.com" className="hover:underline">Email</a>
          <a href="https://cuportfolio.carleton.ca/view/view.php?t=324dcd03b60a3b3376f0" target="_blank" rel="noopener noreferrer" className="hover:underline">cuPortfolio</a>
        </div>
      </footer>
    </div>
  )
}

export default Markup

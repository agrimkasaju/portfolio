import { useEffect, useState } from 'react'
import './App.css'
import { applyDocumentTheme, applyProjectTheme } from './theme.js'
import { PROJECTS_DATA } from './portfolioData.js'
import ProjectRow from './ProjectRow.jsx'

const RecentProj = () => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark')
  const [activeThemeId, setActiveThemeId] = useState(
    () => localStorage.getItem('active-project-theme') || 'default'
  )
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    applyDocumentTheme(isDark)
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    applyProjectTheme(activeThemeId)
  }, [activeThemeId, isDark])

  useEffect(() => {
    requestAnimationFrame(() => {
      setIsVisible(true)
    })
  }, [])

  const onThemeButtonClick = () => {
    setIsDark((prev) => !prev)
  }

  const handleSelectTheme = (themeId) => {
    setActiveThemeId(themeId)
    applyProjectTheme(themeId)
  }

  return (
    <div
      className={`max-w-4xl mx-auto px-4 py-8 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <section className="p-3 page-divider-b mb-3">
        <div className="grid grid-cols-[auto_1fr_auto] items-center mb-2 min-h-[32px]">
          <a
            href="/"
            className="justify-self-start inline-flex items-center gap-1 text-[12px] sm:text-[13px] text-zinc-900 dark:text-zinc-100 hover:underline"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <path
                d="M14 10H4M4 10L8 6M4 10L8 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span>Back to Home</span>
          </a>
          <h1 className="hidden sm:block text-lg font-bold text-center">Projects Portfolio</h1>
          <button
            type="button"
            onClick={onThemeButtonClick}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`group relative justify-self-end w-[28px] h-[28px] border-0 bg-transparent text-[12px] inline-flex items-center justify-center p-0 rounded-full overflow-hidden transition-all duration-200 ${
              isDark ? 'text-zinc-100' : 'text-zinc-700'
            }`}
          >
            {isDark ? (
              <i className="fa-solid fa-moon text-sm"></i>
            ) : (
              <i className="fa-solid fa-sun text-sm"></i>
            )}
          </button>
        </div>
        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          Applied engineering projects across LLM alignment and quantization, voice AI orchestration, access control security, edge ML, and operating systems concurrency.
        </p>
      </section>

      <section className="p-1 sm:p-3">
        {PROJECTS_DATA.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            isSelectedTheme={activeThemeId === project.id}
            onSelectTheme={handleSelectTheme}
            showDivider={index < PROJECTS_DATA.length - 1}
          />
        ))}
      </section>
    </div>
  )
}

export default RecentProj

import React, { useState } from 'react'
import ProjectMedia from './ProjectMedia.jsx'

/**
 * Horizontal 2-column project row with progressive disclosure, theme toggle, and demo lightbox.
 */
const ProjectRow = ({
  project,
  isSelectedTheme = false,
  onSelectTheme,
  showDivider = true
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const detailsId = `project-details-${project.id}`

  return (
    <div className="relative">
      <article className="flex flex-col md:flex-row gap-6 md:gap-8 py-8 relative">
        {/* Left Media Column */}
        <div className="w-full md:w-[320px] lg:w-[360px] shrink-0">
          <ProjectMedia
            media={project.media}
            title={project.title}
            isLightboxOpen={isLightboxOpen}
            onOpenLightbox={() => setIsLightboxOpen(true)}
            onCloseLightbox={() => setIsLightboxOpen(false)}
          />
        </div>

        {/* Right Content Column */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* 1) Header row: tag badge, period text, Accent Theme toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border"
                style={{
                  borderColor: isSelectedTheme ? 'var(--accent-color)' : '#d4d4d8',
                  color: isSelectedTheme ? 'var(--accent-color)' : undefined
                }}
              >
                {project.tag}
              </span>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {project.period}
              </span>
            </div>

            {onSelectTheme && (
              <button
                type="button"
                onClick={() => onSelectTheme(project.id)}
                aria-pressed={isSelectedTheme}
                className="text-[11px] font-mono px-2 py-0.5 border transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  borderColor: isSelectedTheme ? 'var(--accent-color)' : undefined,
                  backgroundColor: isSelectedTheme ? 'var(--accent-color)' : undefined,
                  color: isSelectedTheme ? '#ffffff' : undefined
                }}
              >
                <span>{isSelectedTheme ? 'Active Theme' : 'Accent Theme'}</span>
              </button>
            )}
          </div>

          {/* 2) Title */}
          <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug mb-2">
            {project.title}
          </h3>

          {/* 3) Progressive disclosure: 1-sentence thesis + Expand/Collapse */}
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
            {project.thesis}{' '}
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1 font-mono text-xs font-semibold hover:underline cursor-pointer ml-1"
              style={{ color: 'var(--accent-color)' }}
            >
              <span>{isExpanded ? 'Collapse' : 'Expand'}</span>
              <svg
                aria-hidden="true"
                className={`h-3 w-3 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </p>

          {isExpanded && (
            <div
              id={detailsId}
              className="mb-3 space-y-2 border-l-2 pl-3 py-1"
              style={{ borderColor: 'var(--accent-color)' }}
            >
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {project.description}
              </p>
              <ul className="text-[11px] sm:text-xs space-y-1.5 text-zinc-600 dark:text-zinc-400 pl-4 list-disc">
                {project.metrics.map((metric, idx) => (
                  <li key={idx}>{metric}</li>
                ))}
              </ul>
            </div>
          )}

          {/* 4) Tech stack pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((item) => (
              <span
                key={item}
                className="text-[11px] px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* 5) Action pills: Code & Watch Demo */}
          <div className="mt-auto flex flex-wrap items-center gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
            >
              <i className="fa-brands fa-github text-xs"></i>
              <span>Code</span>
            </a>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border text-white transition-opacity hover:opacity-90 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-color)',
                borderColor: 'var(--accent-color)'
              }}
            >
              <i className="fa-solid fa-play text-[10px]"></i>
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </article>

      {showDivider && (
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-zinc-300 dark:via-zinc-700 to-transparent"
        />
      )}
    </div>
  )
}

export default ProjectRow

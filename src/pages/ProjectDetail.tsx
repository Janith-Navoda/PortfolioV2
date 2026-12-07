import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { GitHubIcon } from '../components/ui/SocialIcons'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)

  if (!project) return <Navigate to="/projects" replace />

  const currentIndex = projects.findIndex((p) => p.id === id)
  const prev = projects[currentIndex - 1] ?? null
  const next = projects[currentIndex + 1] ?? null

  return (
    <main className="min-h-screen pt-28 pb-24 px-6 max-w-4xl mx-auto">
      {/* Back link */}
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors mb-10 group"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        All projects
      </Link>

      {/* Hero image */}
      <div className="w-full aspect-video bg-[#111111] border border-[#1f1f1f] rounded-sm mb-10 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-xs text-[#3f3f3f] tracking-widest uppercase">
              No preview
            </span>
          </div>
        )}
      </div>

      {/* Title + links */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#f0f0f0] leading-tight">
          {project.title}
        </h1>

        <div className="flex items-center gap-3 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#1f1f1f] bg-[#111111] text-[#a0a0a0] hover:border-[#3f3f3f] hover:text-[#f0f0f0] text-sm transition-colors rounded-sm"
            >
              <GitHubIcon size={14} />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#f0f0f0] text-[#0a0a0a] hover:bg-white text-sm font-medium transition-colors rounded-sm"
            >
              <ExternalLink size={14} />
              Live site
            </a>
          )}
        </div>
      </div>

      {/* Tools */}
      <div className="flex flex-wrap gap-2 mb-10">
        {project.tools.map((tool) => (
          <span
            key={tool}
            className="font-mono text-xs text-[#a0a0a0] border border-[#1f1f1f] bg-[#111111] px-3 py-1.5 rounded-sm"
          >
            {tool}
          </span>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-[#1f1f1f] mb-10" />

      {/* Long description */}
      <div className="prose-custom">
        <p className="text-[#a0a0a0] text-base leading-relaxed whitespace-pre-line">
          {project.longDescription}
        </p>
      </div>

      {/* Prev / Next navigation */}
      <div className="mt-20 pt-8 border-t border-[#1f1f1f] grid grid-cols-2 gap-4">
        {prev ? (
          <Link
            to={`/projects/${prev.id}`}
            className="flex flex-col gap-1 group"
          >
            <span className="font-mono text-xs text-[#a0a0a0] tracking-wide">← Previous</span>
            <span className="text-[#f0f0f0] text-sm font-medium group-hover:text-white transition-colors">
              {prev.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            to={`/projects/${next.id}`}
            className="flex flex-col gap-1 items-end text-right group"
          >
            <span className="font-mono text-xs text-[#a0a0a0] tracking-wide">Next →</span>
            <span className="text-[#f0f0f0] text-sm font-medium group-hover:text-white transition-colors">
              {next.title}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </main>
  )
}

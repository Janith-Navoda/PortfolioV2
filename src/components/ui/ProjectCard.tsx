import { useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
  variant?: 'preview' | 'grid'
}

export default function ProjectCard({ project, variant = 'preview' }: ProjectCardProps) {
  const navigate = useNavigate()

  const handleClick = () => navigate(`/projects/${project.id}`)

  const isPreview = variant === 'preview'

  return (
    <article
      onClick={handleClick}
      className={`
        group relative flex flex-col bg-[#111111] border border-[#1f1f1f] rounded-sm
        cursor-pointer hover:border-[#3f3f3f] transition-all duration-300
        ${isPreview ? 'w-72 shrink-0 h-[320px]' : 'w-full'}
      `}
    >
      {/* Image area */}
      <div className="w-full h-36 bg-[#1a1a1a] overflow-hidden rounded-t-sm relative shrink-0">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-xs text-[#3f3f3f] tracking-widest uppercase">
              No preview
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/30 transition-colors duration-300" />

        {/* Arrow icon on hover */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowUpRight size={16} className="text-[#f0f0f0]" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-[#f0f0f0] font-semibold text-base mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-[#a0a0a0] text-sm leading-relaxed line-clamp-2 flex-1">
          {project.shortDescription}
        </p>

        {/* Tools row */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="font-mono text-xs text-[#a0a0a0] border border-[#1f1f1f] px-2 py-0.5 rounded-sm"
            >
              {tool}
            </span>
          ))}
          {project.tools.length > 3 && (
            <span className="font-mono text-xs text-[#3f3f3f] px-1 py-0.5">
              +{project.tools.length - 3}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

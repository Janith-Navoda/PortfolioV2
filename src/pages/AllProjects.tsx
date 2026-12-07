import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ProjectCard from '../components/ui/ProjectCard'
import { projects } from '../data/projects'

export default function AllProjects() {
  return (
    <main className="min-h-screen pt-28 pb-24 px-6 max-w-6xl mx-auto">
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors mb-10 group"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        Back to home
      </Link>

      {/* Header */}
      <div className="mb-12">
        <p className="font-mono text-xs text-[#a0a0a0] tracking-widest uppercase mb-3">
          All work
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-[#f0f0f0] leading-tight">
          Projects
        </h1>
        <p className="text-[#a0a0a0] text-base mt-4 max-w-lg">
          A collection of things I&apos;ve designed and built. Click any card for the full story.
        </p>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} variant="grid" />
        ))}
      </div>
    </main>
  )
}

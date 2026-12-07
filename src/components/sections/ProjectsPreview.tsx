import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import SectionLabel from '../ui/SectionLabel'
import ProjectCard from '../ui/ProjectCard'
import { projects } from '../../data/projects'

const CARD_WIDTH = 288  // w-72
const GAP = 16          // gap-4
const SCROLL_AMOUNT = CARD_WIDTH + GAP

export default function ProjectsPreview() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -SCROLL_AMOUNT : SCROLL_AMOUNT,
      behavior: 'smooth',
    })
  }

  return (
    /*
     * The section itself is full-width (no max-w here) so the scroll row
     * can bleed to the viewport edge, but all text/controls stay inside
     * the max-w-6xl container.
     */
    <section id="projects" className="py-24 w-full overflow-hidden">
      {/* Constrained header */}
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel index="04" label="Projects" />

        <div className="flex items-end justify-between mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f0] leading-tight">
            Things I&apos;ve built.
          </h2>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              className="p-2 border border-[#1f1f1f] text-[#a0a0a0] hover:border-[#3f3f3f] hover:text-[#f0f0f0] transition-colors rounded-sm"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              className="p-2 border border-[#1f1f1f] text-[#a0a0a0] hover:border-[#3f3f3f] hover:text-[#f0f0f0] transition-colors rounded-sm"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable row — centred when cards don't fill the width, scrollable when they do */}
      <div
        ref={scrollRef}
        className="overflow-x-auto pb-6 scrollbar-hide"
      >
        <div className="flex items-start justify-center gap-4 px-6 min-w-full w-max mx-auto">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} variant="preview" />
          ))}
        </div>
      </div>

      {/* View all link */}
      <div className="max-w-6xl mx-auto px-6 mt-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-sm text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors group"
        >
          View all projects
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}

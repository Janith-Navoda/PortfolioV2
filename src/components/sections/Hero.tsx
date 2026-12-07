import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { personal } from '../../data/personal'
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '../ui/SocialIcons'

const roles = ['Software Developer', 'Problem Solver', 'Tech Enthusiast']

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIndex <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex))
        setCharIndex((c) => c + 1)
      }, 80)
    } else if (!deleting && charIndex > current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1))
        setCharIndex((c) => c - 1)
      }, 45)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, roleIndex])

  return (
    /* Full-viewport section with relative for the scroll hint */
    <section className="relative min-h-screen flex flex-col justify-center">
      {/* Constrained content — pt-16 clears the fixed navbar */}
      <div className="w-full max-w-6xl mx-auto px-6 pt-16 pb-24">
        <div className="max-w-2xl">
          {/* Greeting label */}
          <p className="font-mono text-xs text-[#a0a0a0] tracking-widest uppercase mb-6">
            Hello, I&apos;m
          </p>

          {/* Name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#f0f0f0] leading-none tracking-tight mb-5">
            {personal.name}
          </h1>

          {/* Typed role — fixed height prevents layout shift */}
          <div className="h-9 flex items-center mb-6">
            <span className="text-xl sm:text-2xl font-mono text-[#a0a0a0]">
              {displayed}
              <span className="inline-block w-[2px] h-5 bg-[#f0f0f0] ml-1 animate-pulse align-middle" />
            </span>
          </div>

          {/* Bio */}
          <p className="text-[#a0a0a0] text-base sm:text-lg leading-relaxed max-w-lg mb-10">
            {personal.bio}
          </p>

          {/* CTA row */}
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={personal.cvUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f0f0f0] text-[#0a0a0a] text-sm font-medium rounded-sm hover:bg-white transition-colors"
            >
              <Download size={15} />
              Download CV
            </a>

            <div className="flex items-center gap-5">
              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
              >
                <GitHubIcon size={20} />
              </a>
              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
              >
                <LinkedInIcon size={20} />
              </a>
              {personal.social.twitter && (
              <a
                href={personal.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
              >
                <TwitterIcon size={20} />
              </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint — anchored to bottom of the section */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 pointer-events-none">
        <span className="font-mono text-xs text-[#a0a0a0] tracking-widest uppercase">
          scroll
        </span>
        <div className="w-px h-10 bg-[#a0a0a0]" />
      </div>
    </section>
  )
}

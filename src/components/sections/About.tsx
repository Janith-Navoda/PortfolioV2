import SectionLabel from '../ui/SectionLabel'
import { personal } from '../../data/personal'

const highlights = [
  { value: '6+', label: 'Months Industry Experience' },
  { value: '6+', label: 'Projects Built' },
  { value: '10+', label: 'Technologies Used' },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionLabel index="01" label="About" />

      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
        {/* Bio */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f0] leading-tight mb-6">
            Building things that
            <br />
            <span className="text-[#a0a0a0]">actually work.</span>
          </h2>
          <p className="text-[#a0a0a0] text-base leading-relaxed">
            {personal.bio}
          </p>
          <p className="text-[#a0a0a0] text-base leading-relaxed mt-4">
            I focus on writing clean, maintainable code and I enjoy working
            across the full stack from designing APIs to polishing user
            interfaces. I&apos;m always looking for opportunities to learn and grow.
          </p>
        </div>

        {/* Highlights */}
        <div className="flex flex-col gap-6">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="border border-[#1f1f1f] bg-[#111111] rounded-sm px-6 py-5 flex items-center gap-6"
            >
              <span className="text-4xl font-bold text-[#f0f0f0] leading-none">
                {item.value}
              </span>
              <span className="font-mono text-xs text-[#a0a0a0] tracking-wide uppercase leading-snug">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

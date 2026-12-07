import SectionLabel from '../ui/SectionLabel'
import { experience } from '../../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionLabel index="03" label="Experience" />

      <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f0] leading-tight mb-12">
        Where I&apos;ve worked.
      </h2>

      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-[#1f1f1f]" />

        <div className="flex flex-col gap-10">
          {experience.map((entry) => (
            <div key={entry.id} className="pl-8 relative">
              {/* Timeline dot — centred on the line */}
              <div className="absolute left-0 top-[1.375rem] w-2.5 h-2.5 rounded-full bg-[#0a0a0a] border-2 border-[#a0a0a0] -translate-x-1/2" />

              <div className="border border-[#1f1f1f] bg-[#111111] rounded-sm p-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <h3 className="text-[#f0f0f0] font-semibold text-lg">
                    {entry.role}
                  </h3>
                  <span className="font-mono text-xs text-[#a0a0a0]">
                    {entry.startDate} — {entry.endDate ?? 'Present'}
                  </span>
                </div>

                {/* Company + type */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[#a0a0a0] text-sm">{entry.company}</span>
                  <span className="font-mono text-xs text-[#3f3f3f] border border-[#1f1f1f] px-2 py-0.5 rounded-sm">
                    {entry.type}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-4">
                  {entry.description}
                </p>

                {/* Highlights */}
                <ul className="flex flex-col gap-2">
                  {entry.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#a0a0a0]">
                      <span className="font-mono text-[#3f3f3f] mt-0.5 shrink-0">—</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

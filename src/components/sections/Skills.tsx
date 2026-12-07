import SectionLabel from '../ui/SectionLabel'
import SkillBadge from '../ui/SkillBadge'
import { skills } from '../../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionLabel index="02" label="Skills" />

      <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f0] leading-tight mb-12">
        Tools I work with.
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((group, index) => {
          const isLastOdd = skills.length % 3 === 1 && index === skills.length - 1
          return (
            <div
              key={group.category}
              className={`border border-[#1f1f1f] bg-[#111111] rounded-sm p-6 ${
                isLastOdd ? 'sm:col-span-2 lg:col-span-3 lg:max-w-md lg:mx-auto lg:w-full' : ''
              }`}
            >
              <h3 className="font-mono text-xs text-[#a0a0a0] tracking-widest uppercase mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <SkillBadge key={skill} label={skill} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

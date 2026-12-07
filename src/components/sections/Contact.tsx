import { useState } from 'react'
import { Mail } from 'lucide-react'
import SectionLabel from '../ui/SectionLabel'
import ContactForm from '../ui/ContactForm'
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '../ui/SocialIcons'
import { personal } from '../../data/personal'

const socials = [
  {
    label: 'GitHub',
    href: personal.social.github,
    icon: <GitHubIcon size={18} />,
  },
  {
    label: 'LinkedIn',
    href: personal.social.linkedin,
    icon: <LinkedInIcon size={18} />,
  },
  ...(personal.social.twitter ? [{
    label: 'Twitter / X',
    href: personal.social.twitter,
    icon: <TwitterIcon size={18} />,
  }] : []),
]

export default function Contact() {
  const [formOpen, setFormOpen] = useState(false)

  return (
    <>
      <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
        <SectionLabel index="05" label="Contact" />

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left — heading + CTA */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#f0f0f0] leading-tight mb-4">
              Let&apos;s work together.
            </h2>
            <p className="text-[#a0a0a0] text-base leading-relaxed mb-8">
              I&apos;m open to new opportunities, collaborations, or just a conversation
              about tech. Feel free to reach out.
            </p>

            <button
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f0f0f0] text-[#0a0a0a] text-sm font-medium rounded-sm hover:bg-white transition-colors"
            >
              <Mail size={15} />
              Send a message
            </button>
          </div>

          {/* Right — email + socials */}
          <div className="flex flex-col gap-6">
            {/* Email */}
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-4 border border-[#1f1f1f] bg-[#111111] rounded-sm px-6 py-4 group hover:border-[#3f3f3f] transition-colors"
            >
              <Mail size={16} className="text-[#a0a0a0] group-hover:text-[#f0f0f0] transition-colors shrink-0" />
              <div>
                <p className="font-mono text-xs text-[#a0a0a0] tracking-wide uppercase mb-0.5">
                  Email
                </p>
                <p className="text-[#f0f0f0] text-sm">{personal.email}</p>
              </div>
            </a>

            {/* Socials */}
            <div className="border border-[#1f1f1f] bg-[#111111] rounded-sm px-6 py-4">
              <p className="font-mono text-xs text-[#a0a0a0] tracking-wide uppercase mb-4">
                Find me on
              </p>
              <div className="flex flex-col gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors group"
                  >
                    <span className="shrink-0">{s.icon}</span>
                    <span className="text-sm">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {formOpen && <ContactForm onClose={() => setFormOpen(false)} />}
    </>
  )
}

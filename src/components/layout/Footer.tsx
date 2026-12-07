import { GitHubIcon, LinkedInIcon, TwitterIcon } from '../ui/SocialIcons'
import { personal } from '../../data/personal'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#1f1f1f] bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-[#a0a0a0]">
          © {year} {personal.name}
        </p>

        <div className="flex items-center gap-5">
          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
          >
            <GitHubIcon size={16} />
          </a>
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
          >
            <LinkedInIcon size={16} />
          </a>
          {personal.social.twitter && (
          <a
            href={personal.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter / X"
            className="text-[#a0a0a0] hover:text-[#f0f0f0] transition-colors"
          >
            <TwitterIcon size={16} />
          </a>
          )}
        </div>
      </div>
    </footer>
  )
}

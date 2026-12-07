interface SkillBadgeProps {
  label: string
}

export default function SkillBadge({ label }: SkillBadgeProps) {
  return (
    <span className="font-mono text-xs text-[#a0a0a0] border border-[#1f1f1f] bg-[#111111] px-3 py-1.5 rounded-sm hover:border-[#3f3f3f] hover:text-[#f0f0f0] transition-colors cursor-default">
      {label}
    </span>
  )
}

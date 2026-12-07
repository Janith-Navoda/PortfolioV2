interface SectionLabelProps {
  index: string
  label: string
}

export default function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-3 mb-12 min-w-0">
      <span className="font-mono text-xs text-[#a0a0a0] shrink-0">{index}</span>
      <span className="font-mono text-xs text-[#f0f0f0] tracking-widest uppercase shrink-0">
        {label}
      </span>
      <div className="flex-1 min-w-0 h-px bg-[#1f1f1f]" />
    </div>
  )
}

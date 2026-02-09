'use client'

import { X } from 'lucide-react'

export default function FilterChip({
  label,
  onRemove,
}: {
  label: string
  onRemove: () => void
}) {
  return (
    <span className="flex items-center gap-1.5 rounded-full border-[var(--text-color)] border text-[var(--text-color)] hover:text-[var(--text-color-hover)] bg-white px-3 py-1 text-sm">
      {label}
      <button onClick={onRemove}>
        <X size={14} className="text-[var(--text-color)] hover:text-[var(--text-color-hover)]" />
      </button>
    </span>
  )
}
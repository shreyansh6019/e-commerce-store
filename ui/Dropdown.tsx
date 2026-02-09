'use client'

import { ChevronDown, ChevronUp } from 'lucide-react'
import { ReactNode, useEffect, useRef, useState } from 'react'

type Props = {
  label: string
  count?: number
  children: ReactNode
}

export default function Dropdown({ label, count = 0, children }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative cursor-pointer">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1 text-sm"
      >
        <span className="text-[1rem] text-[var(--text-color)] hover:text-[var(--text-color-hover)]">{label}</span>
        {count > 0 && (
          <span className="rounded bg-[#ebe6e7] px-1.5 py-0.5 text-xs text-[var(--text-color)]">
            {count}
          </span>
        )}
        {open ? <ChevronUp className="text-[var(--text-color)] hover:text-[var(--text-color-hover)] h-4 w-4" /> : <ChevronDown className="text-[var(--text-color)] hover:text-[var(--text-color-hover)] h-4 w-4" />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-2 w-56 z-99 rounded-lg bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
          <div className="py-2 max-h-[44vh] overflow-y-auto">{children}</div>
        </div>
      )}
    </div>
  )
}
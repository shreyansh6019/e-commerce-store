'use client'

import { useSearchParams } from 'next/navigation'
import { useUpdateUrl } from '@/hooks/useUpdateURL'
import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const OPTIONS = [
  { label: 'Price: Low to High', value: 'price-low-to-high' },
  { label: 'Price: High to Low', value: 'price-high-to-low' },
  { label: 'Rating', value: 'rating' },
]

export default function SortDropdown() {
  const params = useSearchParams()
  const { updateParams } = useUpdateUrl()
  const [open, setOpen] = useState(false)

  const current = params.get('sort')

  return (
    <div className="relative cursor-pointer">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1 text-[1rem]"
      >
        <span className={current ? 'text-[var(--text-color)] hover:text-[var(--text-color-hover)]' : 'text-[var(--text-color)] hover:text-[var(--text-color-hover)]'}>
          {current
            ? `Sort: ${OPTIONS.find(o => o.value === current)?.label}`
            : 'Sort'}
        </span>
        {open ? <ChevronUp className="text-[var(--text-color)] hover:text-[var(--text-color-hover)] h-4 w-4" /> : <ChevronDown className="text-[var(--text-color)] hover:text-[var(--text-color-hover)] h-4 w-4" />}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 z-99 rounded-lg bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
          {OPTIONS.map(o => (
            <button
              key={o.value}
              onClick={() => {
                updateParams({ sort: o.value })
                setOpen(false)
              }}
              className={`block w-full px-4 py-2 text-left text-sm hover:bg-gray-50 ${
                current === o.value ? 'text-black' : 'text-[var(--text-color-hover)]'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

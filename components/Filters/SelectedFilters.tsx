'use client'

import { X } from 'lucide-react'
import FilterChip from './Filterchip'
import { useFiltersFromUrl } from '@/hooks/useFiltersFromUrl'
import { useUpdateUrl } from '@/hooks/useUpdateURL'
import { starDisplayHandler } from '@/utils/helper'

export default function SelectedFiltersBar() {
  const { categories, rating } = useFiltersFromUrl()
  const { updateParams } = useUpdateUrl()

  if (!categories?.length && !rating) return null

  const removeCategory = (value: string) => {
    updateParams({
      category: null,
    })
  }

  const clearAll = () => {
    updateParams({
      category: null,
      rating: null,
    })
  }

  return (
    <div className="flex items-center gap-3 bg-gray-50 px-6 py-3.5">
      {/* Left */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500">Filters</span>
        <span className="h-4 w-px bg-gray-300" />

        {categories && (
          <FilterChip
            key={categories}
            label={categories}
            onRemove={() => removeCategory(categories)}
          />
        )}

        {rating && (
          <FilterChip
            label={starDisplayHandler(rating)}
            onRemove={() => updateParams({ rating: null })}
          />
        )}
      </div>

      {/* Right */}
      <button
        onClick={clearAll}
        className="ml-auto text-sm text-[var(--text-color)] hover:text-[var(--text-color-hover)]"
      >
        Clear All
      </button>
    </div>
  )
}

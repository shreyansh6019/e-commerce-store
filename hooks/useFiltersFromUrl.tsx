'use client'

import { useSearchParams } from 'next/navigation'

export function useFiltersFromUrl() {
  const params = useSearchParams()

  const categories =
    params.get('category') ?? undefined

  const rating = params.get('rating')
    ? Number(params.get('rating'))
    : undefined

  const sortBy = params.get('sort') ?? undefined

  return {
    categories,
    rating,
    sortBy
  }
}
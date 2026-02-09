'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export function useUpdateUrl() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateParams = (params: Record<string, string | null>) => {
    const newParams = new URLSearchParams(searchParams.toString())

    Object.entries(params).forEach(([key, value]) => {
      if (!value) newParams.delete(key)
      else newParams.set(key, value)
    })

    router.push(`?${newParams.toString()}`, { scroll: false })
  }

  return { updateParams }
}

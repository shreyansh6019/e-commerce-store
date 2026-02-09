'use client'

import Dropdown from '@/ui/Dropdown'
import Checkbox from '@/ui/Checkbox'
import { useFiltersFromUrl } from '@/hooks/useFiltersFromUrl';
import { useUpdateUrl } from '@/hooks/useUpdateURL';
import { starDisplayHandler } from '@/utils/helper';

const RATINGS = [4, 3, 2, 1]

export default function RatingFilter() {
  const { rating } = useFiltersFromUrl()
  const { updateParams } = useUpdateUrl()

  const toggleRating = (value: number) => {
    updateParams({
      rating: rating === value ? null : String(value),
    })
  }

  return (
    <Dropdown label="Ratings" count={rating ? 1 : 0}>
      {RATINGS.map(r => (
        <Checkbox
          key={r}
          label={starDisplayHandler(r)}
          checked={rating === r}
          onChange={() => toggleRating(r)}
        />
      ))}
    </Dropdown>
  )
}

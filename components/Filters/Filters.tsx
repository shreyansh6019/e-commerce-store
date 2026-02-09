'use client'

import { CategoryList } from '@/store/productsSlice/productsInterface'
import SortDropdown from '../SortBy/SortBy'
import CategoryFilter from './CategoryFilter'
import RatingFilter from './RatingFilter'
import SelectedFilters from './SelectedFilters'
import { GridLayoutIcons } from './Grid'

export default function FilterBar({ categoryList }: { categoryList: CategoryList[] }) {
  return (
    <div className="w-full block">
      <div className='w-full flex justify-between px-6 py-2'>
        <div className="flex gap-4 items-center">
          <CategoryFilter categoryList={categoryList} />
          <span className="h-5 w-px bg-gray-300" />
          <RatingFilter />
        </div>
        <div className="flex gap-4 items-center">
          <SortDropdown />
          <span className="h-5 w-px bg-gray-300" />
          <GridLayoutIcons />
        </div>
      </div>
      <SelectedFilters />
    </div>
  )
}

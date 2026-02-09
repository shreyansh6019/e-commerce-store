import Dropdown from '@/ui/Dropdown'
import Checkbox from '@/ui/Checkbox'
import { useFiltersFromUrl } from '@/hooks/useFiltersFromUrl'
import { useUpdateUrl } from '@/hooks/useUpdateURL'
import { CategoryList } from '@/store/productsSlice/productsInterface'

export default function CategoryFilter({ categoryList }: { categoryList: CategoryList[] }) {
  const { categories } = useFiltersFromUrl()
  const { updateParams } = useUpdateUrl()

  const toggleCategory = (value: string) => {
    updateParams({
      category: value ? value : null,
    })
  }

  return (
    <Dropdown label="Category" count={categories ? 1 : 0}>
      {categoryList.map(category => (
        <Checkbox
          key={category.slug}
          label={category.name}
          checked={(categories || "").includes(category.slug)}
          onChange={() => toggleCategory(category.slug)}
        />
      ))}
    </Dropdown>
  )
}

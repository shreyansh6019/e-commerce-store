import { useFiltersFromUrl } from "@/hooks/useFiltersFromUrl"
import { useUpdateUrl } from "@/hooks/useUpdateURL"
import { CategoryList } from "@/store/productsSlice/productsInterface";
import Checkbox from "@/ui/Checkbox";
import { useState } from "react";

const RATINGS = [4, 3, 2, 1]

export const FilterPopup = ({
    setOpenFilter,
    categoryList
}: {
    setOpenFilter: (open: boolean) => void;
    categoryList: CategoryList[];
}) => {
    const { categories, rating } = useFiltersFromUrl()
    const { updateParams } = useUpdateUrl()
    const [toggleFilter, setToggleFilter] = useState({
        category: true,
        rating: false,
    });

    const [filterObject, setFilterObject] = useState({
        category: categories ? categories : null,
        rating: rating ? String(rating) : null,
    });

    const toggleCategory = (value: string) => {
        setFilterObject((prev) => ({
            ...prev,
            category: value ? value : null,
        }))
    }
    const toggleRating = (value: number) => {
        setFilterObject((prev) => ({
            ...prev,
            rating: prev.rating === String(value) ? null : String(value),
        }))
    }
    const applyFilters = () => {
        updateParams({
            category: filterObject.category,
            rating: filterObject.rating,
        })
    }
    const clearAll = () => {
        updateParams({
            category: null,
            rating: null,
        })
    }
    return (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
            <div className="absolute bottom-0 left-0 right-0 h-[90dvh] bg-white rounded-t-2xl flex flex-col shadow-inner">
                <header className="flex-shrink-0 w-full flex justify-between px-4 py-3 border-b border-gray-200">
                    <h2 className="text-sm font-medium text-black">Filter</h2>
                    <button
                        className="text-sm text-black"
                        onClick={() => setOpenFilter(false)}
                    >
                        Close
                    </button>
                </header>
                <main className="flex flex-1 overflow-hidden">
                    <section className="w-[40%] border-r border-gray-200">
                        <button
                            className={`w-full text-left px-4 py-3 text-sm border-b border-gray-200 ${toggleFilter.category ? "font-semibold" : ""
                                }`}
                            onClick={() =>
                                setToggleFilter({ category: true, rating: false })
                            }
                        >
                            Category
                        </button>

                        <button
                            className={`w-full text-left px-4 py-3 text-sm border-b border-gray-200 ${toggleFilter.rating ? "font-semibold" : ""
                                }`}
                            onClick={() =>
                                setToggleFilter({ category: false, rating: true })
                            }
                        >
                            Rating
                        </button>
                    </section>
                    <section className="w-[60%] overflow-y-auto">
                        {toggleFilter.category && (
                            <ul className="py-2 space-y-1">
                                {categoryList.map((category) => (
                                    <li key={category.slug} className="text-sm text-black">
                                        <Checkbox
                                            label={category.name}
                                            checked={(filterObject.category?.split(",") || []).includes(
                                                category.slug
                                            )}
                                            onChange={() => toggleCategory(category.slug)}
                                        />
                                    </li>
                                ))}
                            </ul>
                        )}

                        {toggleFilter.rating && (
                            <ul className="px-4 py-2 space-y-2">
                                {RATINGS.map((r) => (
                                    <li key={r} className="text-sm text-black">
                                        <Checkbox
                                            label={`${r}★ & up`}
                                            checked={rating === r}
                                            onChange={() => toggleRating(r)}
                                        />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                </main>
                <footer className="flex-shrink-0 w-full border-t border-gray-200 flex">
                    <button
                        className="w-1/2 py-3 text-sm text-[var(--header-background)]"
                        onClick={() => {
                            clearAll();
                            setOpenFilter(false);
                        }}
                    >
                        Clear All
                    </button>

                    <div className="w-px bg-gray-300" />

                    <button
                        className="w-1/2 py-3 text-sm text-[var(--header-background)] font-medium"
                        onClick={() => {
                            applyFilters();
                            setOpenFilter(false);
                        }}
                    >
                        Apply
                    </button>
                </footer>

            </div>
        </div>

    )
}
"use client"

import { useFiltersFromUrl } from "@/hooks/useFiltersFromUrl"

export const ProductListingPageHeader = () => {
    const { categories } = useFiltersFromUrl();
    const firstLetterCapitalized = categories
        ? categories.charAt(0).toUpperCase() + categories.slice(1)
        : null;
    return (
        <header className="w-full px-6 h-10 md:h-20 bg-[var(--background)] flex items-center justify-center">
            <h1 className="text-[var(--text-color-hover)] text-lg md:text-2xl font-medium">
                {categories ? firstLetterCapitalized : 'All Products'}
            </h1>
        </header>
    )
}
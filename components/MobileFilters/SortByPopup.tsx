import { useUpdateUrl } from "@/hooks/useUpdateURL"
import { useSearchParams } from "next/navigation"
import { useEffect, useRef } from "react";

const OPTIONS = [
  { label: 'Price: Low to High', value: 'price-low-to-high' },
  { label: 'Price: High to Low', value: 'price-high-to-low' },
  { label: 'Rating', value: 'rating' },
]

export const SortByPopup = ({setOpenSortBy}:{setOpenSortBy: (open: boolean) => void}) => {
    const params = useSearchParams();
    const { updateParams } = useUpdateUrl();

    const current = params.get('sort');
    const ref = useRef<HTMLDivElement>(null)
    
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
            setOpenSortBy(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])
    return (
        <div className="w-full h-25% fixed bottom-0 left-0 right-0 z-55 bg-[var(--background)] flex flex-col items-center shadow-inner md:hidden" ref={ref}>
            <header className="w-full border-b border-gray-200">
                <h2 className="text-sm font-medium px-4 py-3 text-black">Sort By</h2>
            </header>
            <ul className="w-full" >
                {OPTIONS.map(o => (
                    <li key={o.value}>
                        <button className={`w-full py-2 text-left px-4 ${current === o.value ? 'text-black' : 'text-[var(--text-color)]'}`} onClick={() => {
                            updateParams({ sort: o.value })
                            setOpenSortBy(false)
                        }}>{o.label}</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
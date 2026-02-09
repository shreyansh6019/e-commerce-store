"use client";

import { CategoryList } from "@/store/productsSlice/productsInterface";
import { useState } from "react";
import { SortByPopup } from "./SortByPopup";
import { FilterPopup } from "./FilterPopup";
import { ArrowDownUp, SlidersHorizontal } from "lucide-react";

export default function MobileFiltersDrawer({ categoryList }: { categoryList: CategoryList[] }) {
    const [openSortBy, setOpenSortBy] = useState(false);
    const [openFilter, setOpenFilter] = useState(false);

    return (
        <>
            {(!openSortBy && !openFilter) && <div className="w-full h-10 py-2 fixed bottom-0 left-0 right-0 z-50 bg-[var(--header-background)] flex items-center justify-around shadow-inner md:hidden">
                <button
                    onClick={() => {
                        setOpenSortBy(true)
                        setOpenFilter(false)
                    }}
                    className="w-[49%] flex flex-row items-center justify-center gap-1 rounded px-2 py-0 text-sm text-[var(--background)]"
                >
                    <ArrowDownUp className="h-4 w-4" />
                    <span>Sort By</span>
                </button>
                <span className="w-[2%] h-5 w-px bg-gray-300" />
                <button
                    onClick={() => {
                        setOpenFilter(true)
                        setOpenSortBy(false)
                    }}
                    className="w-[49%] flex flex-row items-center justify-center gap-1 rounded px-2 py-0 text-sm text-[var(--background)]"
                >
                    <SlidersHorizontal className="h-4 w-4" />
                    <span>Filter</span>
                </button>
            </div>}
            {openSortBy && <SortByPopup 
                setOpenSortBy={setOpenSortBy}
            />}
            {openFilter && <FilterPopup 
                setOpenFilter={setOpenFilter}
                categoryList={categoryList}
            />}
        </>
    );
}
"use client";

import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchFilterProducts, fetchProducts, fetchProductsSuccess, updateGrid } from "../../store/productsSlice/productsSlice";
import { CategoryList, FetchProductsResponse, FilterPayload, Product } from "@/store/productsSlice/productsInterface";
import FilterBar from "../Filters/Filters";
import { useFiltersFromUrl } from "@/hooks/useFiltersFromUrl";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { Loader } from "@/ui/Loader";
import ProductCard from "../ProductCard/ProductCard";
import { useBreakpoint } from "@/hooks/useBreakpoint";


const ProductListingPage = ({ categoryList, initialProducts }: { categoryList: CategoryList[]; initialProducts: FetchProductsResponse }) => {
    const { categories, rating, sortBy } = useFiltersFromUrl()
    const dispatch = useAppDispatch();
    const scrollContainerRef = useRef<HTMLDivElement | null>(null);
    const {
        products,
        loading,
        hasMore,
        error
    } = useAppSelector(state => state.products);

    const loadMoreProducts = useCallback(() => {
        if (loading || !hasMore) return;

        if (categories || rating || sortBy) {
            const payload: FilterPayload = {
                category: categories || undefined,
                rating: rating || undefined,
                sortBy: sortBy || undefined,
            };

            dispatch(fetchFilterProducts(payload));
        } else if(initialProducts && products.products.length === 0) {
            dispatch(fetchProductsSuccess(initialProducts));
        } else {
            dispatch(fetchProducts(products.limit + 12));
        }
    }, [loading, hasMore, categories, rating, sortBy, dispatch, products, initialProducts]);

    
    const preferredGrid = useAppSelector((state) => state.products.grid);
    const width = useBreakpoint();
    const isMobile = width as number < 768;
    const loaderRef = useInfiniteScroll(loadMoreProducts, hasMore, isMobile ? (scrollContainerRef as React.RefObject<HTMLElement>) : undefined);
    const finalGrid = useMemo(() => {
        if (!width) return preferredGrid;

        if (width <= 576) return Math.min(preferredGrid, 2);
        if (width <= 768) return Math.min(preferredGrid, 3);

        return preferredGrid;
    }, [preferredGrid, width]);
    useEffect(() => {
        if (window.innerWidth < 768) {
            dispatch(updateGrid(2));
        }

        loadMoreProducts();
    }, []);

    return (
        <>
            <div className={`w-full hidden md:flex`}>
                <FilterBar categoryList={categoryList} />
            </div>
            <div  
                ref={isMobile ? scrollContainerRef : undefined}
                className="w-full px-0 mt-0 md:mt-4 mb-0 md:mb-4 md:px-6 mx-auto flex gap-0 md:gap-8 overflow-y-auto"
            >
                {products && products.products ? (
                    <div className="w-full grid gap-0 md:gap-6 transition-all duration-300" style={{ gridTemplateColumns: `repeat(${finalGrid}, minmax(0, 1fr))` }}>
                        {products.products.map((product: Product, index: number) => (
                            <ProductCard key={product.id} product={product} index={index} />
                        ))}
                        <div ref={loaderRef} className="h-10" />

                        {loading && (
                            <div className="w-full flex justify-center items-center py-6">
                                <Loader />
                            </div>
                        )}

                        {!hasMore && (
                            <p className="text-center text-sm text-gray-500 py-4">
                                You’ve reached the end
                            </p>
                        )}
                    </div>

                ) : (
                    <p>No products found. {error}</p>
                )}
            </div>
        </>
    )
}

export default React.memo(ProductListingPage);
"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart, updateFavourites, updateWishlist } from "@/store/productsSlice/productsSlice";
import { getLocalStorageItem } from "@/utils/helper";
import { Heart, ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Header = () => {
  const dispatch = useAppDispatch();
  const productsState = useAppSelector((state) => state.products);

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const mountHeader = () => {
      setIsMounted(true);

      const wishlistData = localStorage.getItem("wishlistData");
      const cartData = localStorage.getItem("cartData");
      const favouritesData = localStorage.getItem("favouritesData");

      if (wishlistData) {
        dispatch(updateWishlist(JSON.parse(wishlistData)));
      }

      if (cartData) {
        dispatch(addToCart(JSON.parse(cartData)));
      }

      if (favouritesData) {
        dispatch(updateFavourites(JSON.parse(favouritesData)));
      }
    }

    mountHeader();
  }, [dispatch]);

  if (!isMounted) return null;
  
  return (
    <header className="w-full fixed top-0 left-0 right-0 h-10 md:h-20 bg-[var(--header-background)] z-50">
      <div className="w-full h-full flex items-center justify-between px-2 md:px-6 py-2">
        <h1 className="text-[var(--background)] text-[1rem] md:text-2xl font-medium">
          E-Commerce Store
        </h1>
        <div className="flex flex-row gap-2 md:gap-4 items-center justify-center">
          <Link href="#" className="flex flex-row-reverse">
            {productsState.wishlist.count > 0 && <div className="w-4 h-4 flex items-center rounded-2xl border-2 border-[var(--background)] text-[11px] pl-[3px] text-[var(--background)]">{productsState.wishlist?.count || 0}</div>}
            <Heart
              className={`h-5 w-5 md:h-8 md:w-8 fill-[var(--background)] text-[#E07A3F]`}
            />
            
          </Link>
          <Link href="#" className="flex flex-row-reverse">
            {productsState.addToCart.count > 0 && <div className="w-4 h-4 flex items-center rounded-2xl border-2 border-[var(--background)] text-[11px] pl-[3px] text-[var(--background)]">{productsState.addToCart?.count || 0}</div>}
            <ShoppingCart className={`h-5 w-5 md:h-7 md:w-7 fill-[var(--background)] text-[var(--background)]`}/>
          </Link>
          <Link href="#">
            <UserRound className={`h-4 w-4 md:h-7 md:w-7 fill-[var(--background)] text-[var(--background)]`} />
          </Link>
        </div>
      </div>
    </header>
    );
};
export default Header;
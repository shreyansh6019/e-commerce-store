"use client";

import { useEffect, useState } from "react";
import { Heart, Bookmark } from "lucide-react";
import { Product } from "@/store/productsSlice/productsInterface";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateFavourites, updateWishlist } from "@/store/productsSlice/productsSlice";
import { setLocalStorageItem } from "@/utils/helper";

interface Props {
  product: Product;
}

export default function ProductActions({ product }: Props) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const { slug } = product;
  const wishlistData = useAppSelector((state) => state.products.wishlist);
  const favouritesData = useAppSelector((state) => state.products.favourites);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleIconStatus = () => {
      const isInWishlist = wishlistData.products.find((item) => item.slug === slug);
      setLiked(!!isInWishlist);

      const isInFavourites = favouritesData.products.find((item) => item.slug === slug);
      setSaved(!!isInFavourites);
    }

    handleIconStatus();
    
  }, []);

  const addTowishListHandler = () => {
    setLiked(!liked);
    const wishListObject = JSON.parse(JSON.stringify(wishlistData));
    const isInWishlist = wishlistData.products.find((item) => item.slug === slug);
    if (isInWishlist) {
      wishListObject.products = wishListObject.products.filter((item: { slug: string }) => item.slug !== slug);
      wishListObject.count -= 1;
    } else {
      wishListObject.products.push({ slug });
      wishListObject.count += 1;
    }
    dispatch(updateWishlist(wishListObject));
    setLocalStorageItem("wishlistData", JSON.stringify(wishListObject));
  };

  const addToFavouritesHandler = () => {
    setSaved(!saved);
    const favouritesObject = JSON.parse(JSON.stringify(favouritesData));
    const isInFavourites = favouritesData.products.find((item) => item.slug === slug);
    if (isInFavourites) {
      favouritesObject.products = favouritesObject.products.filter((item: { slug: string }) => item.slug !== slug);
      favouritesObject.count -= 1;
    } else {
      favouritesObject.products.push({ slug });
      favouritesObject.count += 1;
    }
    dispatch(updateFavourites(favouritesObject));
    setLocalStorageItem("favouritesData", JSON.stringify(favouritesObject));
  }

  return (
    <div className="absolute right-2 top-2 z-10 flex flex-col gap-2">
      <button
        aria-label="Add to wishlist"
        onClick={addTowishListHandler}
        className="rounded-full bg-white p-2 shadow"
      >
        <Heart
          className={`h-4 w-4 ${
            liked ? "fill-[#E07A3F] text-[#E07A3F]" : "text-gray-500"
          }`}
        />
      </button>

      <button
        aria-label="Add to favourites"
        onClick={addToFavouritesHandler}
        className="rounded-full bg-white p-2 shadow"
      >
        <Bookmark
          className={`h-4 w-4 ${
            saved ? "fill-[#E07A3F] text-[#E07A3F]" : "text-gray-500"
          }`}
        />
      </button>
    </div>
  );
}
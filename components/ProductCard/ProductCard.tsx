import Image from "next/image";
import RatingStars from "./RatingStars";
import ProductActions from "./ProductActions";
import { Product } from "@/store/productsSlice/productsInterface";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/productsSlice/productsSlice";
import { setLocalStorageItem } from "@/utils/helper";

interface Props {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: Props) {
  const dispatch = useAppDispatch();
  const cartData = useAppSelector((state) => state.products.addToCart);
  const isInCart = cartData.products.find((item) => item.slug === product.slug);
  const isOutOfStock = product.availabilityStatus.toLowerCase() === "out of stock";
  const discountedPrice =
    product.discountPercentage
      ? product.price * (1 - product.discountPercentage / 100)
      : null;

  const handleAddToCartBtn = () => {
    if(isInCart) {
      window.location.href = "/cart";
    }else {
      const cartObj = {
        slug: product.slug,
        count: cartData.count + 1,
      };
      setLocalStorageItem("cartData", JSON.stringify(cartObj));
      dispatch(addToCart(cartObj));
    }
  };

  return (
    <div
      className={`relative flex flex-col md:rounded-lg border border-orange-200 bg-[#FBF6ED] p-0 md:p-4 shadow-sm transition
      ${isOutOfStock ? "opacity-60 blur-[0.5px]" : "hover:shadow-md"}`}
      aria-disabled={isOutOfStock}
    >
      <ProductActions product={product} />
      {isOutOfStock && (
        <span className="absolute left-2 top-2 z-10 rounded bg-gray-800 px-2 py-1 text-xs text-white">
          Out of stock
        </span>
      )}
      <div className="relative mb-4 aspect-square overflow-hidden rounded bg-white">
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={300}
          height={300}
          priority={index === 0}     // 👈 critical
          fetchPriority={index === 0 ? "high" : "auto"}
          // fill
          className="object-contain transition-transform duration-300 hover:scale-105 min-h-[200px] min-w-[200px]"
        />
      </div>
      <RatingStars rating={product.rating} />
      <h3 className="mt-2 ml-1 md:ml-0 line-clamp-2 text-sm font-medium text-gray-900">
        {product.title}
      </h3>

      <h6 className="mt-1 ml-1 md:ml-0 line-clamp-2 text-xs font-medium text-gray-900">
        {product.category}
      </h6>
      <div className="mt-1 ml-1 md:ml-0 flex items-center gap-2">
        {discountedPrice ? (
          <>
            <span className="text-base font-semibold text-gray-900">
              ${discountedPrice.toFixed(2)}
            </span>
            <span className="text-sm text-gray-400 line-through">
              ${product.price.toFixed(2)}
            </span>
            {product.discountPercentage && (
                <span className="z-10 rounded bg-[#E07A3F] px-2 py-1 text-xs text-white">
                {Math.round(product.discountPercentage)}%
                </span>
            )}
          </>
        ) : (
          <span className="text-base font-semibold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
        )}
      </div>
      <div className="mt-4 hidden md:flex gap-2">
        <button className="flex-1 rounded-md bg-[var(--header-background)] px-3 py-2 text-sm font-medium text-white hover:bg-[#E07A3F]">
          Buy Now
        </button>
        <button className="flex-1 rounded-md bg-[var(--header-background)] px-3 py-2 text-sm font-medium text-white hover:bg-[#E07A3F]"
          onClick={handleAddToCartBtn}
        >
          {isInCart ? "Go to Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

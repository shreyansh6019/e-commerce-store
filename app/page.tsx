import ProductsListingPage from "@/components/ProductsListingPage/ProductsListingPage";
import { getCategoryList, getInitialProducts } from "./lib/intialDataFetch";
import { ProductListingPageHeader } from "@/components/ProductsListingPage/ProductListingPageHeader";
import { addingSlugToProductObj } from "@/utils/helper";

export default async function Home() {
  const categories = await getCategoryList();
  const products = await getInitialProducts();
  const productsWithSlugs = addingSlugToProductObj(products.products);
  
  return (
    <div className="flex w-full min-h-[100vh] absolute top-[5.5vh] md:top-[10vh] overflow-hidden bg-zinc-50 font-sans dark:bg-black">
      <main className="flex h-full w-full flex-col bg-[var(--background)] dark:bg-black sm:items-start">
        <ProductListingPageHeader />
        <ProductsListingPage categoryList={categories} initialProducts={{...products, products: productsWithSlugs}} />
      </main>
    </div>
  );
}

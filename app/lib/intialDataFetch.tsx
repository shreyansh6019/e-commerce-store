export async function getCategoryList() {
  const categories = await fetch("https://dummyjson.com/products/categories", { cache: "no-store" });
  return categories.json();
}

export async function getInitialProducts() {
  const products = await fetch("https://dummyjson.com/products?limit=12", { cache: "no-store" });
  return products.json();
}
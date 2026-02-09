import { Product } from "@/store/productsSlice/productsInterface";

export const getLocalStorageItem = (key: string): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(key);
}

export const setLocalStorageItem = (key: string, value: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, value);
}

export const addingSlugToProductObj = (products: Product[]) => {
  return products.map((product) => ({
    ...product,
    slug: product.title.toLowerCase().replace(/\s+/g, '_') + `_${product.id}`,
  }));
}

export const starDisplayHandler = (r: number) => {
    let str = "";
    for (let i = 0; i < r; i++) {
      str += "★";
    }
    return `${str} & up`;
  }
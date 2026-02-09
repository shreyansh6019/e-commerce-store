export type ErrorObject = {
  message: string;
  code?: number;
  name?: string;
};

export interface LoadingState {
  productsLoading: boolean;
  favouritesLoading: boolean;
}

export interface FetchProductsResponse {
    products: [];
    total: number;
    skip: number;
    limit: number;
}

export interface WishListState {
    slug: string;
}

export interface CartState {
    slug: string;
}

export interface FavouriteState {
    slug: string;
}

export interface ProductState {
    products: FetchProductsResponse;
    loading: boolean;
    hasMore: boolean;
    error: string | null;
    grid: number;
    wishlist: {
      products: WishListState[];
      count: number;
    };
    addToCart: {
      products: CartState[];
      count: number;
    };
    favourites: {
      products: FavouriteState[];
      count: number;
    };
}

export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock: number;
  thumbnail: string;
  availabilityStatus: string;
  slug: string;
}

export interface CategoryList {
  slug: string;
  name: string;
  url: string;
}

export interface FilterPayload {
  category?: string;
  rating?: number;
  sortBy?: string;
}
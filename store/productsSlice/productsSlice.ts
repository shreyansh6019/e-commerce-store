import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FavouriteState, FetchProductsResponse, FilterPayload, ProductState, WishListState } from "./productsInterface";


const initialState:ProductState = {
  products: { products: [], total: 0, skip: 0, limit: 0 },
  loading: false,
  hasMore: true,
  error: null,
  grid: 3,
  wishlist: {
    products: [],
    count: 0
  },
  addToCart: {
    products: [],
    count: 0
  },
  favourites: {
    products: [],
    count: 0
  }
};

export const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
    fetchProducts: (state, action: PayloadAction<number>) => {
      state.loading = true;
    },
    fetchProductsSuccess: (state, action: PayloadAction<FetchProductsResponse>) => {
      state.loading = false;
      state.products = action.payload;

      state.products.products=action.payload.products;
      state.products.total = action.payload.total;

      if (state.products.products.length >= action.payload.total) {
        state.hasMore = false;
      }
    },
    fetchProductsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    fetchFilterProducts: (state, action: PayloadAction<FilterPayload>) => {
      state.loading = true;
    },
    fetchFilterProductsSuccess: (state, action: PayloadAction<FetchProductsResponse>) => {
      state.loading = false;
      state.products = action.payload;
    },
    fetchFilterProductsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    updateGrid: (state, action: PayloadAction<number>) => {
      state.grid = action.payload;
    },

    updateWishlist: (state, action: PayloadAction<{ products: WishListState[]; count: number }>) => {
      state.wishlist = action.payload;
    },

    updateFavourites: (state, action: PayloadAction<{ products: FavouriteState[]; count: number }>) => {
      state.favourites = action.payload;
    },

    addToCart: (state, action: PayloadAction<{ slug: string }>) => {
      const { slug } = action.payload;
      state.addToCart.products.push({ slug });
      state.addToCart.count += 1;
    },
    removeFromCart: (state, action: PayloadAction<{ slug: string }>) => {
      const { slug } = action.payload;
      state.addToCart.products = state.addToCart.products.filter(item => item.slug !== slug);
      state.addToCart.count -= 1;
    }
  },
});

export const { 
  fetchProducts, 
  fetchProductsSuccess, 
  fetchProductsFailure, 
  fetchFilterProducts, 
  fetchFilterProductsSuccess, 
  fetchFilterProductsFailure,
  updateGrid,
  updateWishlist,
  updateFavourites,
  addToCart,
  removeFromCart
} = productsSlice.actions;

export const productsReducer = productsSlice.reducer;
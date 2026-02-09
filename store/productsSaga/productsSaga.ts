import { call, cancelled, delay, put, race, takeLatest } from "redux-saga/effects";
import {
  fetchProducts,
  fetchProductsSuccess,
  fetchProductsFailure,
  fetchFilterProducts,
  fetchFilterProductsSuccess,
  fetchFilterProductsFailure
} from "../productsSlice/productsSlice";
import { useApiCalls } from "../../hooks/useApiCalls";
import { FetchProductsResponse, FilterPayload, Product } from "../productsSlice/productsInterface";
import { addingSlugToProductObj } from "@/utils/helper";
const controller = new AbortController();


function* fetchProductsWorker(action: { payload: number }): Generator<unknown, void, unknown> {
  try {
    const { response, timeout } = (yield race({
      response: call(useApiCalls, {
        url: `https://dummyjson.com/products?limit=${action.payload}`,
        method: "GET",
        signal: controller.signal,
      }),
      timeout: delay(2500),
    })) as { response?: FetchProductsResponse; timeout?: true };
    if (timeout) {
      throw new Error("Request timed out");
    }

    if (!response || !response.products) {
      throw new Error("Invalid response structure");
    }
    const productsResponse = addingSlugToProductObj(response?.products || []);
    yield put(fetchProductsSuccess({ ...response, products: productsResponse } as FetchProductsResponse));
  } catch (error: unknown) {
    let errorMessage = "An unknown error occurred";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    yield put(fetchProductsFailure(errorMessage));
  } finally {
    if (yield cancelled()) {
      controller.abort();
      console.log("Saga cancelled → API aborted");
    }
  }
}

function* fetchFilterProductsWorker(action: { payload: FilterPayload }): Generator<unknown, void, unknown> {
  try {
    let res = "https://dummyjson.com/products";
    const { category, rating, sortBy } = action.payload;
    if (category && category.length) {
      res+= `/category/${category}`;
    }
    if (sortBy) {
      if(sortBy === "price-low-to-high") res += `?sortBy=price&order=asc`;
      else if(sortBy === "price-high-to-low") res += `?sortBy=price&order=desc`;
      else res += `?sortBy=${sortBy}&order=desc`;
    }
    const { response, timeout } = (yield race({
      response: call(useApiCalls, {
        url: res,
        method: "GET",
        signal: controller.signal,
      }),
      timeout: delay(2500),
    })) as { response?: FetchProductsResponse; timeout?: true };
    if (timeout) {
      throw new Error("Request timed out");
    }

    const productsResponse = addingSlugToProductObj(response?.products || []);
    yield put(fetchFilterProductsSuccess({ ...response, products: productsResponse } as FetchProductsResponse));
  } catch (error: unknown) {
    let errorMessage = "An unknown error occurred";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    yield put(fetchFilterProductsFailure(errorMessage));
  } finally {
    if (yield cancelled()) {
      controller.abort();
      console.log("Saga cancelled → API aborted");
    }
  }
}

export function* productsSaga(): Generator<unknown, void, unknown> {
  yield takeLatest(fetchProducts, fetchProductsWorker);
  yield takeLatest(fetchFilterProducts, fetchFilterProductsWorker);
}

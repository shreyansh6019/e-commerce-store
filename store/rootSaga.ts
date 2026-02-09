import { all } from "redux-saga/effects";
import { productsSaga } from "./productsSaga/productsSaga";

export function* rootSaga() {
  yield all([productsSaga()]);
}

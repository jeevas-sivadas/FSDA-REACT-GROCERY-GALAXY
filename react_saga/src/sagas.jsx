import { call, put, takeLatest } from "redux-saga/effects";
import axios from "axios";
import { FETCH_DATA_REQUEST, fetchDataSuccess, fetchDataFailure } from "./actions";

function* fetchDataSaga() {
  try {
    console.log("Fetching products from DummyJSON...");
    const response = yield call(axios.get, "https://dummyjson.com/products");
    console.log("API Response:", response.data.products); // Debug log
    yield put(fetchDataSuccess(response.data.products));
  } catch (error) {
    console.log("API Fetch Error:", error.message); // Debug log
    yield put(fetchDataFailure(error.message));
  }
}

export function* watchFetchData() {
  yield takeLatest(FETCH_DATA_REQUEST, fetchDataSaga);
}

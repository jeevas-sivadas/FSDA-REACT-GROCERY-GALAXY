import { createStore, applyMiddleware } from "redux";
import createSagaMiddleware from "redux-saga";
import dataReducer from "./reducers";
import { watchFetchData } from "./sagas";

const sagaMiddleware = createSagaMiddleware();

const store = createStore(dataReducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(watchFetchData);
console.log("Saga middleware started!"); // Debugging log

export default store;

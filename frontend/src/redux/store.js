import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";
import profileReducer from "./reducers/profileReducer";
import { incrementReducer } from "./reducers/profileReducer";

const reducer = combineReducers({
  profile: profileReducer,
  counter: incrementReducer,
});

const store = createStore(
  reducer,
  composeWithDevTools(applyMiddleware(thunk))
);

export default store;
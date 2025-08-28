import { combineReducers } from "@reduxjs/toolkit";
import photosReducer from "./photosSlice";

const rootReducer = combineReducers({
    photos: photosReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;

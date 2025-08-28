import { createAsyncThunk, createAction } from "@reduxjs/toolkit";
import { FETCH_PHOTOS } from "../constants";
import { Photo } from "../types";

// ✅ Async thunk for API call
export const fetchPhotos = createAsyncThunk<Photo[]>(
    FETCH_PHOTOS,
    async () => {
        const res = await fetch("https://jsonplaceholder.typicode.com/photos");
        debugger
        const data = await res.json();
        return data.slice(0, 100); // limit for performance
    }
);

export const setLoading = createAction<boolean>("photos/setLoading");
export const setError = createAction<string>("photos/setError");
export const setPhotos = createAction<Photo[]>("photos/setPhotos");
export const toggleCard = createAction<Photo>("photos/toggleCard");

import { createSlice } from "@reduxjs/toolkit";
import { fetchPhotos, setLoading, setError, setPhotos, toggleCard } from "../Action/photosAction";
import { Photo } from "../types";

interface PhotosState {
    list: Photo[];
    disabled: Photo[];
    loading: boolean;
    error: string | null;
}

const initialState: PhotosState = {
    list: [],
    disabled: [],
    loading: false,
    error: null,
};

const photosSlice = createSlice({
    name: "photos",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // 🔹 Thunk
            .addCase(fetchPhotos.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchPhotos.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchPhotos.rejected, (state) => {
                state.loading = false;
                state.error = "Failed to fetch photos";
            })

            // 🔹 Plain Actions
            .addCase(setLoading, (state, action) => {
                state.loading = action.payload;
            })
            .addCase(setError, (state, action) => {
                state.error = action.payload;
            })
            .addCase(setPhotos, (state, action) => {
                state.list = action.payload;
            })
            .addCase(toggleCard, (state, action) => {
                const photo = action.payload;
                const exists = state.disabled.find((d) => d.id === photo.id);
                if (exists) {
                    state.disabled = state.disabled.filter((d) => d.id !== photo.id);
                } else {
                    state.disabled.push(photo);
                }
            });
    },
});

export default photosSlice.reducer;

import React, { useEffect, useMemo, useState } from "react";
import { FlatList, SafeAreaView, ActivityIndicator } from "react-native";
import SearchInput from "../Component/SearchInput";
import PhotoCard from "../Component/PhotoCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, toggleCard } from "../Store/Action/photosAction"; // ✅ correct import
import { AppDispatch } from "../Store/store"; // ✅ from store typings

const PhotosListScreen = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { list, disabled, loading } = useSelector((state: any) => state.photos);
    const [search, setSearch] = useState("");

    // Fetch API data once
    useEffect(() => {
        dispatch(fetchPhotos());
    }, [dispatch]);

    // Filter photos with search and remove disabled ones
    const filteredList = useMemo(() => {
        const q = search.toLowerCase();
        return list.filter(
            (item: { id: any; albumId: any; title: string; }) =>
                !disabled.find((d: { id: any; albumId: any; }) => d.id === item.id && d.albumId === item.albumId) &&
                item.title.toLowerCase().includes(q)
        );
    }, [list, disabled, search]);

    // Show loader while fetching
    if (loading) {
        return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <SearchInput
                placeholder="Search by title"
                value={search}
                onChange={setSearch}
            />
            <FlatList
                data={filteredList}
                numColumns={2}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <PhotoCard
                        item={item}
                        isDisabled={!!disabled.find((d: { id: any; }) => d.id === item.id)}
                        onToggle={() => dispatch(toggleCard(item))}
                    />
                )}
            />
        </SafeAreaView>
    );
};

export default PhotosListScreen;

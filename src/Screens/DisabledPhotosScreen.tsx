import React from "react";
import { View, FlatList, SafeAreaView } from "react-native";
import { useSelector } from "react-redux";
import PhotoCard from "../Component/PhotoCard/index";

const DisabledPhotosScreen = () => {
    const { disabled } = useSelector((state: any) => state.photos);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <FlatList
                data={disabled}
                numColumns={2}
                keyExtractor={(item) => `${item.albumId}-${item.id}`}
                renderItem={({ item }) => (
                    <PhotoCard item={item} isDisabled={true} onToggle={() => { }} />
                )}
            />
        </SafeAreaView>
    );
};

export default DisabledPhotosScreen;

import React from "react";
import { View, Text, Image, Pressable, StyleSheet, Switch } from "react-native";
import { Photo } from "../../Store/types";

interface Props {
    item: Photo;
    isDisabled: boolean;
    onToggle: () => void;
}

const PhotoCard: React.FC<Props> = ({ item, isDisabled, onToggle }) => {
    return (
        <Pressable
            style={[styles.card, isDisabled && styles.disabled]}
            onPress={onToggle} // ✅ whole card press still toggles
        >
            {/* Image */}
            <Image source={{ uri: item.thumbnailUrl }} style={styles.image} />

            {/* Small Switch instead of icons */}
            <View style={styles.switchWrapper}>
                <Switch
                    value={!isDisabled} // ✅ ON = enabled
                    onValueChange={onToggle}
                    thumbColor={isDisabled ? "#999" : "#4caf50"}
                    trackColor={{ false: "#ddd", true: "#a5d6a7" }}
                />
            </View>

            {/* Info */}
            <View style={styles.infoContainer}>
                <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                </Text>
                <Text style={styles.text}>ID: {item.id}</Text>
                <Text style={styles.text}>Album: {item.albumId}</Text>
            </View>
        </Pressable>
    );
};

export default PhotoCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        overflow: "hidden",
        margin: 8,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        width: "46%", // ✅ two-column grid
        position: "relative",
    },
    disabled: {
        opacity: 0.5,
    },
    image: {
        width: "100%",
        height: 120,
    },
    switchWrapper: {
        position: "absolute",
        top: 8,
        right: 8,
    },
    infoContainer: {
        padding: 8,
    },
    title: {
        fontWeight: "600",
        fontSize: 14,
        marginBottom: 4,
    },
    text: {
        fontSize: 12,
        color: "#555",
    },
});

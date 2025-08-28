import React, { useState, useEffect } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Search } from "lucide-react-native";

interface Props {
    placeholder?: string;
    value?: string;
    onChange: (text: string) => void;
    delay?: number; // debounce delay in ms
}

const SearchInput: React.FC<Props> = ({
    placeholder = "Search...",
    value = "",
    onChange,
    delay = 400,
}) => {
    const [text, setText] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            onChange(text);
        }, delay);

        return () => clearTimeout(handler);
    }, [text, delay]);

    return (
        <View style={styles.container}>
            <Search size={20} color="#666" style={styles.icon} />
            <TextInput
                placeholder={placeholder}
                style={styles.input}
                value={text}
                onChangeText={setText}
                placeholderTextColor="#aaa"
            />
        </View>
    );
};

export default SearchInput;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 12,
        paddingHorizontal: 12,
        margin: 12,
        height: 46,
        // ✅ Border & shadow
        borderWidth: 1,
        borderColor: "#ddd",
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: "#000",
    },
});

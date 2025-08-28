import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import PhotosListScreen from "../Screens/PhotosListScreen";
import DisabledPhotosScreen from "../Screens/DisabledPhotosScreen";
import { Text } from "react-native";
import { Image, Ban } from "lucide-react-native"; // ✅ Lucide icons

const Tab = createBottomTabNavigator();

export const AppNavigator = () => {
    return (
        <NavigationContainer fallback={<Text>Loading...</Text>}>
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarShowLabel: true,
                    tabBarActiveTintColor: "#007AFF", // iOS blue
                    tabBarInactiveTintColor: "#8e8e93",
                    tabBarStyle: {
                        backgroundColor: "#fff",
                        borderTopLeftRadius: 16,
                        borderTopRightRadius: 16,
                        height: 65,
                        paddingBottom: 8,
                        elevation: 4, // Android shadow
                        shadowColor: "#000", // iOS shadow
                        shadowOpacity: 0.05,
                        shadowRadius: 6,
                        shadowOffset: { width: 0, height: -2 },
                    },
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: "600",
                        marginBottom: 5,
                    },
                }}
            >
                <Tab.Screen
                    name="Photos"
                    component={PhotosListScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => (
                            <Image color={color} size={size} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="Disabled"
                    component={DisabledPhotosScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => (
                            <Ban color={color} size={size} />
                        ),
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

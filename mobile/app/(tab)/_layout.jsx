
import {Tabs} from 'expo-router'
import {Ionicons} from '@expo/vector-icons'
import { useColorScheme } from "react-native";


export default function TabLayout (){
     const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return(

    <Tabs
        screenOptions={{
            tabBarActiveTintColor: "#6C63FF",
            tabBarInactiveTintColor: isDark ? "#888" : "#aaa",
            tabBarStyle: {
            backgroundColor: isDark ? "#1a1a1a" : "#fff",
            borderTopColor: isDark ? "#333" : "#eee",
            height: 60,
            paddingBottom: 8,
            },
            headerShown: false,
        }}  
    >
        <Tabs.Screen
            name="Home"
            options={{
                title:"Home",
                tabBarIcon : ({color, size}) => (
            <Ionicons name="home-outline" size={size} color={color} />
                )
            }}
        />

        <Tabs.Screen
        name="Search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Post"
        options={{
          title: "Post",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size} color={color} />
          ),
        }}
      />

      {/* <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubble-outline" size={size} color={color} />
          ),
        }}
      /> */}
      <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  )
}
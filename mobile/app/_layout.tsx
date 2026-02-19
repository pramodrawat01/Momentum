import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (

    // handling getsure navigation in phone 
    <GestureHandlerRootView style={{
      flex : 1
    }}>

      <SafeAreaProvider>
        <StatusBar />
        <Stack
          screenOptions={{
            headerShown : false
          }}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

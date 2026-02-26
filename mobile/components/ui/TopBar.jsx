import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

function TopBar() {
  return (
    <View className="flex-row items-center justify-between px-4 py-3 bg-white border-b border-gray-100 z-50">

      {/* ── Logo ── */}
      <View className="flex-row items-center gap-2">

        {/* Logo Circle */}
        <View className="w-10 h-10 rounded-full bg-orange-500 items-center justify-center">
          <Text className="text-white font-bold text-base">M</Text>
        </View>

        {/* Logo Text */}
        <Text className="text-2xl font-bold text-black tracking-tight">
          Momentum<Text className="text-orange-500">.</Text>
        </Text>

      </View>

      {/* ── Right Icons ── */}
      <View className="flex-row items-center gap-1">

        {/* Search */}
        <TouchableOpacity
          className="p-2 rounded-xl active:bg-gray-100"
          activeOpacity={0.7}
        >
          <Ionicons name="search-outline" size={22} color="#0D0D0D" />
        </TouchableOpacity>

        {/* Notification */}
        <TouchableOpacity
          className="p-2 rounded-xl active:bg-gray-100 relative"
          activeOpacity={0.7}
        >
          <Ionicons name="notifications-outline" size={22} color="#0D0D0D" />

          {/* notification dot */}
          <View className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500 border-2 border-white" />

        </TouchableOpacity>

      </View>

    </View>
  );
}

export default TopBar;
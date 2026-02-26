import React from "react";
import { View, Text, Image, ImageBackground, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../theme/theme";
import { Badge } from "@react-navigation/elements";
import Avatar from "../ui/Avatar";

function StoryCard({ story }) {
  const isAdd = story.type === "add";
  const isLive = story.type === "live";

  return (
    <Pressable
      style={{
        width: 90,
        height: 130,
        borderRadius: theme.radius.lg,
        overflow: "hidden",
        marginRight: 10,

        // shadow (iOS)
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,

        // shadow (Android)
        elevation: 4,
      }}
    >
      {/* Background */}
      {story.cover ? (
        <ImageBackground
          source={{ uri: story.cover }}
          style={{ flex: 1 }}
          resizeMode="cover"
        >
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.55)"]}
            style={{ flex: 1 }}
          />
        </ImageBackground>
      ) : (
        <View
          style={{
            flex: 1,
            backgroundColor: theme.colors.grey3,
          }}
        />
      )}

      {/* Live badge */}
      {isLive && (
        <View style={{ position: "absolute", top: 8, left: 8 }}>
          <Badge label="Live" />
        </View>
      )}

      {/* Avatar / Add */}
      <View
        style={{
          position: "absolute",
          bottom: 28,
          alignSelf: "center",
        }}
      >
        {isAdd ? (
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: theme.colors.white,
              alignItems: "center",
              justifyContent: "center",

              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontSize: 22,
                lineHeight: 22,
                color: theme.colors.primary,
                fontWeight: "600",
              }}
            >
              +
            </Text>
          </View>
        ) : (
          <Avatar src={story.avatar} size={36} ring={isLive} />
        )}
      </View>

      {/* Username */}
      <Text
        numberOfLines={1}
        style={{
          position: "absolute",
          bottom: 8,
          left: 4,
          right: 4,
          textAlign: "center",
          fontSize: 10,
          fontWeight: "600",
          color: isAdd ? theme.colors.dark : "#fff",
          fontFamily: theme.font.body,
        }}
      >
        {story.username}
      </Text>
    </Pressable>
  );
}

export default StoryCard;
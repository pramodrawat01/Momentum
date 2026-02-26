import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { theme } from "../../theme/theme";

/** Avatar with optional online ring */
function Avatar({
  src,
  size = 40,
  ring = false,
  ringColor = theme.colors.primary,
}) {
  const ringWidth = ring ? 2.5 : 0;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: ringWidth,
          borderColor: ring ? ringColor : "transparent",
        },
      ]}
    >
      <Image
        source={{ uri: src }}
        style={{
          width: size - ringWidth * 2,
          height: size - ringWidth * 2,
          borderRadius: (size - ringWidth * 2) / 2,
        }}
        resizeMode="cover"
      />
    </View>
  );
}

export default Avatar;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});
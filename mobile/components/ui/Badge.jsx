import React from "react";
import { Text, StyleSheet } from "react-native";
import { theme } from "../../theme/theme";

/** Pill badge */
function Badge({ label, color = theme.colors.live }) {
  return (
    <Text
      style={[
        styles.badge,
        { backgroundColor: color }
      ]}
      numberOfLines={1}
    >
      {label}
    </Text>
  );
}

export default Badge;

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    color: "#fff",
    fontSize: 9,
    fontWeight: "700",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999, // pill shape
    letterSpacing: 0.5,
    textTransform: "uppercase",
    fontFamily: theme.font.heading,
  },
});
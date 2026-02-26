import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import Svg, { Path, Polyline, Line } from "react-native-svg";
import { theme } from "../../theme/theme";
import { fmtCount } from "../../utils/formatters";

/* small helper */
// const fmtCount = (n) => (n > 999 ? `${(n / 1000).toFixed(1)}k` : n);

/* Icon button */
function IconBtn({ icon, label, active, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.iconBtn}
    >
      {icon}
      {label !== undefined && (
        <Text
          style={[
            styles.label,
            active && { color: theme.colors.primary },
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

// ============================================================
// POST ACTION BAR

function PostActions({ post, onLike, onComment, onShare, onSave }) {
  return (
    <View style={styles.container}>
      <IconBtn
        icon={<Heart filled={post.liked} />}
        label={fmtCount(post.likes)}
        active={post.liked}
        onPress={onLike}
      />

      <IconBtn
        icon={<Comment />}
        label={fmtCount(post.comments)}
        onPress={onComment}
      />

      <IconBtn
        icon={<Share />}
        label={fmtCount(post.shares)}
        onPress={onShare}
      />

      <View style={{ flex: 1 }} />

      <IconBtn
        icon={<Bookmark filled={post.saved} />}
        active={post.saved}
        onPress={onSave}
      />
    </View>
  );
}

export default PostActions;

//
// ICONS
//

const Heart = ({ filled }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      fill={filled ? theme.colors.primary : "none"}
      stroke={filled ? theme.colors.primary : theme.colors.dark}
      strokeWidth={2}
    />
  </Svg>
);

const Comment = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
      fill="none"
      stroke={theme.colors.dark}
      strokeWidth={2}
    />
  </Svg>
);

const Share = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"
      fill="none"
      stroke={theme.colors.dark}
      strokeWidth={2}
    />
    <Polyline
      points="16 6 12 2 8 6"
      fill="none"
      stroke={theme.colors.dark}
      strokeWidth={2}
    />
    <Line
      x1={12}
      y1={2}
      x2={12}
      y2={15}
      stroke={theme.colors.dark}
      strokeWidth={2}
    />
  </Svg>
);

const Bookmark = ({ filled }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24">
    <Path
      d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
      fill={filled ? theme.colors.primary : "none"}
      stroke={filled ? theme.colors.primary : theme.colors.dark}
      strokeWidth={2}
    />
  </Svg>
);

//
// STYLES
//

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
  },
  iconBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 14,
  },
  label: {
    marginLeft: 6,
    fontSize: 12,
    fontFamily: theme.font.body,
    color: theme.colors.dark,
  },
});
import React, { useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { theme } from "../../theme/theme";
import Avatar from "../ui/Avatar";
import VerifiedIcon from "../ui/VerifiedIcon";
import PostCarousel from "./PostCarousel";
import PostActions from "./PostActions";

function PostCard({ post }) {
  const [localPost, setLocalPost] = useState(post);

  const toggleLike = () =>
    setLocalPost((p) => ({
      ...p,
      liked: !p.liked,
      likes: p.liked ? p.likes - 1 : p.likes + 1,
    }));

  const toggleSave = () =>
    setLocalPost((p) => ({ ...p, saved: !p.saved }));

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Avatar src={localPost.user.avatar} size={44} ring />

        <View style={styles.userInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{localPost.user.name}</Text>
            {localPost.user.verified && <VerifiedIcon size={15} />}
          </View>

          <Text style={styles.handle}>{localPost.user.handle}</Text>
        </View>

        {/* 3-dot menu */}
        <Pressable style={styles.menuBtn}>
          <Svg width={20} height={20} viewBox="0 0 24 24">
            {[5, 12, 19].map((cy) => (
              <Circle
                key={cy}
                cx={12}
                cy={cy}
                r={1.5}
                fill={theme.colors.grey2}
              />
            ))}
          </Svg>
        </Pressable>
      </View>

      {/* Image carousel */}
      <PostCarousel images={localPost.images} />

      {/* Actions */}
      <PostActions
        post={localPost}
        onLike={toggleLike}
        onSave={toggleSave}
      />

      {/* Caption */}
      <View style={styles.caption}>
        <Text style={styles.captionName}>
          {localPost.user.name}{" "}
        </Text>
        <Text style={styles.captionText}>
          {localPost.caption}
        </Text>
      </View>
    </View>
  );
}

export default PostCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  userInfo: {
    flex: 1,
    marginLeft: 10,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  name: {
    fontFamily: theme.font.heading,
    fontWeight: "700",
    fontSize: 14,
    color: theme.colors.black,
  },
  handle: {
    fontFamily: theme.font.body,
    fontSize: 12,
    color: theme.colors.grey1,
  },
  menuBtn: {
    padding: 4,
  },
  caption: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    flexDirection: "row",
    flexWrap: "wrap",
  },
  captionName: {
    fontFamily: theme.font.body,
    fontSize: 13,
    fontWeight: "600",
    color: theme.colors.black,
  },
  captionText: {
    fontFamily: theme.font.body,
    fontSize: 13,
    color: theme.colors.dark,
  },
});
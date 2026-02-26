
// ============================================================
// FEED LIST

import { View } from "react-native";
import PostCard from "./PostCard";

// ============================================================
function FeedList({ posts }) {
  return (
    <View>
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </View>
  );
}

export default FeedList
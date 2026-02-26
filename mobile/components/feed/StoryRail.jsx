import React from "react";
import { ScrollView, View } from "react-native";
import StoryCard from "./StoryCard";
import { theme } from "../../theme/theme";

function StoryRail({ stories }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: theme.spacing.lg,
      }}
    >
      {stories.map((story, index) => (
        <View
          key={story.id}
          style={{
            marginRight: index !== stories.length - 1 ? 10 : 0,
          }}
        >
          <StoryCard story={story} />
        </View>
      ))}
    </ScrollView>
  );
}

export default StoryRail;
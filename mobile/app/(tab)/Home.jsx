import React, { useState } from "react";
import { View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopBar from "../../components/ui/TopBar";
import StoryRail from "../../components/feed/StoryRail";
import FeedList from "../../components/feed/FeedList";
import { POSTS, STORIES } from "../mock/mock";
import { theme } from "../../theme/theme";

function Home() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.grey3 }}>
      <TopBar />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Stories */}
        <View
          style={{
            backgroundColor: theme.colors.white,
            paddingVertical: 12,
            marginBottom: 10,
          }}
        >
          <StoryRail stories={STORIES} />
        </View>

        {/* Feed */}
        <FeedList posts={POSTS} />
      </ScrollView>
    </SafeAreaView>
  );
}

export default Home;
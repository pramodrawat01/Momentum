import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Svg, { Path, Rect, Circle, Line, Polyline } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../theme/theme";

function BottomTabBar({ active = "home", onTabChange }) {
  const tabs = [
    {
      id: "home",
      icon: (active) => (
        <Svg width={22} height={22} viewBox="0 0 24 24">
          <Path
            d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
            fill={active ? theme.colors.primary : "none"}
            stroke={active ? theme.colors.primary : theme.colors.grey2}
            strokeWidth={2}
          />
          <Polyline
            points="9 22 9 12 15 12 15 22"
            fill="none"
            stroke={active ? theme.colors.primary : theme.colors.grey2}
            strokeWidth={2}
          />
        </Svg>
      ),
    },
    {
      id: "explore",
      icon: (active) => (
        <Svg width={22} height={22} viewBox="0 0 24 24">
          {[3, 14].map((x) =>
            [3, 14].map((y) => (
              <Rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={7}
                height={7}
                rx={1}
                stroke={active ? theme.colors.primary : theme.colors.grey2}
                strokeWidth={2}
                fill="none"
              />
            ))
          )}
        </Svg>
      ),
    },
    { id: "create" },
    {
      id: "chat",
      icon: (active) => (
        <Svg width={22} height={22} viewBox="0 0 24 24">
          <Path
            d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
            fill="none"
            stroke={active ? theme.colors.primary : theme.colors.grey2}
            strokeWidth={2}
          />
        </Svg>
      ),
    },
    {
      id: "profile",
      icon: (active) => (
        <Svg width={22} height={22} viewBox="0 0 24 24">
          <Path
            d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
            fill="none"
            stroke={active ? theme.colors.primary : theme.colors.grey2}
            strokeWidth={2}
          />
          <Circle
            cx={12}
            cy={7}
            r={4}
            fill="none"
            stroke={active ? theme.colors.primary : theme.colors.grey2}
            strokeWidth={2}
          />
        </Svg>
      ),
    },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = active === tab.id;

        return (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange?.(tab.id)}
            style={styles.tab}
          >
            {tab.id === "create" ? (
              <LinearGradient
                colors={[
                  theme.colors.primary,
                  theme.colors.primaryLight,
                ]}
                style={styles.createBtn}
              >
                <Svg width={22} height={22} viewBox="0 0 24 24">
                  <Line
                    x1={12}
                    y1={5}
                    x2={12}
                    y2={19}
                    stroke="#fff"
                    strokeWidth={2.5}
                  />
                  <Line
                    x1={5}
                    y1={12}
                    x2={19}
                    y2={12}
                    stroke="#fff"
                    strokeWidth={2.5}
                  />
                </Svg>
              </LinearGradient>
            ) : (
              <>
                {tab.icon(isActive)}
                {isActive && <View style={styles.dot} />}
              </>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

export default BottomTabBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.grey3,
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.primary,
    marginTop: 4,
  },
  createBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -20,
    elevation: 6,
  },
});
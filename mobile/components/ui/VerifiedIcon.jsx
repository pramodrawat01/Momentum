import React from "react";
import Svg, { Circle, Path } from "react-native-svg";
import { theme } from "../../theme/theme";

/** Verified checkmark */
function VerifiedIcon({ size = 16 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Circle
        cx={8}
        cy={8}
        r={8}
        fill={theme.colors.primary}
      />
      <Path
        d="M5 8l2 2 4-4"
        stroke="#fff"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

export default VerifiedIcon;
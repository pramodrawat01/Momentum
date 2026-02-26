
// ============================================================
// POST IMAGE CAROUSEL

import { useState } from "react";
import { Image, View } from "react-native";
import { theme } from "../../theme/theme";

// ============================================================
function PostCarousel({ images }) {
  const [idx, setIdx] = useState(0);

  return (
    <View style={{ position: "relative" }}>
      <View style={{ overflowX: "auto", display: "flex", scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
        onScroll={(e) => {
          const el = e.currentTarget;
          const newIdx = Math.round(el.scrollLeft / el.offsetWidth);
          setIdx(newIdx);
        }}
      >
        {images.map((img, i) => (
          <Image key={i} src={img} alt="" style={{
            width: "100%", flexShrink: 0, aspectRatio: "1/1", objectFit: "cover", scrollSnapAlign: "start",
          }} />
        ))}
      </View>
      {/* dot indicators */}
      {images.length > 1 && (
        <View style={{ display: "flex", justifyContent: "center", gap: 5, position: "absolute", bottom: 12, left: 0, right: 0 }}>
          {images.map((_, i) => (
            <View key={i} style={{
              width: i === idx ? 20 : 6, height: 6, borderRadius: 3,
              background: i === idx ? theme.colors.primary : "rgba(255,255,255,0.7)",
              transition: "width 0.25s ease",
            }} />
          ))}
        </View>
      )}
    </View>
  );
}


export default PostCarousel
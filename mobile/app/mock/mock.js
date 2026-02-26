// MOCK DATA — mirrors what your API/store will return
// ============================================================
export const STORIES = [
  { id: "0", type: "add", username: "You", avatar: "https://i.pravatar.cc/150?img=47" },
  { id: "1", type: "live", username: "Theresa Webb", avatar: "https://i.pravatar.cc/150?img=44", cover: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300" },
  { id: "2", type: "normal", username: "Ro...", avatar: "https://i.pravatar.cc/150?img=32", cover: "https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=300" },
  { id: "3", type: "normal", username: "Alice", avatar: "https://i.pravatar.cc/150?img=10", cover: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300" },
];


export const POSTS = [
  {
    id: "p1",
    user: { id: "u1", name: "Brooklyn Simmons", handle: "@broklyn_s", avatar: "https://i.pravatar.cc/150?img=47", verified: true },
    images: [
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600",
      "https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=600",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
    ],
    likes: 32100, comments: 4100, shares: 25100,
    caption: "Golden hour in the old town 🌅",
    liked: false, saved: false,
  },
  {
    id: "p2",
    user: { id: "u2", name: "Mia Thornton", handle: "@mia.t", avatar: "https://i.pravatar.cc/150?img=23", verified: false },
    images: ["https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"],
    likes: 18400, comments: 2300, shares: 9800,
    caption: "Morning coffee vibes ☕",
    liked: true, saved: false,
  },
];
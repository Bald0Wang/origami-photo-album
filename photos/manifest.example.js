// Reference schema for the auto-generated photos/manifest.js (gitignored)
window.ALBUM_META = {
  title: "时光立体书",
  subtitle: "珍藏每一帧温暖时光",
  coverTop: "my memory",
  coverMain: "album",
  theme: "warm-winter", // warm-winter | spring-sakura | vintage-darkroom | minimal-gallery | summer-coastal | botanical-wedding
  count: 2
};

window.ALBUM_CHAPTERS = [
  { id: "ch1", index: 1, name: "初遇时刻", sub: "温柔启程 · 温暖序章" }
];

window.ALBUM_PHOTOS = [
  {
    id: "p01",
    index: 1,
    chapterId: "ch1",
    chapterName: "初遇时刻",
    caption: "窗边第一缕暖阳",
    full: "photos/full/photo-01.jpg",
    thumb: "photos/thumbs/photo-01.jpg",
    width: 3000,
    height: 4000,
    orient: "portrait", // portrait | landscape | square
    isGif: false,
    sourceName: "IMG_0001.jpg"
  },
  {
    id: "p02",
    index: 2,
    chapterId: "ch1",
    chapterName: "初遇时刻",
    caption: "街角咖啡与落日",
    full: "photos/full/photo-02.jpg",
    thumb: "photos/thumbs/photo-02.jpg",
    width: 4000,
    height: 3000,
    orient: "landscape",
    isGif: false,
    sourceName: "IMG_0002.jpg"
  }
];

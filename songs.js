window.SONGS = [
  ["IVE", "K-POP", [
    "BLACKHOLE",
    "BANG BANG",
    "Hush",
    "Fireworks",
    "HOT COFFEE",
    "Fashion",
    "LUCID DREAM",
    "JIGSAW"
  ]],
  ["Vaundy", "J-POP", [
    "シンギュラリティ",
    "The SILENCE",
    "飛ぶ時",
    "イデアが溢れて眠れない",
    "気まぐれ",
    "かげろう",
    "Destiny Journeys"
  ]],
  ["Chevon", "J-POP", [
    "春の亡霊",
    "デイジー",
    "さよなら、アイリーン",
    "B.O.A.T.",
    "Capretto",
    "六ノ輪",
    "Lamipus",
    "B612",
    "クライネ",
    "アルパカシンドローム",
    "ブレンデッド"
  ]]
].flatMap(([artist, genre, titles]) =>
  titles.map(title => ({artist, genre, title}))
);

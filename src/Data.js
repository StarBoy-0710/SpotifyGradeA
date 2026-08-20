import pic1 from "./assets/Picture/Ariana.png";
import pic2 from "./assets/Picture/BTS.png";
import pic3 from "./assets/Picture/Vannda.png";
import pic4 from "./assets/Picture/FrankO.png";
import pic5 from "./assets/Picture/Mj.png";
import pic6 from "./assets/Picture/Theweeknd.png";

// NewAlbum Import
import pic7 from "./assets/Picture/Ariana2.png";
import pic8 from "./assets/Picture/Travis.png";
import pic9 from "./assets/Picture/BP.png";
import pic10 from "./assets/Picture/Olivia.png";
import pic11 from "./assets/Picture/Harry.png";
import pic12 from "./assets/Picture/Lipa.png";


export const songsData = [
  { id: 1, title: "Ariana Grande", artist: "Artist 1", img: pic1 },
  { id: 2, title: "Arirang", artist: "Artist 2", img: pic2 },
  { id: 3, title: "TreyVisai", artist: "Artist 3", img: pic3 },
  { id: 4, title: "FrankOcean", artist: "Artist 4", img: pic4 },
  { id: 5, title: "Thriller", artist: "Artist 5", img: pic5 },
  { id: 6, title: "Theweeknd", artist: "Artist 6", img: pic6 },
];
const NewAlbum = [
  { id: 7,  title: "Eternal Sunshine", artist: "Ariana Grande", img: pic7 },
  { id: 8,  title: "Utopia", artist: "Travis Scott", img: pic8 },
  { id: 9,  title: "Born Pink", artist: "BLACKPINK", img: pic9 },
  { id: 10, title: "SOUR", artist: "Olivia Rodrigo", img: pic10 },
  { id: 11, title: "Fine Line", artist: "Harry Styles", img: pic11 },
  { id: 12, title: "Future Nostalgia", artist: "Dua Lipa", img: pic12 },
];
// brer spread operator derm3 them array jol code 
export const recentData = [...songsData, ...NewAlbum];

export const categoryData = [
  { id: 1, title: "Pop", color: "from-[#9b3a6e] to-[#732952]" },
  { id: 2, title: "Hip-Hop", color: "from-[#d95328] to-[#b33a15]" },
  { id: 3, title: "R&B / Soul", color: "from-[#6b52b3] to-[#4353a3]" },
  { id: 4, title: "K-Pop", color: "from-[#1b8a96] to-[#126b75]" },
  { id: 5, title: "Electronic", color: "from-[#16a065] to-[#0d7347]" },
  { id: 6, title: "Rock", color: "from-[#6b353b] to-[#b83b38]" },
  { id: 7, title: "Classical", color: "from-[#a87413] to-[#7d5206]" },
  { id: 8, title: "Jazz", color: "from-[#12696e] to-[#0c4a4e]" },
];

import m1 from "@/assets/memory-1.jpg";
import m2 from "@/assets/memory-2.jpg";
import m3 from "@/assets/memory-3.jpg";
import m4 from "@/assets/memory-4.jpg";
import m5 from "@/assets/memory-5.jpg";
import m6 from "@/assets/memory-6.jpg";

export const photos = [
  { id: "1", src: m1, caption: "The day we met the sea", date: "Jun 14, 2024", tags: ["beach", "sunset"], reactions: { heart: 12, laugh: 0, cry: 2 } },
  { id: "2", src: m2, caption: "Our anniversary dinner ✨", date: "Aug 02, 2024", tags: ["dinner", "anniversary"], reactions: { heart: 24, laugh: 1, cry: 0 } },
  { id: "3", src: m3, caption: "Sakura giggles", date: "Apr 09, 2025", tags: ["spring", "travel"], reactions: { heart: 18, laugh: 5, cry: 0 } },
  { id: "4", src: m4, caption: "A little surprise 🎀", date: "Feb 14, 2025", tags: ["gift"], reactions: { heart: 30, laugh: 0, cry: 1 } },
  { id: "5", src: m5, caption: "Sunsets are softer with you", date: "Sep 21, 2025", tags: ["mountain"], reactions: { heart: 22, laugh: 0, cry: 3 } },
  { id: "6", src: m6, caption: "Pieces of us", date: "Jan 03, 2026", tags: ["scrapbook"], reactions: { heart: 9, laugh: 0, cry: 0 } },
];

export const albums = [
  { id: "a1", title: "Our First Year", cover: m1, count: 48, accent: "from-primary to-accent" },
  { id: "a2", title: "Tokyo, Spring '25", cover: m3, count: 86, accent: "from-accent to-peach" },
  { id: "a3", title: "Quiet Mornings", cover: m6, count: 24, accent: "from-peach to-blush" },
  { id: "a4", title: "Anniversary Nights", cover: m2, count: 32, accent: "from-rose to-primary" },
];

export const events = [
  { id: "e1", title: "Our 2-Year Anniversary", date: "Aug 02", emoji: "💍", days: 12 },
  { id: "e2", title: "Her Birthday", date: "Sep 17", emoji: "🎂", days: 38 },
  { id: "e3", title: "Trip to Kyoto", date: "Oct 30", emoji: "✈️", days: 81 },
];

export const notes = [
  { id: "n1", title: "To my favorite person", date: "Mar 12, 2026", preview: "If I had to choose between breathing and loving you...", locked: false },
  { id: "n2", title: "When you're far away", date: "Feb 28, 2026", preview: "Distance just teaches the heart how to wait beautifully.", locked: false },
  { id: "n3", title: "Open on our wedding day", date: "—", preview: "Sealed for a future morning, with all of me.", locked: true },
  { id: "n4", title: "The night we danced", date: "Jan 11, 2026", preview: "There was no music. We made our own.", locked: false },
];

export const announcements = [
  { id: "an1", title: "💖 New surprise unlocked", body: "I left something for you in 'Surprises'. Open it tonight.", date: "Today", pinned: true },
  { id: "an2", title: "Album updated", body: "Added 12 new photos to 'Tokyo, Spring 25'.", date: "Yesterday", pinned: false },
  { id: "an3", title: "Reminder", body: "Our anniversary is in 12 days — wear the blue dress 😉", date: "2 days ago", pinned: false },
];

export const surprises = [
  { id: "s1", title: "A Proposal Letter", emoji: "💍", color: "from-rose to-primary", locked: false },
  { id: "s2", title: "Birthday Wishes", emoji: "🎂", color: "from-peach to-primary", locked: false },
  { id: "s3", title: "Love Note #7", emoji: "💌", color: "from-accent to-blush", locked: false },
  { id: "s4", title: "Voice Memo", emoji: "🎙️", color: "from-primary to-accent", locked: true },
  { id: "s5", title: "Our Song", emoji: "🎶", color: "from-blush to-peach", locked: false },
  { id: "s6", title: "Fireworks", emoji: "🎆", color: "from-accent to-rose", locked: true },
];

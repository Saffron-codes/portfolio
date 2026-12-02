// Projects in display order. `image` may be a local path or a remote URL;
// the UI shows a styled placeholder if it is missing or fails to load.
const projects = [
  {
    id: "nambu",
    title: "Nambu",
    description:
      "Mobile-first web app for reviewing cafes and street food in Chennai, with location-checked reviews and an interactive map.",
    stack: ["Next.js", "React", "MapLibre GL"],
    links: [{ label: "Live", url: "https://nambu.app/" }],
    image: "/assets/nambu-collage.webp",
    imageAlt: "Nambu on mobile: homepage, Chennai map, street food listings, and a spot detail page",
    imageFit: "contain",
  },
  {
    id: "nomad",
    title: "Nomad",
    description:
      "Cross-platform desktop focus timer for Windows, macOS and Linux. Set work and break lengths, press Start, and it quietly keeps time from the system tray. No accounts, no cloud, no analytics.",
    stack: ["Tauri", "Rust", "React", "TypeScript", "Zustand", "Tailwind CSS"],
    links: [
      { label: "GitHub", url: "https://github.com/Saffron-codes/nomad" },
      { label: "Download", url: "https://github.com/Saffron-codes/nomad/releases/tag/v1.0.0" },
    ],
    image: "/assets/nomad.webp",
    badge: "v1.0.0",
  },
  {
    id: "sambavam",
    title: "Sambavam",
    description:
      "Live map of nearby natural hazards that merges official GDACS, NASA EONET and USGS feeds, refreshes every five minutes, and folds duplicate events across sources.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    links: [{ label: "Live", url: "https://getsambavam.vercel.app/" }],
    image: null,
    badge: "Live",
  },
  {
    id: "ai-circuit-builder",
    title: "AI Circuit Builder",
    description:
      "Tool that uses OpenAI GPT to generate small to intermediate electronic circuits from text prompts.",
    stack: ["PostgreSQL", "Express.js", "React", "Node.js", "OpenAI GPT"],
    links: [{ label: "Live", url: "https://acb-u0bu.onrender.com/" }],
    image: null,
  },
  {
    id: "coolbar",
    title: "CoolBar",
    description:
      "Cloud-free tray controller for a Blue Star air conditioner over Bluetooth LE, implementing the BluFi handshake and AES-encrypted control protocol.",
    stack: ["Python", "GTK3", "Bluetooth LE", "AES"],
    links: [{ label: "GitHub", url: "https://github.com/Saffron-codes/coolbar" }],
    image: "/assets/coolbar.webp",
  },
  {
    id: "budsbar",
    title: "BudsBar",
    description:
      "Cross-platform menu bar app showing earbud connection state, left, right and case battery, plus a 24-hour battery history.",
    stack: ["Rust", "TypeScript", "Tauri 2"],
    links: [{ label: "GitHub", url: "https://github.com/Saffron-codes/budsbar" }],
    image: null,
  },
  {
    id: "svik",
    title: "Svik",
    description:
      "Social app with Google Sign-In, photo capture and cropping, Firebase Storage uploads and push notifications; Svik 2 adds BLoC, dependency injection and a custom backend.",
    stack: ["Flutter", "Firebase", "Provider", "BLoC"],
    links: [
      { label: "Website", url: "https://svik.netlify.app/" },
      { label: "Svik 2", url: "https://github.com/Saffron-codes/svik2" },
    ],
    image: "/assets/svik.webp",
    badge: "In development",
  },
  {
    id: "note-warden",
    title: "Note Warden",
    description:
      "Flutter app that organizes image and PDF notes into separate collections, with in-app PDF viewing, file picking and share-to-app imports.",
    stack: ["Flutter", "Dart", "BLoC", "SQLite"],
    links: [{ label: "App & privacy", url: "/notewarden/" }, { label: "GitHub", url: "https://github.com/Saffron-codes/notewarden" }],
    image: "/notewarden/icon.png",
    imageFit: "contain",
  },
  {
    id: "todoo",
    title: "Todoo",
    description:
      "Flutter to-do app built with Clean Architecture, separating the data, domain and presentation layers.",
    stack: ["Flutter", "BLoC", "get_it", "Supabase"],
    links: [{ label: "GitHub", url: "https://github.com/Saffron-codes/todoo" }],
    image: null,
  },
  {
    id: "love-calculator",
    title: "Love Calculator",
    description:
      "Flutter app that calls a REST API to calculate a compatibility score from two names and makes the result shareable as an image.",
    stack: ["Flutter", "BLoC", "get_it", "dartz"],
    links: [{ label: "GitHub", url: "https://github.com/Saffron-codes/love_calculator_app" }],
    image: "/assets/love_calculator.webp",
  },
  {
    id: "deskpulse",
    title: "Deskpulse",
    description:
      "Flutter companion app for configuring a customizable smart desk display with clock, local weather, stock prices and data from other APIs.",
    stack: ["Flutter"],
    links: [{ label: "GitHub", url: "https://github.com/Saffron-codes/deskpulse-app" }],
    image: null,
  },
];

export default projects;

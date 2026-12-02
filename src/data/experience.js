// Roles in display order (most recent first). `end` is null for single-month roles.
const experience = [
  {
    id: "aceman",
    role: "Software Engineer",
    company: "Aceman Software Solutions Ltd",
    location: "Remote · Leeds, UK",
    start: "Nov 2023",
    end: "Oct 2026",
    bullets: [
      "Built SocialPostxr, a social media scheduling product for UK small businesses that turns photos or a one-line brief into finished posts, then schedules and publishes them once approved.",
      "Shipped the cross-platform Flutter application at app.socialpostxr.com, owning the UI, business logic, backend and data layer.",
      "Developed REST APIs with FastAPI (Python) and managed the PostgreSQL and Supabase data layer.",
    ],
  },
  {
    id: "code-clause",
    role: "Flutter Developer Intern",
    company: "Code Clause",
    location: "Delhi, India",
    start: "Jul 2023",
    end: null,
    bullets: [
      "Developed Android applications in Flutter and Dart, with app screens and UI layouts built from Flutter widgets following Material Design guidelines.",
      "Built a sticky notes app with Provider state management and Cloud Firestore.",
    ],
  },
  {
    id: "nevee",
    role: "Bare Metal Programmer",
    company: "Nevee Technologies",
    location: "Keelkattalai, Chennai",
    start: "May 2023",
    end: null,
    bullets: [
      "Programmed the KL25 (ARM Cortex-M0) microcontroller in Embedded C.",
      "Studied the KL25 microcontroller architecture and worked directly with its registers and peripherals, without an operating system.",
    ],
  },
  {
    id: "oasis",
    role: "Android Developer Intern",
    company: "Oasis Infobyte",
    location: "Delhi, India",
    start: "Apr 2023",
    end: null,
    bullets: [
      "Developed Android applications in Java.",
      "Learned core Android app development concepts, including activities, layouts and the app lifecycle.",
    ],
  },
];

export default experience;

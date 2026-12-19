const CATEGORIES = [
  { id: "programming", name: "Programming & Tutoring", icon: "💻" },
  { id: "design", name: "Graphic Design", icon: "🎨" },
  { id: "printing", name: "Printing & Formatting", icon: "🖨️" },
  { id: "research", name: "Research & Presentations", icon: "📊" }
];

const SERVICES = [
  {
    id: 1,
    title: "C++ Fundamentals Tutoring and University Problem Sheets",
    categoryId: "programming",
    categoryName: "Programming & Tutoring",
    providerName: "Habiba Sherif",
    photo: "habiba.png",
    providerMajor: "Information Technology - Second Year",
    price: "120 EGP / session",
    rating: "4.9",
    duration: "1.5 hours (online or on campus)",
    contact: "Habiba.sherif@example.edu.eg | 01012345678",
    shortDesc: "Simplified explanation of arrays, functions, and pointers with hands-on practice on common problems.",
    fullDesc: "An interactive tutoring session covering core C++ concepts and programming logic step by step, with solved examples and a review of common mistakes in practical exams."
  },
  {
    id: 2,
    title: "Visual Identity and Poster Design for Projects",
    categoryId: "design",
    categoryName: "Graphic Design",
    providerName: "Mona Mohamed",
    photo: "mona.png",
    providerMajor: "AInformation Technology - Second Year",
    price: "250 EGP / project",
    rating: "4.8",
    duration: "3 working days",
    contact: "mona.mohamed@example.edu.eg | 01123456789",
    shortDesc: "Elegant logo and poster designs for student projects and activities.",
    fullDesc: "Modern, color-coordinated designs suited to presentations, landing pages, and project printouts, with files delivered in high quality."
  },
  {
    id: 3,
    title: "Graduation Report Formatting and Summary Printing",
    categoryId: "printing",
    categoryName: "Printing & Formatting",
    providerName: "Nour Mohamed",
    photo: "Nour.png",
    providerMajor: "Information Technology - Second Year",
    price: "80 EGP / file",
    rating: "4.7",
    duration: "Within 24 hours",
    contact: "nour.mohamed@example.edu.eg | 01234567890",
    shortDesc: "Professional formatting of Word and PDF files, ready for printing and binding.",
    fullDesc: "Consistent, tidy organization of headings, indexes, tables, and margins, with the option to print paper copies and deliver them to students."
  },
  {
    id: 4,
    title: "Preparing PowerPoint Presentations for Defenses",
    categoryId: "research",
    categoryName: "Research & Presentations",
    providerName: "Jessica Nabil",
    photo: "jessica.png",
    providerMajor: "Information Technology - Second Year",
    price: "150 EGP / presentation",
    rating: "4.9",
    duration: "2 days",
    contact: "jessica.nabil@example.edu.eg | 01545678901",
    shortDesc: "Concise, clear slides that support your delivery in front of the evaluation committee.",
    fullDesc: "Turning your research or project content into visually organized slides built on clear points and charts, without excess text."
  },
  {
    id: 5,
    title: "HTML and CSS Fundamentals Review and Building Simple Pages",
    categoryId: "programming",
    categoryName: "Programming & Tutoring",
    providerName: "Demiana Emad",
    photo: "Demiana.png",
    providerMajor: "Information Technology - Second Year",
    price: "140 EGP / session",
    rating: "4.8",
    duration: "2 hours",
    contact: "Demiana.Emad@example.edu.eg | 01098765432",
    shortDesc: "Hands-on practice with Flexbox, Grid, and styling responsive pages.",
    fullDesc: "Helping students understand how to build and style pages properly and solve responsiveness problems on different screens."
  },
  {
    id: 6,
    title: "Organizing Research References and Final Format Proofreading",
    categoryId: "research",
    categoryName: "Research & Presentations",
    providerName: "Jana Aly",
    photo: "Jana.png",
    providerMajor: "Information Technology - Second Year",
    price: "100 EGP / paper",
    rating: "4.6",
    duration: "2 days",
    contact: "jana.aly@example.edu.eg | 01187654321",
    shortDesc: "A comprehensive review of paragraph formatting, sources, and the file's readiness for submission.",
    fullDesc: "Checking typos, font and spacing consistency, and reference order before the final course submission."
  }
];


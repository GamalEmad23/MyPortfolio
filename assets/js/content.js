/* The content every version of the site shares, in one place and one order. */
window.CONTENT = {
  name: "Gamal Emad",
  photo: window.PHOTO,
  aboutPhoto: window.PHOTO,
  hero: { status: "hero.status", hi: "hero.hi", title: ["hero.t1", "hero.t2", "hero.t3"], sub: "hero.sub", cta1: "hero.cta1", cta2: "hero.cta2" },
  facts: [
    { v: "2", k: "facts.1" },
    { v: "2027", k: "facts.2" },
    { v: "6", k: "facts.3" }
  ],
  stack: ["Flutter", "Dart", "Cubit / BLoC", "Provider", "Firebase", "REST APIs", "FastAPI", "Clean Architecture", "Firestore", "FCM", "Git & GitHub", "OOP"],
  projects: { k: "proj.k", title: "proj.title", sub: "proj.sub", did: { en: "What I did", ar: "اللي عملته" }, follow: { en: "Follow", ar: "تابع" } },
  others: {
    title: "other.title",
    items: [
      { name: "Movie App", k: "other.1", href: "https://github.com/GamalEmad23/movie-app", link: "GitHub ↗" },
      { name: "Huma-Tasks", k: "other.2", href: "https://github.com/GamalEmad23/Huma-Tasks", link: "GitHub ↗" },
      { name: "Tharad", k: "other.3", href: "https://github.com/GamalEmad23/Tharad", link: "GitHub ↗" }
    ]
  },
  experience: {
    k: "exp.k", title: "exp.title",
    items: [
      { dateKey: "tl.now", place: "tl.1.place", t: "tl.1.t", points: ["tl.1.a"] },
      { date: "NTI", place: "tl.2.place", t: "tl.2.t", points: ["tl.2.a"] },
      { date: "2023 – 2027", place: "tl.3.place", t: "tl.3.t", points: ["tl.3.a"] }
    ]
  },
  certs: {
    k: "cert.k", title: "cert.title", sub: "cert.sub", show: { en: "View on LinkedIn", ar: "شوفها على LinkedIn" }, idLabel: { en: "Credential ID", ar: "رقم الشهادة" },
    items: [
      { name: "Flutter Development Track", issuer: "Digital Egypt Pioneers Initiative (DEPI)", date: { en: "Completed · 2025", ar: "مكتمل · 2025" }, mark: "DEPI", tone: "#0E7A44", href: "https://linkedin.com/in/gamal-emad-619768299" },
      { name: "Flutter Developer Trainee", issuer: "National Telecommunication Institute (NTI)", date: { en: "Oct – Nov 2025", ar: "أكتوبر – نوفمبر 2025" }, mark: "NTI", tone: "#1D4E89", href: "https://linkedin.com/in/gamal-emad-619768299" }
    ]
  },
  skills: {
    k: "sk.k", title: "sk.title",
    groups: [
      { t: "sk.1", tags: ["Dart", "Flutter", "Java", "C++"] },
      { t: "sk.2", tags: ["Cubit (BLoC)", "Provider"] },
      { t: "sk.3", tags: ["Firebase Auth", "Cloud Firestore", "Storage", "FCM", "RESTful APIs"] },
      { t: "sk.4", tags: ["Clean Architecture", "Repository pattern", "Modularization", "OOP", "Data structures"] },
      { t: "sk.5", tags: ["Git & GitHub", "Debugging", "Performance optimization"] },
      { t: "sk.6", tags: ["Arabic (native)", "English (conversational)"] }
    ]
  },
  about: { k: "about.k", title: "about.title", p: ["about.p1", "about.p2"], langs: ["about.lang1", "about.lang2"], cap: "about.cap" },
  contact: {
    k: "contact.k", t1: "contact.t1", t2: "contact.t2", sub: "contact.sub", copy: "contact.copy", cv: "contact.cv",
    email: "gamalemad.dev@gmail.com", whatsapp: { href: "https://wa.me/201019649483", label: "+20 101 964 9483" },
    links: [{ label: "LinkedIn ↗", href: "https://linkedin.com/in/gamal-emad-619768299" }, { label: "GitHub ↗", href: "https://github.com/GamalEmad23" }]
  },
  nav: [["projects", "nav.projects"], ["experience", "nav.experience"], ["certs", "nav.certs"], ["skills", "nav.skills"], ["about", "nav.about"], ["contact", "nav.contact"]]
};

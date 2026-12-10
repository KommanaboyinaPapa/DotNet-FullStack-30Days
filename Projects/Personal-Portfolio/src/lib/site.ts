export const siteConfig = {
  name: "Papa Kommanaboyina",
  fullName: "Kommanaboyina Papa",
  shortName: "Papa",
  initials: "PK",
  title: "Papa Kommanaboyina | AI Engineer & Full Stack Developer",
  headline: "AI Engineer | Full Stack Developer | AI & Data Science Student",
  heroIntro:
    "I am an Artificial Intelligence and Data Science undergraduate passionate about building practical AI-powered systems and scalable full-stack applications. I enjoy solving real-world problems through intelligent technologies, backend engineering, and continuous learning.",
  description:
    "Portfolio of Papa Kommanaboyina — B.Tech AI & Data Science undergraduate at Seshadri Rao Gudlavalleru Engineering College (CGPA 9.09). Building practical RAG/AI systems, Java Spring Boot backends, and React full-stack applications.",
  college: "Seshadri Rao Gudlavalleru Engineering College",
  collegeShort: "SRGEC",
  degree: "B.Tech – Artificial Intelligence and Data Science",
  graduation: "2027",
  cgpa: "9.09",
  email: "papakommanaboyina@gmail.com",
  phone: "+91 9985825548",
  phoneRaw: "9985825548",
  location: "Andhra Pradesh, India",
  availability: "Open to 2026/2027 Internship & Full-Time Opportunities",
  portfolioUrl: "https://portfolio-r6th.vercel.app/",
  github: "https://github.com/KommanaboyinaPapa",
  linkedin: "https://www.linkedin.com/in/kommanaboyina-papa-1a79a0327/",
  formspreeEndpoint: "https://formspree.io/f/xbdbbnlr",
  sapCertification: {
    title: "SAP Certified Backend Developer – ABAP",
    issuer: "SAP",
    credentialUrl:
      "https://drive.google.com/file/d/1nYCJBLFLqYaf-7jvulmBU-edHv-INKIA/view?usp=sharing",
  },
} as const;

export type SiteConfig = typeof siteConfig;

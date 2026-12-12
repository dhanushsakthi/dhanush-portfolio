// ============================================================
// ALL WEBSITE CONTENT LIVES HERE — and ONLY here.
// To change any text on the site, edit this file.
// You never need to touch the components to update content.
// ============================================================

export const profile = {
  name: "Dhanush S",
  title: "Full-Stack Web Developer",
  // Short line under the title on the home (hero) section.
  tagline:
    "Building CMS and e-commerce platforms for 12+ real-world clients — with a strong foundation in Python, Java, SQL, and machine learning.",
  availability: "Available for Full-Stack & AI roles",
  location: "Nagapattinam, Tamil Nadu",
  phone: "+91 6379855062",
  email: "ns.dhanushsakthivel@gmail.com",
  linkedin: "https://www.linkedin.com/in/dhanush-s-15p",
  github: "https://github.com/dhanushsakthi",
  resumeFile: "/Dhanush_S_Resume.pdf",
};

export const about = {
  heading: "About Me",
  // Bio paragraphs shown in the About section.
  bio: [
    "Full-Stack Web Developer with experience building CMS and e-commerce platforms for 12+ real-world clients. Strong in Python, Java, SQL, API integration, databases, and machine learning.",
    "I have worked both in a company (Aurotech Solutions) and as a freelancer — taking client projects from the first requirements call through deployment and post-delivery support.",
  ],
  // Three focus cards under the bio.
  focusAreas: [
    {
      title: "Full-Stack & CMS Platforms",
      text: "Responsive web portals, custom admin content management systems, and e-commerce platforms for 12+ real-world clients.",
    },
    {
      title: "AI & Machine Learning",
      text: "Machine learning models (Python, Pandas, Scikit-learn) for fraud prediction and intelligent data analytics.",
    },
    {
      title: "Databases & API Integration",
      text: "Relational schema design (SQL, MySQL), API integrations, and cloud services with Supabase and Firebase.",
    },
  ],
};

// Skills are grouped by area. No level bars, no percentages —
// honest lists only. React & Next.js get their own group because
// they are currently being learned, not mastered yet.
export const skillGroups = [
  {
    label: "Programming",
    skills: ["Python", "Java", "SQL"],
  },
  {
    label: "Web Development",
    skills: [
      "Responsive Web Design",
      "CMS & E-commerce Development",
      "API Integration",
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
    ],
  },
  {
    label: "AI & Machine Learning",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analytics",
      "Prompt Engineering",
    ],
  },
  {
    label: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Firebase",
      "Supabase",
      "Vercel",
      "Power BI",
      "n8n",
      "Hugging Face",
    ],
  },
  {
    label: "Currently Learning",
    note: "React & Next.js — in progress",
    skills: ["React", "Next.js"],
  },
];

// gradient: which colour header the project card gets.
// Values are keys only — the real CSS classes live in Projects.tsx.
export type ProjectGradient = "navy" | "blue" | "slate";

export const projects = [
  {
    title: "KMD Food Products",
    subtitle: "E-Commerce Platform",
    context: "Aurotech Solutions · Client project",
    description:
      "E-commerce platform for showcasing and selling food products, with structured product categories and customer browsing features.",
    features: [
      "Structured product categories, browsing and search",
      "Shopping cart and product details",
      "Responsive interface for mobile and desktop",
    ],
    tech: ["PHP", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://kmdfoodproducts.com/about.php",
    liveLabel: "kmdfoodproducts.com",
    gradient: "navy" as ProjectGradient,
  },
  {
    title: "Aaraa Gifts",
    subtitle: "CMS-Based Website",
    context: "Freelance Project",
    description:
      "CMS-based gifting website for showcasing personalised gifts and corporate collections, with dynamic content and enquiry functionality.",
    features: [
      "Personalised gifts and corporate collections",
      "Categories and dynamic content management",
      "Enquiry functionality and responsive interface",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.aaraagifts.com/",
    liveLabel: "aaraagifts.com",
    gradient: "blue" as ProjectGradient,
  },
  {
    title: "Health Insurance TN",
    subtitle: "Insurance Services Website",
    context: "Freelance Project",
    description:
      "Business website for a health insurance service in Tamil Nadu, presenting insurance plans and services with enquiry functionality.",
    features: [
      "Insurance plans and service details",
      "Enquiry functionality and contact details",
      "Responsive interface for mobile and desktop",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "http://www.healthinsurancetn.in",
    liveLabel: "healthinsurancetn.in",
    gradient: "navy" as ProjectGradient,
  },
  {
    title: "MVNK Silvers",
    subtitle: "Silver Jewellery Website",
    context: "Freelance Project",
    description:
      "Business website for MVNK Silvers, a silver jewellery store, showcasing collections with store details and enquiry functionality.",
    features: [
      "Jewellery collections showcase",
      "Store details and enquiry functionality",
      "Responsive interface for mobile and desktop",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.mvnksilvers.com",
    liveLabel: "mvnksilvers.com",
    gradient: "blue" as ProjectGradient,
  },
  {
    title: "Tots & Teens Child Care Clinic",
    subtitle: "Child Care Clinic Website",
    context: "Freelance Project",
    description:
      "Website for Tots & Teens, a child care clinic, presenting clinic services and doctor details with appointment and contact functionality.",
    features: [
      "Clinic services and doctor details",
      "Appointment and contact functionality",
      "Responsive interface for mobile and desktop",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://totsandteenschildcareclinic.com/",
    liveLabel: "totsandteenschildcareclinic.com",
    gradient: "slate" as ProjectGradient,
  },
  {
    title: "Brisk Art and Creation",
    subtitle: "Architecture & Interior Website",
    context: "Freelance Project",
    description:
      "Website for Brisk Art and Creation, an architecture, interior design and construction firm in Salem, showcasing services and portfolio work.",
    features: [
      "Architecture, interior and construction services",
      "Portfolio of residence, studio and villa work",
      "Contact details and responsive interface",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.Briskartandcreation.in",
    liveLabel: "briskartandcreation.in",
    gradient: "navy" as ProjectGradient,
  },
  {
    title: "Prasad Physio Clinic",
    subtitle: "Physiotherapy Clinic Website",
    context: "Freelance Project",
    description:
      "Website for Prasad Physio Therapy, a locomotion rehabilitation centre in Salem, presenting treatments, the therapy team and patient stories.",
    features: [
      "Rehabilitation services and treatment details",
      "Therapist profiles and patient testimonials",
      "Contact details and responsive interface",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://prasadphysioclinic.com/",
    liveLabel: "prasadphysioclinic.com",
    gradient: "blue" as ProjectGradient,
  },
  {
    title: "NeoOne Health",
    subtitle: "Healthcare & Wellness Website",
    context: "Freelance Project",
    description:
      "Website for NeoOne Health, a healthcare and wellness service in Salem, with health information, a BMI calculator and checkup booking.",
    features: [
      "Health services and wellness information",
      "BMI calculator and health checkup booking",
      "Contact details and responsive interface",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.neoonehealth.com/",
    liveLabel: "neoonehealth.com",
    gradient: "slate" as ProjectGradient,
  },
  {
    title: "Vijay Constructions Salem",
    subtitle: "Construction Company Website",
    context: "Freelance Project",
    description:
      "Business website for Vijay Constructions, a construction company in Salem, showcasing services and projects with enquiry functionality.",
    features: [
      "Construction services and project showcase",
      "Enquiry functionality and contact details",
      "Responsive interface for mobile and desktop",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.vijayconstructionssalem.com",
    liveLabel: "vijayconstructionssalem.com",
    gradient: "navy" as ProjectGradient,
  },
  {
    title: "Magizh Builders",
    subtitle: "Builders Website",
    context: "Freelance Project",
    description:
      "Business website for Magizh Builders, presenting building services and projects with enquiry functionality.",
    features: [
      "Building services and project showcase",
      "Enquiry functionality and contact details",
      "Responsive interface for mobile and desktop",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.magizhbuilders.com",
    liveLabel: "magizhbuilders.com",
    gradient: "blue" as ProjectGradient,
  },
  {
    title: "Salem District Weightlifting Association",
    subtitle: "Sports Association Website",
    context: "Freelance Project",
    description:
      "Website for the Salem District Weightlifting Association, presenting the association, its events and members with contact functionality.",
    features: [
      "Association details and event information",
      "Member and event updates",
      "Contact details and responsive interface",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.salemdistrictweightliftingassociation.in/",
    liveLabel: "salemdistrictweightliftingassociation.in",
    gradient: "slate" as ProjectGradient,
  },
  {
    title: "Veejay Exports and Imports",
    subtitle: "Import & Export Business Website",
    context: "Freelance Project",
    description:
      "Business website for Veejay Exports and Imports, presenting the company's trading services with enquiry functionality.",
    features: [
      "Import and export services overview",
      "Enquiry functionality and contact details",
      "Responsive interface for mobile and desktop",
    ],
    tech: ["CMS Development", "HTML", "CSS", "JavaScript"],
    liveUrl: "https://www.veejayexportsandimports.com/",
    liveLabel: "veejayexportsandimports.com",
    gradient: "navy" as ProjectGradient,
  },
  {
    title: "Banking Fraud Prediction",
    subtitle: "Machine Learning Model",
    context: "Livewire India · Internship project",
    description:
      "Machine learning model that predicts banking fraud from historical transaction data, built with a team during a machine learning internship.",
    features: [
      "Data preprocessing and feature engineering",
      "Model training and evaluation with Scikit-learn",
      "Built with Python and Pandas",
    ],
    tech: ["Python", "Pandas", "Scikit-learn"],
    // No live website for this one — it is an ML model, not a website.
    liveUrl: "",
    liveLabel: "",
    gradient: "slate" as ProjectGradient,
  },
];

export const experience = [
  {
    role: "Freelance Full-Stack Web Developer",
    company: "Self-Employed",
    period: "Oct 2025 – Nov 2026",
    bullets: [
      "Developed CMS platforms, e-commerce websites, and business solutions for 12+ real-world clients.",
      "Managed client projects end to end, from requirements to deployment and post-delivery support.",
      "Built responsive, user-focused web solutions using modern web technologies.",
    ],
  },
  {
    role: "Junior Web Developer",
    company: "Aurotech Solutions",
    period: "Jul 2025 – Jul 2026",
    bullets: [
      "Maintained and enhanced customer websites and business applications through feature updates, content changes, and bug fixes.",
      "Worked directly with clients to understand requirements and implement requested changes.",
      "Supported development, deployment, and maintenance of client projects, including KMD Food Products.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "Livewire India",
    period: "Feb 2024 – Mar 2024",
    bullets: [
      "Built a machine learning model for banking fraud prediction with a team, using historical data.",
      "Handled data preprocessing, feature engineering, and model evaluation with Python, Pandas, and Scikit-learn.",
    ],
  },
];

export const education = [
  {
    qualification: "B.Tech, Artificial Intelligence and Data Science",
    institution: "AVS Engineering College, Salem, Tamil Nadu",
    detail: "CGPA: 8.5",
    period: "2023 – Present",
  },
  {
    qualification: "Higher Secondary Certificate (HSC) — 12th",
    institution: "Adharsh Matric Hr. Sec. School, Nagapattinam, Tamil Nadu",
    detail: "",
    period: "2022 – 2023",
  },
];

// Certifications, most impressive first. No percentages anywhere.
export const certifications = [
  {
    name: "First Prize — ImageCon Academy · Cash Prize: Rs. 20,000",
    detail: "Engineer's Day Contest 2026",
    date: "2026",
  },
  {
    name: "Agentic AI Day Participation — Google Cloud",
    detail: "",
    date: "2025",
  },
  {
    name: "Artificial Intelligence Certification",
    detail: "",
    date: "Mar – May 2024",
  },
  {
    name: "Web Development Internship",
    detail: "",
    date: "May – Jun 2024",
  },
  {
    name: "Python Certification",
    detail: "",
    date: "",
  },
  {
    name: "Diploma in Computer Application (DCA)",
    detail: "",
    date: "",
  },
];

export const certificatesDriveUrl =
  "https://drive.google.com/drive/folders/1pDUMy9adZjXbreHanvYH6Ure2_N1rVE0";

// Top navigation links. Order matches the sections on the page.
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

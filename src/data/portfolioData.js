import profilePhoto from "../assets/images/profile.jpg";
import agrisetuPreview from "../assets/images/agrisetu-preview.jpg";
import campuscarePreview from "../assets/images/campuscare-preview.jpg";
import projectPlaceholder3 from "../assets/images/project-placeholder-3.svg";
import sihCertificate from "../assets/certificates/sih-2026.jpg";
import techtrixCertificate from "../assets/certificates/techtrix-26.jpg";
import udghoshCertificate from "../assets/certificates/udghosh-26.jpg";
import miniHackathonCertificate from "../assets/certificates/mini-hackathon-1.jpg";

/**
 * Centralized Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit all personal info, contact links, projects, certificates, and
 * availability status from this single file.
 */

export const personalInfo = {
  fullName: "Syed Muntazir Abbas",
  shortMark: "SMA",
  professionalTitle: "Full Stack Developer",
  specialization: "MERN Stack Developer",
  headline:
    "Full Stack Developer | MERN Stack | React.js | Node.js | Express.js | MongoDB | Java & DSA | B.Tech CSE '28",
  educationSummary: "B.Tech in Computer Science Engineering",
  college: "ITS Engineering College, Greater Noida",
  expectedGraduation: "2028",
  location: "Greater Noida",
  availability: {
    enabled: true,
    label: "Available for Internships & Freelance Projects",
  },
  heroIntro:
    "I'm a Third-year B.Tech Computer Science student passionate about building modern, scalable and user-focused web applications. I enjoy solving problems, exploring new technologies and transforming ideas into impactful digital solutions.",
  profileImage: profilePhoto,
  profileImageAlt: "Syed Muntazir Abbas — Full Stack Developer",
  resume: {
    url: `${import.meta.env.BASE_URL}resume.pdf`,
    downloadFileName: "Syed_Muntazir_Abbas_Resume.pdf",
  },
};

export const contactInfo = {
  // Editable email address (verify spelling if updating to abbasmuntazir62@gmail.com)
  email: "abbasmuntazir@62gmail.com",
  mobileFromResume: "8303458948",
  displayPhone: "+91 8303458948",
  location: "Greater Noida, India",
  whatsapp: {
    providedNumber: "8601927825",
    internationalNumber: "918601927825",
    isVerified: true,
    defaultMessage:
      "Hi Syed Muntazir Abbas, I came across your portfolio and would like to connect.",
  },
  socials: {
    github: {
      label: "GitHub",
      username: "abbasmuntazir62",
      url: "https://github.com/abbasmuntazir62",
    },
    linkedin: {
      label: "LinkedIn",
      username: "syed-muntazir-abbas-9566b4322",
      url: "https://www.linkedin.com/in/syed-muntazir-abbas-9566b4322",
    },
    instagram: {
      label: "Instagram",
      username: "@muntazir_abbas_abdi",
      url: "https://www.instagram.com/muntazir_abbas_abdi/",
    },
  },
};

export function getVerifiedWhatsAppLink() {
  const { isVerified, internationalNumber, defaultMessage } = contactInfo.whatsapp;
  const digitsOnly = String(internationalNumber || "").replace(/\D/g, "");
  if (!isVerified || !/^\d{10,15}$/.test(digitsOnly)) {
    return null;
  }
  const encodedText = encodeURIComponent(defaultMessage);
  return `https://wa.me/${digitsOnly}?text=${encodedText}`;
}

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const aboutData = {
  paragraphs: [
    "I am a Third-year B.Tech CSE student, building upon the strong foundation I developed in my first year of coding and problem-solving. As I progress in my journey, I am diving deeper into data structures, algorithms, and software development, while also exploring web development, AI, and emerging technologies.",
    "My passion lies in transforming ideas into impactful solutions through technology. I enjoy tackling challenges that sharpen my logical thinking and help me grow into a versatile developer.",
    "Alongside academics, I actively seek opportunities to work on projects, participate in hackathons, and contribute to open-source communities to gain hands-on experience.",
    "Outside of tech, I am deeply passionate about fitness and maintaining a healthy lifestyle.",
  ],
  highlights: [
    { label: "Specialization", value: "MERN Stack Developer" },
    { label: "Degree", value: "B.Tech CSE (2024 – 2028)" },
    { label: "Institution", value: "ITS Engineering College, Greater Noida" },
    { label: "Location", value: "Greater Noida" },
  ],
};

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    iconKey: "code",
    items: [
      { name: "Java", tag: "Core & OOP" },
      { name: "JavaScript", tag: "ES6+" },
      { name: "Python", tag: "Scripting & Logic" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    iconKey: "layout",
    items: [
      { name: "HTML", tag: "Semantic Markup" },
      { name: "CSS", tag: "Responsive Layout" },
      { name: "React.js", tag: "Component UI" },
      { name: "Tailwind CSS", tag: "Utility Styling" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    iconKey: "server",
    items: [
      { name: "Node.js", tag: "Runtime" },
      { name: "Express.js", tag: "API Framework" },
    ],
  },
  {
    id: "database",
    title: "Database",
    iconKey: "database",
    items: [
      { name: "MongoDB", tag: "NoSQL Document Store" },
      { name: "Supabase", tag: "PostgreSQL & BaaS" },
      { name: "Firebase", tag: "Cloud Backend" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    iconKey: "wrench",
    items: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration" },
      { name: "REST APIs", tag: "HTTP Services" },
      { name: "VS Code", tag: "IDE" },
    ],
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    iconKey: "cpu",
    items: [{ name: "DSA in Java", tag: "Problem Solving" }],
  },
];

// Exactly THREE project placeholders — update title, image, description,
// technologies, features, liveUrl, and githubUrl when ready.
export const projectsData = [
  {
    id: "project-1",
    name: "AgriSetu – Smart Agricultural Procurement Platform",
    image: agrisetuPreview,
    description:
      "AgriSetu is a smart agricultural procurement platform that connects farmers with procurement centres through a digital system. It simplifies crop submissions, quality approvals, procurement tracking and payment monitoring, ensuring a transparent and efficient procurement process.",
    technologies: [
      "React.js",
      "Vite.js",
      "JavaScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    features: [
      "Digital Crop Submission — Enables farmers to submit crop details digitally and simplifies the procurement process.",
      "Transparent Quality Approval — Provides quality approval tracking and clear procurement status updates.",
      "Real-Time Tracking & Payments — Helps monitor procurement activities, analytics and payment progress.",
    ],
    liveUrl: "https://agri-setu-frontend.vercel.app/",
    githubUrl: "https://github.com/abbasmuntazir62/AgriSetu-Frontend-",
  },
  {
    id: "project-2",
    name: "CampusCare – College Complaint Management Portal",
    image: campuscarePreview,
    description:
      "CampusCare is a college complaint management portal that simplifies the process of submitting, managing, and tracking student complaints. Students can report campus-related issues, while administrators can organize, prioritize, and monitor complaints until resolution.",
    technologies: [
      "React.js",
      "Vite.js",
      "Tailwind CSS",
      "Supabase",
      "JavaScript",
    ],
    features: [
      "Online Complaint Submission – Students can submit complaints related to college facilities and campus issues.",
      "Complaint Status Tracking – Track complaints through Pending, In Progress, and Resolved statuses.",
      "Admin Complaint Management – Administrators can manage, categorize, and prioritize student complaints.",
    ],
    liveUrl: "https://campus-care-complaint-management-po.vercel.app/",
    githubUrl:
      "https://github.com/abbasmuntazir62/Campus-Care-complaint-management-portal-",
  },
  {
    id: "project-3",
    name: "Upcoming Project (Under Process)",
    image: projectPlaceholder3,
    description:
      "Currently under development. A new full-stack application is in progress and will be showcased here with a live deployment and source repository soon.",
    technologies: ["Under Process", "Full Stack", "Coming Soon"],
    features: [
      "Core architecture and UI design currently in progress.",
      "Backend API and database integration under active development.",
      "Live demo and GitHub repository will be published soon.",
    ],
    liveUrl: "",
    githubUrl: "",
  },
];

export const educationData = [
  {
    id: "btech",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science Engineering",
    institution: "ITS Engineering College, Greater Noida",
    duration: "August 2024 – August 2028",
    expectedGraduation: "Expected Graduation: 2028",
    status: "Pursuing",
  },
  {
    id: "intermediate",
    degree: "Intermediate (Class 12)",
    field: null,
    institution: "Emmanuel Church Inter College",
    duration: "April 2023 – April 2024",
    expectedGraduation: null,
    status: "Completed",
  },
];

// Flexible array — append new certificate objects here anytime.
export const certificationsData = [
  {
    id: "sih",
    title: "Smart India Hackathon (SIH) 2026",
    event: "Internal Hackathon – Smart India Hackathon (SIH) 2026",
    category: "Team AgriSetu",
    achievement: "Certificate of Participation",
    description:
      "Participated in the Internal Hackathon for Smart India Hackathon (SIH) 2026 with team AgriSetu, organized by the Institution's Innovation Council (IIC) at I.T.S Engineering College, Greater Noida (17–18 September 2026).",
    image: sihCertificate,
  },
  {
    id: "techtrix-26",
    title: "TechTrix'26",
    event: "TechTrix'26 – E-CELL-ITSEC",
    category: "Entrepreneurship & Tech",
    achievement: "Certificate of Participation",
    description:
      "Participated in TechTrix'26, organized by E-CELL-ITSEC in collaboration with the Navrachna Foundation for Entrepreneurship Development at I.T.S Engineering College, Greater Noida (23–24 October 2026).",
    image: techtrixCertificate,
  },
  {
    id: "udghosh-26",
    title: "UDGHOSH'26 – English Debate",
    event: "Annual College Cultural Fest – UDGHOSH'26",
    category: "English Debate",
    achievement: "Certificate of Participation",
    description:
      "Participated in the Debate – English event at the Annual College Cultural Fest UDGHOSH'26, held at I.T.S Engineering College, Greater Noida (26–27 March 2026).",
    image: udghoshCertificate,
  },
  {
    id: "mini-hackathon-1",
    title: "Mini Hackathon 1.0",
    event: "Department of CSE & Allied Branches – Mini Hackathon 1.0",
    category: "Hackathon",
    achievement: "Certificate of Participation",
    description:
      "Participated in Mini Hackathon 1.0 organized by the Department of CSE & Allied Branches at I.T.S Engineering College, Greater Noida (22nd November 2025).",
    image: miniHackathonCertificate,
  },
];

export const softSkillsData = [
  {
    id: "public-speaking",
    name: "Public Speaking",
    iconKey: "mic",
    description: "Clear and confident presentation of ideas to diverse audiences.",
  },
  {
    id: "debate",
    name: "Debate",
    iconKey: "messageSquare",
    description: "Structured argumentation, active listening, and quick rebuttal.",
  },
  {
    id: "critical-thinking",
    name: "Critical Thinking",
    iconKey: "brain",
    description: "Analytical evaluation of trade-offs, edge cases, and root causes.",
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    iconKey: "lightbulb",
    description: "Breaking complex engineering challenges into practical steps.",
  },
  {
    id: "communication",
    name: "Communication",
    iconKey: "users",
    description: "Effective collaboration across technical and non-technical teams.",
  },
];

export const contactFormOptions = {
  purposes: [
    "Job / Internship Opportunity",
    "Freelance Project",
    "Website Development",
    "Collaboration",
    "General Inquiry",
    "Other",
  ],
  budgets: [
    "Not Decided",
    "Below ₹5,000",
    "₹5,000 – ₹15,000",
    "₹15,000 – ₹30,000",
    "Above ₹30,000",
  ],
};

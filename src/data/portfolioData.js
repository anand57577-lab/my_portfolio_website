import kareImg from "../assets/kare.png";
import kjcImg from "../assets/kjc.png";
import mcsImg from "../assets/mcs.png";
import campaignImg from "../assets/campaign.png";
import smarthireImg from "../assets/smarthire.png";
import verityaiImg from "../assets/verityai.png";
import ecommerceImg from "../assets/ecommerce.png";
import careerlensImg from "../assets/carrerlens.png";
import airesumeanalzerImg from "../assets/airesumeanalzer.png";
import catvsdogImg from "../assets/catvsdog.png";
import AuraImg from "../assets/Aura.png";
import MeetlyImg from "../assets/Meetly.png";

export const PROFILE = {
  name: "Anand S",
  shortName: "Anand",
  role: "Full Stack Developer & AI Enthusiast",
  headline: "B.Tech CSE Student at KARE • Full Stack & AI Enthusiast",
  tagline:
    "I specialize in full-stack development and AI technologies, with an interest in creating practical, efficient, and user-centric software solutions.",
  aboutBio:
    "Anand S is a Computer Science and Engineering student at Kalasalingam Academy of Research and Education (KARE), with a strong interest in Full-Stack Development, Artificial Intelligence, and modern software engineering.",
  aboutParagraphs: [
    "Iam a Computer Science and Engineering student at Kalasalingam Academy of Research and Education (KARE), with a strong interest in Full-Stack Development, Artificial Intelligence, and modern software engineering.",
    "I focus on building practical, user-centric web applications and exploring the integration of AI into real-world software solutions. My technical interests include frontend and backend development, Python programming, Natural Language Processing (NLP), Retrieval-Augmented Generation (RAG), and Large Language Models (LLMs).",
    "Through academic projects, independent development, internships, and hackathon participation, I continuously enhance my problem-solving abilities and technical expertise through hands-on development, continuous learning, and exploring emerging technologies",
    "My portfolio showcases my projects, technical interests, development journey, and professional growth.",
  ],
  email: "anand.57577@gmail.com",
  phone: "+91 8106310526",
  phoneHref: "tel:+918106310526",
  location: {
    city: "Kuppam, Chittoor (Dist)",
    postal: "517425",
    state: "Andhra Pradesh, India",
  },
  languages: ["English", "Tamil", "Telugu"],
  socials: [
    {
      label: "GitHub (Projects)",
      href: "https://github.com/anand57577-lab",
      icon: "fa-brands fa-github",
      handle: "anand57577-lab",
    },
    {
      label: "GitHub (Profile)",
      href: "https://github.com/Anand-S-07",
      icon: "fa-brands fa-github",
      handle: "Anand-S-07",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anand57",
      icon: "fa-brands fa-linkedin-in",
      handle: "anand57",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/anand_the_chaser_?igsh=ZmI4azVwejhxZGpu",
      icon: "fa-brands fa-instagram",
      handle: "anand_the_chaser_",
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend & UI",
    icon: "fa-solid fa-code",
    accent: "cyan",
    description: "Responsive interfaces, component systems, and clean UX.",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "UI/UX Designing"],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    icon: "fa-solid fa-server",
    accent: "indigo",
    description: "MERN stack APIs, Python backends, and relational/NoSQL data.",
    items: ["Node.js", "Express.js", "FastAPI", "MongoDB", "PostgreSQL", "Prisma", "SQL"],
  },
  {
    id: "aiml",
    title: "Programming & AI / ML",
    icon: "fa-solid fa-brain",
    accent: "amber",
    description: "Core programming languages, ML models, and generative AI.",
    items: ["Python", "C", "Machine Learning", "Deep Learning", "CNN", "NLP", "LLM", "RAG"],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    icon: "fa-solid fa-screwdriver-wrench",
    accent: "emerald",
    description: "Version control, experimentation, and rapid prototyping.",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "MERN Stack"],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: "aenexz-intern",
    role: "AI/ML Intern",
    company: "Aenexz Tech Private Limited",
    duration: "3 Months",
    breakdown: "1 Month Training + 2 Months Internship",
    points: [
      "Completed one month of AI/ML training followed by two months of hands-on, real-world project development.",
      "Developed SmartHire, an ML-based recruitment system featuring resume classification, top-10 job recommendations, and skill analysis.",
      "Implemented resume-based job matching to identify suitable job roles and analyze candidate skills.",
    ],
  },
];

export const ACHIEVEMENTS_LIST = [
  {
    id: "codex-48",
    title: "Codex 48 Hackathon — National Finalist",
    detail: "28th Rank (Among 50 Finalist Teams) • WeCodeCoders (2026)",
    icon: "fa-solid fa-trophy",
    certificateUrl:
      "https://drive.google.com/file/d/12x6S3jkW60IP4T1S9Ekhr5VTtggEbMhh/view?usp=drivesdk",
  },
  {
    id: "mern-infoziant",
    title: "MERN Stack Mastery",
    detail: "Course Completion • Infoziant",
    icon: "fa-solid fa-certificate",
    certificateUrl:
      "https://drive.google.com/file/d/1AHC9D-McuOdpPSt1DOEU_tt1FJc8VDc8/view?usp=drivesdk",
  },
  {
    id: "aiml-aenexz",
    title: "AI/ML Internship Completion",
    detail: "Aenexz Tech Private Limited",
    icon: "fa-solid fa-award",
    certificateUrl:
      "https://drive.google.com/file/d/1QrzPWcnxV3pWRG-NdDQpMKvcvaKkWocj/view?usp=drivesdk",
  },
];

export const EDUCATION_LIST = [
  {
    id: "kare",
    institution: "Kalasalingam University",
    fullInstitution: "Kalasalingam Academy of Research and Education, Tamil Nadu",
    degree: "B.Tech",
    course: "Computer Science and Engineering (AI & ML)",
    period: "2024 – 2028",
    status: "Currently pursuing 3rd Year • Expected Graduation: 2028",
    grade: "2nd Year CGPA: 9.04",
    logo: kareImg,
    courseworkProject: {
      title: "IoT-Based Smart Helmet Ignition System",
      course: "IoT – Sensors & Devices (ECE)",
    },
  },
  {
    id: "kjc",
    institution: "Kuppam Junior College",
    fullInstitution: "Kuppam Junior College, Andhra Pradesh",
    degree: "Higher Secondary (Class 12)",
    course: "Intermediate — MPC",
    period: "2022 – 2024",
    status: "Completed Intermediate in 2024",
    grade: "9.28 CGPA",
    logo: kjcImg,
  },
  {
    id: "mcs",
    institution: "Montfort Centenary School",
    fullInstitution: "Montfort Centenary School, Andhra Pradesh",
    degree: "Secondary School (SSLC / Class 10)",
    course: "10th Grade",
    period: "2021 – 2022",
    status: "Completed SSLC in 2022",
    grade: "84.48%",
    logo: mcsImg,
  },
];

export const PROJECTS_LIST = [
  {
    id: "infoziant-campaign-manager",
    title: "Infoziant Campaign Manager",
    repoName: "INFOZIANT_CAMPIGN_MANAGER",
    category: "Full-Stack & Web",
    description:
      "A full-stack influencer campaign management platform for brands to create campaigns, assign influencers, generate unique tracking links, and monitor campaign analytics.",
    technologies: ["Full-Stack Web", "Campaign Analytics", "Tracking Links"],
    githubUrl: "https://github.com/anand57577-lab/INFOZIANT_CAMPIGN_MANAGER",
    liveUrl: "https://infoziant-campign-manager.vercel.app",
    image: campaignImg,
    visualType: "campaign",
    
  },
  {
    id: "smarthire",
    title: "SmartHire Resume Intelligence",
    repoName: "SMARTHIRE_Project",
    category: "AI & ML",
    description:
      "A machine-learning resume intelligence web application built with Streamlit that classifies resumes, recommends relevant job roles, groups career paths, and analyzes candidate skill gaps.",
    technologies: ["Machine Learning","Streamlit","Resume Classification","Job Recommendation"],
    githubUrl: "https://github.com/anand57577-lab/SMARTHIRE_Project",
    liveUrl: null,
    image: smarthireImg,
    visualType: "smarthire",
  },
  {
    id: "verityai",
    title: "VerityAI Brand Governance",
    repoName: "codex_verrityAI",
    category: "AI & ML",
    description:
      "An AI-assisted brand governance web application that reviews advertisements against brand guidelines, product information, approved claims, and supporting compliance documents.",
    technologies: ["AI Governance", "Ad Review", "Compliance Check", "Web App"],
    githubUrl: "https://github.com/anand57577-lab/codex_verrityAI",
    liveUrl: "https://brand-governace-verityai.vercel.app",
    image:verityaiImg,
    visualType: "verityai",
  },
  
  {
    id: "careerlens",
    title: "CareerLens Resume Analyzer",
    repoName: "CarrerLens_Project",
    category: "AI & ML",
    description:
      "An AI-powered resume analyzer web application that compares an uploaded resume with a job description to provide a match estimate, skill-gap insights, resume improvement suggestions, and interview preparation guidance.",
    technologies: ["AI Analysis", "JD Matching", "Interview Prep", "Web App"],
    githubUrl: "https://github.com/anand57577-lab/CarrerLens_Project",
    liveUrl: "https://carrerlensproject.vercel.app",
    image: careerlensImg,
    visualType: "careerlens",
  },
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    repoName: "AI_RESUME_ANALYZER",
    category: "AI & ML",
    description:
      "A resume analysis application with a web demo, backed by a Python resume-analysis notebook and backend services.",
    technologies: ["Python Notebook", "Backend", "Resume Analysis", "Web Demo"],
    githubUrl: "https://github.com/anand57577-lab/AI_RESUME_ANALYZER",
    liveUrl: "https://ai-resume-analyzer-ten-beta.vercel.app",
    image: airesumeanalzerImg,
    visualType: "resume-notebook",
  },
  {
    id: "cat-vs-dog-cnn",
    title: "Cat vs Dog CNN Classifier",
    repoName: "cat_vs_dog_CNN_Model",
    category: "AI & ML",
    description:
      "A deep learning image classification application using a Convolutional Neural Network (CNN) to distinguish cat and dog images, deployed with a web demo and backend API.",
    technologies: ["CNN", "Deep Learning", "Backend API", "Web Demo"],
    githubUrl: "https://github.com/anand57577-lab/cat_vs_dog_CNN_Model",
    liveUrl: "https://cat-vs-dog-cnn-model.vercel.app",
    apiUrl: "https://sanand07-cat-dog-classifier-api.hf.space",
    image: catvsdogImg,
    visualType: "cnn",
  },

  {
    id: "ecommerce",
    title: "Simple E-Commerce Store",
    repoName: "Simple_E-commernce_Store",
    category: "Full-Stack & Web",
    description:
      "A full-stack e-commerce web application built with a Node.js backend, PostgreSQL, and Prisma, supporting product browsing and order management.",
    technologies: ["Web Frontend", "Backend - Nodejs", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/anand57577-lab/Simple_E-commernce_Store",
    liveUrl: "https://aaa-store.onrender.com",
    image: ecommerceImg,
    visualType: "ecommerce",
  },

  {
    id: "social-media-platform",
    title: "AURA - social media platform",
    repoName: "Aura_social_media_Platform",
    category: "Full-Stack & Web",
    description:
      "A full-stack social media web application built with a Node.js backend, PostgreSQL, and Prisma, featuring user profiles, posts, and messaging.",
    technologies: ["Web Frontend", "Backend - Nodejs", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/anand57577-lab/Aura_social_media_Platform",
    liveUrl: "https://aura-space-app.vercel.app/",
    image: AuraImg,
    visualType: "social-media",
  },

  {
    id: "communication-platform",
    title: "Meetly - Real Time Communication Platform",
    repoName: "Meetly_Real-Time-Communication-App",
    category: "Full-Stack & Web",
    description:
      "A real-time communication web platform built with React, Node.js, Socket.io, WebRTC, PostgreSQL, and Prisma for live chat and real-time interaction.",
    technologies: ["Frontend - React", "Backend - Nodejs", "PostgreSQL", "Prisma","Socket.io","WebRTC"],
    githubUrl: "https://github.com/anand57577-lab/Meetly_Real-Time-Communication-App.git",
    liveUrl: null,
    image: MeetlyImg ,
    visualType: "communication-platform",
  },


];

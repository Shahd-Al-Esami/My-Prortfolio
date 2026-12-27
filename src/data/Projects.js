// src/data/projects.js
import pro1 from "../assets/images/projects/snap.png";
import pro2 from "../assets/images/projects/rawasi.png";
import pro3 from "../assets/images/projects/overview.png";
import pro4 from "../assets/images/projects/Screenshot (236).png";
import pro5 from "../assets/images/projects/rawasi.png";
import pro6 from "../assets/images/projects/Screenshot (88).png";
import pro7 from "../assets/images/projects/Screenshot (38).png";

const projects = [
  {
    id: "project-one",
    title: { en: "Project One", ar: "المشروع الأول" },
    description: {
      en: "A modern web application focused on clean design and user experience.",
      ar: "تطبيق ويب حديث يركز على التصميم البسيط وتجربة المستخدم.",
    },
    category: "web",
    image: pro2,
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    liveUrl: "",
    githubUrl: "https://github.com/Shahd-Al-Esami/Rawasi-Prortfilio",
  },
  {
    id: "project-two",
    title: { en: "Project Two", ar: "المشروع الثاني" },
    description: {
      en: "A responsive dashboard with interactive components and data visualization.",
      ar: "لوحة تحكم متجاوبة مع عناصر تفاعلية وعرض للبيانات.",
    },
    category: "dashboard",
    image: pro6,
    technologies: ["laravel", "Php",],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "project-three",
    title: { en: "Project Three", ar: "المشروع الثالث" },
    description: {
      en: "An elegant e-commerce experience with a focus on accessibility and usability.",
      ar: "تجربة متجر إلكتروني أنيقة تركز على سهولة الاستخدام وإمكانية الوصول.",
    },
    category: "ecommerce",
    image: pro1,
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "https://github.com/Shahd-Al-Esami/SnapShop",
  },
  {
    id: "project-four",
    title: { en: "Project Four", ar: "المشروع الرابع" },
    description: {
      en: "An elegant e-commerce experience with a focus on accessibility and usability.",
      ar: "تجربة متجر إلكتروني أنيقة تركز على سهولة الاستخدام وإمكانية الوصول.",
    },
    category: "ecommerce",
    image: pro3,
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveUrl: "",
    githubUrl: "https://github.com/Shahd-Al-Esami/The-Saudi-Investment-Bank",
  },
  {
    id: "project-five",
    title: { en: "Project Five", ar: "المشروع الخامس" },
    description: {
      en: "An elegant e-commerce experience with a focus on accessibility and usability.",
      ar: "تجربة متجر إلكتروني أنيقة تركز على سهولة الاستخدام وإمكانية الوصول.",
    },
    category: "ecommerce",
    image: pro4,
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    liveUrl: "https://alhhallaj-landingpage.xxxszcbn.workers.dev/",
    githubUrl: "https://github.com/Shahd-Al-Esami/AlHallaj-LandingPage",
  },
];

export default projects;
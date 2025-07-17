import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Naveen",
  initials: "PSC",
  url: "https://github.com/naveenkandula9",
  location: "Andhra Pradesh, India",
  locationLink: "https://www.google.com/maps/place/Andhra+Pradesh",
  description:
    "Aspiring Full Stack Developer focused on problem-solving and learning modern technologies to build efficient and user-friendly applications",
  summary:
    "I'm currently pursuing Bachelor's degree at SRM University, AP. I have experience working as a Full Stack Developer, contributing to both frontend and backend projects. Additionally, I have worked on multiple real-world projects, showcasing my ability to build scalable and efficient applications.",
  avatarUrl: "/IMG_20250717_111306.jpg",
skills: [
  "C",
  "C++",
  "Python",
  "HTML",
  "CSS",
  "JavaScript",
  "MongoDB",
  "SQL",
  "DBMS"
],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "naveenchowdarykandula@gmail.com",
    tel: "+916281664414",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/naveenkandula9",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/naveen-kandula-96aa49291/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Naveenc9307352",
        icon: Icons.x,

        navbar: true,
      },

      email: {
        name: "Send Email",
        url: "naveenchowdarykandula@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "EDUNET",
      href: "#",
      badges: [],
      location: "Remote",
      title: "Full-Stack Intern",
      logoUrl: "https://tse3.mm.bing.net/th/id/OIP.mQ_a9e4e_vqMo3V5ZC7ObwHaCa?pid=Api&P=0&h=180",
      start: "Jun 2024",
      end: "Aug 2024",
      description:
        "I developed full-stack web applications using the MERN stack, gaining practical experience in both frontend and backend technologies including HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB. I explored advanced JavaScript concepts such as promises, async/await, and callbacks to build responsive interfaces. On the backend, I implemented RESTful APIs and managed data using MongoDB and Mongoose. During the internship, I completed two milestone projects—a personal portfolio and a full-stack application addressing real-world problems—enhancing my ability to build scalable and dynamic web solutions.",
    },
  ],
  projects: [
    {
      title: "To‑Do List Application",
      href: "https://github.com/naveenkandula9/To-do-list-application-",
      dates: "2024",
      active: true,
      description:
        "The To‑Do List Application is a full-stack web app built using Node.js, Express, and MongoDB, featuring a clean and responsive UI for managing daily tasks with create, edit, and delete functionality.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Node.js", "Express.js", "MongoDB"],
      links: [],
      image: "/to-do-list.png",
      video:
        "",
    },
    {
      title: "Simple Calculator",
      href: "https://github.com/naveenkandula9/Simple-calculator",
      dates: "2025",
      active: true,
      description:
        "The Simple Calculator is a basic web application built using HTML, CSS, and JavaScript that performs standard arithmetic operations with a clean and user-friendly interface.",
      technologies: ["HTML", "CSS", "JavaScript"],
      links: [],
      image: "/Screenshot 2025-07-17 105742.png",
      video:
        "",
    },
    {
      title: "Banking System",
      href: "https://github.com/naveenkandula9/banking-system",
      dates: "2024",
      active: true,
      description:
        "A console-based banking system developed in C++ that manages customer details, account transactions, and loan repayment schedules, featuring deposit/withdraw functions, transaction history, and EMI calculations.",
      technologies: ["C++", "OOP", "STL", "Console I/O", "Math Library"],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Blood Bank Management System",
      href: "",
      dates: "2025",
      active: true,
      description:
        "A full-stack web application designed to manage and track blood donor and recipient information, featuring a user-friendly UI, secure data handling, and real-time updates for blood availability.",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
      links: [],
      image: "",
      video: "",
    },
  ],
  hackathons: [
    
  ],
  education: [
    {
      degree: "Bachelor’s Degree in Computer Science",
      school: "SRM University, Andhra Pradesh",
      gpa: "8.4/10.0",
      logoUrl: "/srmap.png",
      href: "https://srmap.edu.in/",
      start: "2023",
      end: "2027",
    },
  ],
} as const;

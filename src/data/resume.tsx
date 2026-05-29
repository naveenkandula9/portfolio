import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import smartHomeImage from "@/cardimages/project-smart-home.png";
import onlineVotingImage from "@/cardimages/project-online-voting.png";
import lungCancerImage from "@/cardimages/project-lung-cancer.png";
import subscriptionManagerImage from "@/cardimages/project-subscription-overload.png";

export const DATA = {
  name: "K. Naveen",
  initials: "NK",
  url: "https://github.com/naveenkandula9",
  location: "Andhra Pradesh, India",
  locationLink: "https://www.google.com/maps/place/Andhra+Pradesh",
  heroHeading: "Hi, I'm Naveen",
  heroSubtitle: "Full Stack Developer",
  heroDescription:
    "B.Tech CSE student focused on building responsive full stack web applications using React.js, Node.js, Express.js, and MongoDB. Experienced in REST APIs, authentication systems, dashboards, and real-world project development.",
  resumeUrl: "/Naveen_Resume.pdf",
  description: "Full Stack Developer",
  summary:
    "I am a B.Tech Computer Science student at SRM University - AP with strong interest in full stack development and practical software engineering. I enjoy building scalable and user-focused web applications using modern JavaScript technologies and backend frameworks.\n\nI have hands-on experience developing REST APIs, role-based authentication systems, responsive dashboards, and workflow-based applications through real-world projects and internships. I have also worked with AWS S3 project integration, AWS EC2 fundamentals, Vercel, and Render for deployment and cloud-related learning.",
  avatarUrl: "/profile.jpeg",
  skillGroups: [
    {
      title: "Languages",
      skills: ["C", "C++", "JavaScript"],
    },
    {
      title: "Frontend",
      skills: ["React.js", "Tailwind CSS"],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js"],
    },
    {
      title: "Databases",
      skills: ["SQL", "MongoDB"],
    },
    {
      title: "Machine Learning",
      skills: [
        "Supervised Learning (Classification)",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Scikit-learn",
      ],
    },
    {
      title: "Cloud",
      skills: ["AWS S3", "AWS EC2", "Cloud Computing Fundamentals"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Render", "Vercel"],
    },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "nkandula99@gmail.com",
    tel: "+91 6281664414",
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
      email: {
        name: "Send Email",
        url: "mailto:nkandula99@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Edunet Foundation - IBM SkillsBuild Collaboration",
      href: "https://github.com/naveenkandula9/bbms",
      badges: [],
      location: "Remote",
      title: "Full Stack Web Development Intern",
      logoUrl: "/Edunet-Foundation-logo.png",
      start: "June 2025",
      end: "Aug 2025",
      description:
        "Designed and developed a full-stack Blood Bank Management System using React.js, Node.js, Express.js, and MySQL. Implemented donor registration, inventory tracking, request workflows, and role-based authentication for secure management. Developed RESTful APIs and responsive dashboards for Donor, Recipient, and Admin modules. Improved application usability through structured backend workflows and efficient data handling. Worked on scalable frontend-backend communication and responsive UI components.",
      links: [
        {
          title: "GitHub",
          href: "https://github.com/naveenkandula9/bbms",
        },
      ],
    },
  ],
  projects: [
    {
      title: "Cloud-Enabled Smart Home Automation",
      href: "https://github.com/naveenkandula9/smart-home-cloud",
      dates: "2025",
      active: true,
      description:
        "Built a smart home automation platform using React.js, Node.js, Express.js, and MongoDB Atlas for remote control and monitoring of virtual smart devices. Includes real-time device controls, activity logs, voice commands, and AWS S3 CSV export.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/naveenkandula9/smart-home-cloud",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live Demo",
          href: "https://smart-home-cloud.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: smartHomeImage,
      video: "",
    },
    {
      title: "SecureVote - Online Voting System",
      href: "https://github.com/naveenkandula9/online-voting-system",
      dates: "2025",
      active: true,
      description:
        "Built a secure online voting system using the MERN stack with JWT authentication and one-time voting. Added candidate management, complaint handling, email notifications, and search/filtering by candidate name, party, and state.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/naveenkandula9/online-voting-system",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live Demo",
          href: "https://online-voting-system-rho-five.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: onlineVotingImage,
      video: "",
    },
    {
      title: "Lung Cancer Prediction using Explainable AI (XAI)",
      href: "https://github.com/naveenkandula9/Lung-Cancer-Prediction-using-XAI",
      dates: "2025",
      active: true,
      description:
        "Developed a supervised machine learning system to predict lung cancer with Logistic Regression, Decision Tree, Random Forest, SVC, and KNN. Added SHAP and LIME interpretability with data preprocessing and feature selection.",
      technologies: ["Supervised Learning", "Scikit-learn", "SHAP", "LIME"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/naveenkandula9/Lung-Cancer-Prediction-using-XAI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: lungCancerImage,
      video: "",
    },
    {
      title: "Subscription Overload Manager",
      href: "https://github.com/naveenkandula9/subscription-overload-manager",
      dates: "2025",
      active: true,
      description:
        "Built a dashboard for managing recurring subscriptions, renewal dates, billing cycles, and monthly spend tracking.",
      technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/naveenkandula9/subscription-overload-manager",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: subscriptionManagerImage,
      video: "",
    },
  ],
  hackathons: [
    {
      title: "IEEE International Conference - ICoECIT 2026",
      dates: "2026",
      location: "Certification",
      description: "",
      image: "",
      links: [
        {
          title: "View Certificate",
          href: "https://ieeexplore.ieee.org/document/11497444",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "MongoDB Certified Associate Developer",
      dates: "",
      location: "Certification",
      description: "",
      image: "",
      links: [
        {
          title: "View Certificate",
          href: "https://www.credly.com/badges/92f3c00d-8eda-4fb4-bd0c-c520ef0ff4bf/public_url",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Oracle Certified Professional: Java SE 17 Developer",
      dates: "",
      location: "Certification",
      description: "",
      image: "",
      links: [
        {
          title: "View Certificate",
          href: "/java-se-17-certificate.pdf",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech CSE",
      school: "SRM University, Andhra Pradesh",
      gpa: "8.23/10.0",
      logoUrl: "/srmap.png",
      href: "https://srmap.edu.in/",
      start: "2023",
      end: "2027",
    },
    {
      degree: "Percentage: 92.5%",
      school: "Class 12th State Board",
      gpa: "92.5%",
      logoUrl:
        "https://media.licdn.com/dms/image/v2/C4D0BAQGwTitTne0PuA/company-logo_200_200/company-logo_200_200/0/1647509061924?e=2147483647&v=beta&t=U0TMVPse-zVIiMOC6JjnUGo5Gg_IayhncoO46tdTO-A",
      href: "",
      start: "",
      end: "",
    },
    {
      degree: "GPA: 10.0/10.0",
      school: "Class 10th State Board",
      gpa: "10.0/10.0",
      logoUrl:
        "https://lh3.googleusercontent.com/proxy/Nj62lToiHAzrQkV4J8uawOlDylsTh1MT_kPfeEP8U9oLzE5UTp0zQnwbSXRkwYqouL4JC7iliIh1kybkcn6D1Q",
      href: "",
      start: "",
      end: "",
    },
  ],
} as const;

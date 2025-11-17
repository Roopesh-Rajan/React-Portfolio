
import p from "./assets/p.jpg";
import Blog from "./assets/Blog.jpg";
import Earls from "./assets/Earls.jpg";
import Nike from "./assets/Nike.jpg";
import Todo from "./assets/Todo.jpg";

const logotext = "Roopesh Rajan";

const meta = {
    title: "Roopesh Rajan",
    description: "I’m Roopesh Rajan — Full Stack Developer & Frontend Specialist",
};

const introdata = {
    title: "Hi, I’m Roopesh Rajan",
    animated: {
        first: "I build full-stack web apps",
        second: "I create clean UI experiences",
        third: "I solve real-world problems",
    },
    description:
        "A passionate full-stack and frontend developer with hands-on experience in MERN stack, modern UI development, and creating scalable applications.",
    your_img_url: p,
};

const dataabout = {
    title: "About Myself",
    aboutme:
        "I’m a dedicated full-stack developer specializing in the MERN stack with strong frontend expertise. I enjoy building fast, responsive, and user-centric applications. With real-world internship experience in both frontend and full-stack roles, I focus on writing clean code and delivering practical solutions.",
};

const worktimeline = [
    {
        jobtitle: "Full Stack Developer Intern",
        where: "Zoople Technologies Pvt Ltd",
        date: "Sep 2024 - Dec 2024",
    },
    {
        jobtitle: "Frontend Developer Intern",
        where: "Beagle Security Pvt Ltd",
        date: "Feb 2025 - May 2025",
    },
];

const skills = [
    { name: "JavaScript", value: 90 },
    { name: "React.js", value: 85 },
    { name: "Node.js", value: 80 },
    { name: "Express.js", value: 80 },
    { name: "MongoDB", value: 75 },
    { name: "HTML / CSS", value: 95 },
    { name: "TailwindCSS", value: 90 },
    { name: "Git & GitHub", value: 80 },
];

const services = [
    {
        title: "Frontend Development",
        description:
            "Building responsive, modern, and visually appealing interfaces using React, TailwindCSS, and JavaScript.",
    },
    {
        title: "Full Stack Web Apps",
        description:
            "End-to-end development using MERN stack, including APIs, authentication, and scalable backend logic.",
    },
    {
        title: "UI/UX Design Assistance",
        description:
            "Designing structured, user-friendly layouts and improving usability with clean, intuitive interfaces.",
    },
];

const dataportfolio = [
    {
        img: Nike,
        description: "A clean and responsive cloned  full-stack web application of the official Nike website built with MERN stack.",
        link: "https://nikeclone-frontenddeploy-2xiokjqi4-roopesh-rajans-projects.vercel.app/",
    },
    {
        img: Earls,
        description: "A React-based frontend interface with smooth animations and modern UI , for a small time bristo .",
        link: "https://earls-frontend.vercel.app/",
    },
    {
        img: Todo,
        description: "A simple, but handy To-Do list, created with the principles of mern stack.",
        link: "https://to-do-app-two-lime.vercel.app/",
    },
      {
        img: Blog,
        description: "A simple blogging web app designed to record daily occurences,and for casual blogging, using CRUD principles and React.",
        link: "https://blogdeployfrontend-roopesh-rajans-projects.vercel.app/",
    },
];

const contactConfig = {
    YOUR_EMAIL: "roopeshrajanofficial@gmail.com",
    YOUR_FONE: "7012402606",
    description:
        "Feel free to reach out for collaborations, freelance projects, or job opportunities.",
    YOUR_SERVICE_ID: "service_i6f3aj1",
    YOUR_TEMPLATE_ID: "template_redp1qy",
    YOUR_USER_ID: "KLsC8wpRA9dg-FyxA",
};

const socialprofils = {
    github: "https://github.com/Roopesh-Rajan", 
    linkedin: "https://www.linkedin.com/in/roopesh-rajan-666528328/", 
};

export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};

export const profile = {
  name: "Aswin Biju",
  location: "Kottayam, Kerala",
  email: "aswinbiju0303@gmail.com",
  phone: "+91 7736609363",
  github: "https://github.com/Aswin-Biju03",
  linkedin: "https://www.linkedin.com/in/aswin-biju-327b6a231/",
  resume: "/Aswin_Resume.pdf" // points to the public resume PDF
};

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Python",
  "Flask",
  "Tailwind",
  "Git"
];

export const skillIcons = {
  HTML: "H5",
  CSS: "CSS",
  JavaScript: "JS",
  "React.js": "⚛",
  "Node.js": "node",
  "Express.js": "ex",
  MongoDB: "db",
  MySQL: "sql",
  Python: "py",
  Flask: "fl",
  Tailwind: "tw",
  Git: "git"
};

export const projects = [
  {
    name: "TeleChat",
    type: "Real-Time Chat Application",
    summary:
      "Group chat app with live messaging, typing indicators, online user tracking, emoji support, auto-scroll, and WebSocket state updates.",
    stack: ["React.js", "Socket.IO", "Tailwind CSS", "JavaScript"],
    live: "https://telechat26.netlify.app/",
    github: "https://github.com/Aswin-Biju03/TeleChat", // Let's guess or standard URL, or we can use default github profile if not specified
    command: "socket.emit('message')",
    color: "#61dafb" // React/socket cyan
  },
  {
    name: "Nexus Game Store",
    type: "React Game Store",
    summary:
      "Game store with home, trending, game details, cart, library, and payment flows powered by REST-style JSON Server endpoints.",
    stack: ["React.js", "React Router", "JSON Server", "Axios", "Bootstrap"],
    live: "https://nexus-gamestore26.vercel.app/",
    github: "https://github.com/Aswin-Biju03/Nexus-Game-Store",
    command: "cart.sync('/allgames')",
    color: "#c65dff" // Theme violet
  },
  {
    name: "Safe Zone",
    type: "Disaster Prediction Platform",
    summary:
      "Emergency response platform with prediction models, real-time alerts, role-based access, incident reports, and relief coordination.",
    stack: ["Python", "Flask", "SQL", "HTML", "CSS"],
    live: null,
    github: "https://github.com/Aswin-Biju03/Safe-Zone",
    command: "alerts.predict(region)",
    color: "#3ff2ae" // Mint green
  }
];

export const timeline = [
  {
    title: "Full Stack Developer",
    place: "OmniAgentic Innovations",
    time: "June 2026 - Ongoing",
    notes: [
      "Building and maintaining scalable full-stack applications and agentic workflows.",
      "Designing highly interactive, professional user experiences.",
      "Developing robust APIs and integrating secure backend services."
    ]
  },
  {
    title: "MERN Stack Developer Intern",
    place: "Luminar Technolab, Kochi",
    time: "December 2025 - May 2026",
    notes: [
      "Developed full-stack applications with MongoDB, Express.js, React.js, and Node.js.",
      "Built RESTful APIs for client-server communication.",
      "Designed responsive interfaces with React and modern CSS frameworks."
    ]
  },
  {
    title: "B.Tech in Computer Science and Engineering",
    place: "College of Engineering Kidangoor",
    time: "2021 - 2025",
    notes: ["APJ Abdul Kalam Technological University", "CGPA: 6.65"]
  }
];

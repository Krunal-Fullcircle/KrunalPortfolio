export const personalInfo = {
  name: "Krunal Bharatbhai Pabari",
  email: "krunalpabari11@gmail.com",
  phone: "+91-7201034608",
  location: "Gujarat, India",
  linkedin: "https://linkedin.com/in/krunal-pabari",
  github: "https://github.com/krunal-pabari",
  leetcode: "https://leetcode.com/krunal-pabari",
  codechef: "https://codechef.com/users/krunal_pabari",
};

export const workExperience = [
  {
    id: 1,
    title: "Software Engineer",
    company: "FullCircle Technologies",
    location: "Remote, USA",
    duration: "Jan 2025 - Present",
    current: true,
    technologies: ["TypeScript", "React", "Node.js", "FastAPI", "GenAI", "Prisma", "AWS"],
    responsibilities: [
      "Developed and maintained full-stack applications using TypeScript, React, and Node.js on a microservices architecture to ensure scalability and modularity.",
      "Integrated FastAPI with OpenAI's API to build and deploy GenAI-powered features, improving user interaction with intelligent automation.",
      "Utilized Prisma ORM for efficient and type-safe database operations with MongoDB, improving query performance and maintainability.",
      "Implemented WebSockets to enable real-time communication features across applications, enhancing user experience and responsiveness.",
      "Leveraged AWS services for deployment and infrastructure, ensuring high availability and performance.",
      "Applied Redis caching strategies to reduce latency and improve system throughput across services."
    ]
  },
  {
    id: 2,
    title: "Frontend Intern",
    company: "SETU Consulting Services",
    location: "Remote",
    duration: "May 2024 - July 2024",
    current: false,
    technologies: ["React.js", "Next.js", "Git", "Docker"],
    responsibilities: [
      "Developed a Freelancer Marketplace using the MERN stack, enabling clients to post job listings and freelancers to apply, fostering collaboration between users.",
      "Integrated Stripe API for secure and seamless payment processing between clients and freelancers, including escrow and milestone payments.",
      "Implemented real-time notifications and EMail automation for job postings, application updates, and payment transactions using React.js and Socket.io."
    ]
  },
  {
    id: 3,
    title: "Frontend Intern",
    company: "Across The Globe",
    location: "Bengaluru, Karnataka",
    duration: "Aug 2023 - Sep 2023",
    current: false,
    technologies: ["React.js", "Next.js", "Git", "Tailwind"],
    responsibilities: [
      "Worked on the creation of Collaborative and Communicative Educational Portal.",
      "Developed and Implemented a calendar module, Enables seamless assignment of tests and classes through calendar interface.",
      "Engaged in the creation of Assessment Module, provides tools for creating and managing assessments, including test's, exams and assessments."
    ]
  },
  {
    id: 4,
    title: "Software Developer Intern",
    company: "MCS Cargar Pvt Ltd.",
    location: "Gandhinagar, Gujarat",
    duration: "Feb 2023 - June 2023",
    current: false,
    technologies: ["React.js", "Next.js", "Bootstrap", "Git", "Node.js", "Express.js"],
    responsibilities: [
      "Led the development of an intuitive website, ensuring full responsiveness across devices and enhancing user engagement.",
      "Orchestrated the successful deployment and seamless integration of email notification functionality."
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "Workflow Automation",
    description: "Built with ReactFlow for visual drag-and-drop service integration including Google Drive, Slack, and Discord with real-time notifications.",
    technologies: ["React.js", "Clerk", "Prisma", "Next.js", "Node.js", "ReactFlow", "Stripe"],
    features: [
      "Implemented user authentication and management using Clerk, ensuring secure access and user-specific data handling",
      "Built an interactive interface with ReactFlow, allowing users to integrate services like Google Drive, Slack, and Discord through a visual drag-and-drop mechanism",
      "Configured Google Drive to monitor file changes and trigger real-time notifications across Slack and Discord using their respective APIs"
    ],
    sourceCode: "#",
    liveDemo: "#",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
  },
  {
    id: 2,
    title: "Real Time Chat App",
    description: "Decentralized real-time communication app built with Next.js, Redux for state management, and Socket.io for instant messaging.",
    technologies: ["React.js", "Next.js", "Express.js", "Node.js", "MongoDB", "Socket.io", "Redux"],
    features: [
      "Engineered a decentralized app for Real Time Communication with Next.js and Redux for state management",
      "Designed and Structured a backend using Express.js and Socket.io for providing real time communication"
    ],
    sourceCode: "#",
    liveDemo: "#",
    image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
  },
  {
    id: 3,
    title: "Medical Health Portal",
    description: "Complete healthcare solution with appointment booking, video conferencing, and secure payment gateway for medical consultations.",
    technologies: ["PHP", "HTML", "CSS", "Javascript", "Bootstrap", "MYSQL"],
    features: [
      "Created a user-friendly appointment booking system with an intuitive calendar interface",
      "Integrated a video conferencing solution for doctor-patient interactions",
      "A secure payment gateway has been instituted to facilitate the handling of appointment fees and other services with utmost security"
    ],
    sourceCode: "#",
    liveDemo: "#",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
  }
];

export const skills = {
  languages: [
    { name: "TypeScript", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Python", level: 80 },
    { name: "Java", level: 75 },
    { name: "C/C++", level: 70 },
    { name: "HTML/CSS", level: 85 }
  ],
  frameworks: [
    "React.js", "Next.js", "Node.js", "Express.js", "Redux", "Bootstrap", "Tailwind"
  ],
  databases: [
    "MongoDB", "MySQL"
  ],
  tools: [
    "AWS", "Docker", "Git", "GitHub", "GitHub Actions", "REST API", "Networking", "Data Structures and Algorithm"
  ]
};

export const achievements = {
  codechef: {
    rating: 1862,
    stars: 4,
    maxRating: 1862,
    contests: [
      { name: "Starters 135 (Div 4)", rank: 63 },
      { name: "Starters 136 (Div 2)", rank: 200 }
    ]
  },
  leetcode: {
    maxRating: 1804,
    contests: [
      { name: "Biweekly Contest 143", rank: 542 }
    ]
  },
  other: [
    "Secured a Top position in Indian Society for Technical Education (I.S.T.E.) student chapter project competition",
    "Completed Understanding Incubation and Entrepreneurship a NPTEL course by Indian Institute of Technology Bombay with A+ grade"
  ]
};

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    institution: "Pandit Deendayal Energy University",
    location: "Gandhinagar, Gujarat",
    duration: "April 2025",
    cgpa: 9.05
  },
  {
    id: 2,
    degree: "Diploma",
    field: "Computer Engineering",
    institution: "A.V.Parekh Technical Institute (GTU Affiliated)",
    location: "Rajkot, Gujarat",
    duration: "August 2019 - April 2022",  
    cgpa: 9.61
  }
];

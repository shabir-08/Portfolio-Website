export const personalData = {
  year: "2026",
  presentationLabel: "PERSONAL PORTFOLIO",
  heroHeadline: [
    "Shabir",
    "Shaikh"
  ],
  tagline: "CSE student and developer focused on backend engineering, AI/ML, and building practical software products.",
  role: "CSE Student · Developer",
  focus: "Backend · AI/ML · Web Development",
  basedIn: "Mumbai, India",
  availability: "AVAILABLE FOR OPPORTUNITIES",
  
  aboutStatement: "LET'S BUILD SOMETHING USEFUL.",
  aboutBio: "I'm Shabir Shaikh, a Computer Science Engineering student interested in backend development, artificial intelligence, machine learning, and building practical software applications. I enjoy understanding how systems work behind the interface and turning ideas into working products.",
  aboutTechFocus: "Currently exploring backend engineering, REST APIs, databases, AI/ML systems, and full-stack development.",

  socials: {
    linkedin: "https://www.linkedin.com/in/shabirshaikh/",
    github: "https://github.com/shabir-08",
    email: "shaikhshabir110@gmail.com",
    phone: "+91 8828071561"
  }
};

export const skillsCategories = [
  {
    id: "01",
    title: "PROGRAMMING",
    skills: ["Java", "C", "Python"]
  },
  {
    id: "02",
    title: "WEB DEVELOPMENT",
    skills: [ "JavaScript", "Express.js", "HTML", "CSS"]
  },
  {
    id: "03",
    title: "BACKEND",
    skills: ["FastAPI", "JWT Authentication"]
  },
  {
    id: "04",
    title: "AI / ML",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "OpenCV"]
  },
  {
    id: "05",
    title: "TOOLS",
    skills: ["Git", "GitHub","VS Code", "Jupyter Notebook", "Google Colab"]
  },
  {
    id: "06",
    title: "DATABASE",
    skills: ["MongoDB", "SQL"]
  }
];

export const featuredProjects = [
  {
    id: "01",
    number: "PROJECT 01",
    title: "AI IMAGE ANALYZER",
    category: "AI / MACHINE LEARNING",
    isPrimary: true,
    description: "An image classification application that uses a trained deep learning model to distinguish between dogs and cats. The project covers the machine-learning pipeline from image preprocessing and model training to inference and deployment.",
    technologies: ["Python", "TensorFlow / Keras", "NumPy", "OpenCV", "Machine Learning / Deep Learning"],
    githubUrl: "https://github.com/shabirshaikh-placeholder/ai-image-analyzer",
    liveDemoUrl: "https://ai-image-analyzer-seven.vercel.app",
    imageType: "ai-analyzer",
    layout: "right-image"
  },
  {
    id: "02",
    number: "PROJECT 02",
    title: "RESTRO",
    category: "WEB DEVELOPMENT",
    isPrimary: false,
    description: "A modern restaurant landing page designed and developed independently with a focus on clean UI, responsive layouts, typography and user experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/shabir-08/Restaurant-Landing-Page",
    liveDemoUrl: "https://restaurant-landing-page-eight-sepia.vercel.app/",
    imageType: "restro",
    layout: "left-image"
  },
  {
    id: "03",
    number: "PROJECT 03",
    title: "WEATHER APP",
    category: "WEB DEVELOPMENT / API INTEGRATION",
    isPrimary: false,
    description: "A minimal weather application that retrieves weather information through an external weather API and presents the data through a clean, responsive interface.",
    technologies: ["JavaScript", "HTML", "CSS", "Weather API"],
    githubUrl: "https://github.com/shabir-08/Weather-app",
    liveDemoUrl: "https://weather-app-beryl-sigma-12.vercel.app/",
    imageType: "weather",
    layout: "right-image"
  },
  {
    id: "04",
    number: "PROJECT 04",
    title: "SHOPSPHERE",
    category: "BACKEND / E-COMMERCE",
    isPrimary: false,
    description: "A backend-focused e-commerce platform built to explore server-side development, REST APIs, database integration and application architecture.",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/shabirshaikh-placeholder/shopsphere-backend",
    liveDemoUrl: null,
    imageType: "shopsphere",
    layout: "left-image"
  }
];

export const minorProjects = [
  {
    title: "To-Do List",
    tech: "JavaScript",
    link: "https://github.com/shabirshaikh-placeholder/todo-list"
  },
  {
    title: "Tic-Tac-Toe",
    tech: "JavaScript",
    link: "https://github.com/shabirshaikh-placeholder/tic-tac-toe"
  },
  {
    title: "Rock Paper Scissors",
    tech: "JavaScript",
    link: "https://github.com/shabirshaikh-placeholder/rock-paper-scissors"
  }
];

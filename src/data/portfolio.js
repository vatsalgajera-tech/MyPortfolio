export const personalInfo = {
  name: "Vatsal Gajera",
  tagline: "Data Analyst · Data Scientist · Python Developer · AI Enthusiast",
  bio: [
    "MCA student at Dharmsinh Desai University, Nadiad (2025–2027), CGPA: 8.07. Previously completed BCA from Saurastra University, Rajkot (2022–2025), CGPA: 8.39.",
    "Data Science Intern at Zidio Development - worked on real-world datasets using Python, Pandas, and NumPy, building ML models for predictive analytics. Python Developer Intern at Infotact Solutions - built Django web applications with MySQL, implementing authentication, form validation, and CRUD operations. Web Developer Intern at Creative Insight IT Academy - collaborated on frontend integration and UI enhancement using Tailwind CSS.",
  ],
  email: "vatsalgajera.tech@gmail.com",
  phone: "+91 9723140922",
  location: "Ahmedabad, Gujarat, India",
  socials: {
    github: "https://github.com/vatsalgajera-tech",
    linkedin: "https://www.linkedin.com/in/vatsalgajera/",
    leetcode: "https://leetcode.com/u/VatsalGajera/",
    codechef: "https://www.codechef.com/users/vatsalgajera",
    codeforces: "https://codeforces.com/profile/VatsalGajera",
    hackerrank: "https://www.hackerrank.com/profile/VatsalGajera",
    code360: "https://www.naukri.com/code360/profile/VatsalGajera",
    credly: "https://www.credly.com/users/vatsalgajera/badges/credly",
    geeksforgeeks: "https://www.geeksforgeeks.org/profile/vatsalgajera",
    email: "mailto:vatsalgajera.tech@gmail.com",
  },
};

export const experiences = [
  {
    company: "Medkart Pharmacy",
    companyUrl: "https://www.medkart.in/",
    role: "Data Analyst Intern",
    type: "Internship",
    isCurrent: true,
    location: "Ahmedabad, Gujarat, India · On-site",
    period: "Dec 2026 – Present · 1 mo",
    offerLetter: "/images/certs/Internships/Medkart-OfferLetter.jpg",
    tech: ["Data Analysis", "MySQL", "Python", "SQL", "Excel"],
    points: [
      "Analyzing pharmacy retail, inventory, and sales datasets using MySQL and Python to uncover operational insights.",
      "Writing optimized SQL queries for reporting, data extraction, and trend tracking across store operations.",
      "Cleaning, validating, and structuring raw datasets to support accurate business dashboards and decision-making.",
      "Collaborating with cross-functional teams to automate recurring data analysis workflows.",
    ],
  },
  {
    company: "Zidio Development",
    companyUrl: "https://zidio.in/",
    role: "Data Science Intern",
    type: "Internship",
    location: "Bengaluru, Karnataka · Remote",
    period: "2 Months",
    offerLetter: "/images/certs/Internships/Zidio-DataSciOfferLetter.jpg",
    trainingCertificate: "/images/certs/Internships/Zidio-DS-Traning.jpg",
    internshipCertificate: "/images/certs/Internships/Zidio-DS-Intern.jpg",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Scikit-Learn",
      "Machine Learning",
    ],
    points: [
      "Performed data cleaning, preprocessing, and exploratory data analysis on real-world datasets using Python.",
      "Applied Pandas and NumPy for data manipulation, feature engineering, and statistical analysis.",
      "Developed visualizations and reports to identify trends, patterns, and actionable insights.",
      "Assisted in building and evaluating machine learning models for predictive analytics tasks.",
      "Collaborated on testing, validation, and optimization of data science workflows.",
    ],
  },
  {
    company: "Infotact Solutions",
    companyUrl: "https://infotact.in/",
    role: "Python Developer Intern",
    type: "Internship",
    offerLetter: [
      "/images/certs/Internships/Infotact-OfferLetter1.jpg",
      "/images/certs/Internships/Infotact-OfferLetter2.jpg",
    ],
    trainingCertificate:
      "/images/certs/Internships/Infotact-Python-Traning.jpg",
    internshipCertificate: "/images/certs/Internships/Infotact-Python.jpg",
    location: "Bengaluru, Karnataka · Remote",
    period: "2 Months",
    tech: ["Python", "Django", "MySQL", "REST APIs", "Authentication"],
    points: [
      "Developed web applications using Python and Django framework.",
      "Built backend functionalities and database models for various application features.",
      "Worked with MySQL for database design and CRUD operations.",
      "Implemented authentication and form validation features.",
      "Participated in testing and debugging to ensure application reliability.",
    ],
  },
  {
    company: "Creative Insight IT Academy",
    companyUrl: "https://creativeinsightacademy.com/",
    role: "Web Developer Intern",
    internshipCertificate: "/images/certs/Internships/Creative-Internship.png",
    type: "Internship",
    location: "Rajkot, Gujarat, India · On Site",
    period: "1 Month",
    tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "MySQL"],
    points: [
      "Collaborated on frontend integration and UI enhancement using Tailwind CSS.",
      "Developed responsive frontend components using modern web technologies.",
      "Integrated MySQL database for CRUD operations.",
      "Tested and debugged applications to ensure smooth functionality.",
    ],
  },
];

export const education = [
  {
    institution: "Dharmsinh Desai University",
    degree: "Master of Computer Applications (MCA) · Pursuing",
    period: "2025—2027",
    score: "CGPA: 8.07",
  },
  {
    institution: "Saurastra University",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2022—2025",
    score: "CGPA: 8.39",
  },
  {
    institution: "L.G. Dholakiya School",
    degree: "Higher Secondary Education (XII)",
    stream: "Commerce Stream",
    period: "2021—2022",
    score: "93.43%",
    pr: "99.91 Percentile",
    highlight: "Scored 100/100 in Statistics",
  },
  {
    institution: "L.G. Dholakiya School",
    degree: "Secondary Education (X)",
    stream: "General",
    period: "2019—2020",
    score: "88.00%",
    pr: "99.03 Percentile",
    highlight: "Scored 96/100 in Science",
  },
];

export const projects = [
  {
    title: "PolicyKart",
    subtitle: "InsurTech Sales & Management Platform · Next.js + PostgreSQL",
    impact: "3 role portals (Admin, Agent, Customer) with DB document verification & commission tracking",
    description:
      "Agent-centric insurance sales and management platform (Life, Vehicle, Health) featuring Admin, Agent, and Customer portals, eligibility-filtered policy links, database document verification, claims processing, and commission tracking.",
    tech: [
      "Next.js",
      "React.js",
      "PostgreSQL",
      "Tailwind CSS",
      "JWT",
      "RBAC",
    ],
    links: {
      source: "https://github.com/vatsalgajera-tech/PolicyKart",
    },
  },
  {
    title: "VendorBridge AI",
    subtitle: "AI-Powered Procurement ERP · MERN Stack · Odoo x KSV Hackathon",
    impact: "Automated RFQ evaluation & AI vendor scoring built for Odoo x KSV Hackathon",
    description:
      "AI-powered procurement ERP with vendor management, RFQ workflows, quotation evaluation, intelligent vendor recommendations, purchase orders, invoices, and analytics dashboards.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Redux",
      "AI Scoring",
    ],
    links: {
      source: "https://github.com/vatsalgajera-tech/VendorBridge-AI",
    },
  },
  {
    title: "Sales Analysis Dashboard",
    subtitle: "Data Analysis & Visualization Project · SQL + Power BI + Python",
    impact: "Star-schema model & DAX analytics across 58K+ AdventureWorks DW sales records",
    description:
      "Sales Analysis Dashboard built with SQL (AdventureWorks DW 2019) and Power BI — star schema data model, DAX measures, and Python-based .pbix generator across 58K+ internet sales records.",
    tech: ["Python", "Pandas", "NumPy", "Power BI", "Dashboard", "SQL"],
    links: {
      source: "https://github.com/vatsalgajera-tech/Sales-Analysis-Dashboard",
    },
  },
  {
    title: "Ride Fare & Time Delay Prediction",
    subtitle: "Predictive Machine Learning Project · Python + Scikit-Learn",
    impact: "Multi-target ML pipeline predicting fare, travel duration, and delay risk",
    description:
      "End-to-end machine learning project predicting ride fare, estimated travel time, and delay risk using regression and classification models with exploratory data analysis.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Scikit-Learn",
      "Jupyter Notebook",
    ],
    links: {
      source:
        "https://github.com/vatsalgajera-tech/Ride-Fare-Time-Delay-Prediction",
    },
  },
  {
    title: "Smile Face Classification",
    subtitle: "Deep Learning & Computer Vision · TensorFlow + Keras",
    impact: "CNN-based binary facial expression classifier with automated preprocessing",
    description:
      "Deep learning image classification project using Convolutional Neural Networks (CNNs) to detect and classify facial images into Smile and Non-Smile categories.",
    tech: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "Computer Vision",
      "Jupyter Notebook",
    ],
    links: {
      source: "https://github.com/vatsalgajera-tech/Smile-Face-Classification",
    },
  },
  {
    title: "Nexus University",
    subtitle: "Full-Stack Academic Platform · MERN Stack",
    impact: "Live deployed multi-role campus portal handling attendance, records & leaves",
    description:
      "MERN-based university management system with role-based access, attendance management, academic records, study material sharing, leave management, and secure authentication.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Vercel",
      "Render",
    ],
    links: {
      live: "https://nexusuniversity.vercel.app/",
      source:
        "https://github.com/vatsalgajera-tech/University-Management-System",
    },
  },
];

export const skillCategories = [
  {
    category: "Languages",
    icon: "code",
    skills: ["Python", "SQL", "Java", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "Data Science & Machine Learning",
    icon: "brain",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "OpenCV"],
  },
  {
    category: "Data Visualization & BI",
    icon: "chart",
    skills: ["Power BI", "Tableau"],
  },
  {
    category: "Backend Development",
    icon: "server",
    skills: ["FastAPI", "Node.js", "Express.js"],
  },
  {
    category: "Frontend Development",
    icon: "layout",
    skills: ["React", "Tailwind CSS", "Vite"],
  },
  {
    category: "Databases",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "MongoDB Atlas"],
  },
  {
    category: "Tools & Platforms",
    icon: "wrench",
    skills: ["Git", "GitHub", "Postman", "Jupyter Notebook", "VS Code"],
  },
  {
    category: "Cloud & Deployment",
    icon: "cloud",
    skills: ["AWS", "Azure", "Vercel"],
  },
];

// Flat list for backwards compatibility
export const skills = skillCategories.flatMap((c) => c.skills);

export const achievements = {
  stats: [
    {
      label: "Problems Solved",
      value: "1450+",
      sub: "Across all platforms",
      color: "#6366F1",
      link: "https://codolio.com/profile/VatsalGajera",
    },
    {
      label: "CodeChef Rating",
      value: "1783",
      sub: "3★ Coder",
      color: "#F5761A",
      link: "https://www.codechef.com/users/vatsalgajera",
    },
    {
      label: "LeetCode Rating",
      value: "1460",
      sub: "Contest Rating",
      color: "#FFA116",
      link: "https://leetcode.com/u/VatsalGajera/",
    },
    {
      label: "Codeforces Rating",
      value: "1186",
      sub: "Max Contest",
      color: "#1890FF",
      link: "https://codeforces.com/profile/VatsalGajera",
    },
  ],

  hackathon: {
    event: "Odoo x KSV Hackathon",
    edition: "2026",
    year: 2026,
    color: "#714B67",
    description:
      "Participated in Odoo x KSV Hackathon 2026, developing a software solution in a 24-hour competitive coding event.",
    highlights: [
      "24-Hour Coding Marathon",
      "Problem Solving",
      "Full-Stack Development",
      "Rapid Prototyping",
      "Team Collaboration",
    ],
  },
  platforms: [
    {
      name: "CodeChef",
      initials: "CC",
      rating: null,
      badge: "3★ Coder",
      solved: "698+ solved",
      color: "#F5761A",
      link: "https://www.codechef.com/users/vatsalgajera",
    },
    {
      name: "LeetCode",
      initials: "LC",
      rating: null,
      badge: "Python + SQL",
      solved: "210+ solved",
      color: "#FFA116",
      link: "https://leetcode.com/u/VatsalGajera/",
    },
    {
      name: "Codeforces",
      initials: "CF",
      rating: null,
      badge: "Contest - Newbie",
      solved: "115+ solved",
      color: "#1890FF",
      link: "https://codeforces.com/profile/VatsalGajera",
    },
    {
      name: "HackerRank",
      initials: "HR",
      rating: null,
      badge: "5★ Verified",
      solved: "Python · Java · SQL",
      color: "#00EA64",
      link: "https://www.hackerrank.com/profile/VatsalGajera",
    },
    {
      name: "GeeksforGeeks",
      initials: "GG",
      rating: null,
      badge: "151+ Problems",
      solved: "Active Coder",
      color: "#2F8D46",
      link: "https://www.geeksforgeeks.org/profile/vatsalgajera",
    },
    {
      name: "Code360",
      initials: "C3",
      rating: null,
      badge: "100+ DSA Problems",
      solved: "428+ Submissions",
      color: "#F5761A",
      link: "https://www.naukri.com/code360/profile/VatsalGajera",
    },
  ],

  openSource: {
    program: "GirlScript Summer of Code",
    edition: "GSSoC 2026",
    year: 2026,
    color: "#FF6B35",
    description:
      "Contributing to open-source projects in GSSoC 2026 through GitHub collaboration and community engagement.",
    badges: [
      "First Steps",
      "Profile Complete",
      "Discord Verified",
      "Point Scorer",
      "Role Contributor",
      "Bounty Hunter",
      "Bounty Master",
    ],
  },
};

export const profileHighlights = {
  interests: [
    "Data Science",
    "Data Analytics",
    "Data Engineering",
    "Machine Learning",
    "Artificial Intelligence",
    "Open Source",
  ],

  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Object-Oriented Programming",
    "Software Engineering",
  ],

  focus: [
    "Research & Development",
    "OpenCV & Computer Vision",
    "Deep Learning",
    "Natural Language Processing",
    "Digital Image Processing",
    "AI Engineering",
  ],
};

export const certifications = [
  // 1. IBM — Data Science priority: ML > DS Methodology > DS Tools > DS 101 > Python DS
  {
    name: "IBM Machine Learning Essentials",
    authority: "IBM",
    year: 2026,
    image: "/images/certs/IBM - ML essentials.jpg",
  },
  {
    name: "Data Science Methodology",
    authority: "IBM",
    year: 2026,
    image: "/images/certs/IBM-DS-Methodology.jpg",
  },
  {
    name: "Tools for Data Science",
    authority: "IBM",
    year: 2026,
    image: "/images/certs/IBM-DataScience Tool.jpg",
  },
  {
    name: "Data Science 101",
    authority: "IBM",
    year: 2026,
    image: "/images/certs/IBM-DS-101.jpg",
  },
  {
    name: "Python 101 for Data Science",
    authority: "IBM",
    year: 2026,
    image: "/images/certs/IBM-Python.jpg",
  },

  // 2. NASA
  {
    name: "NASA Open Science Essentials",
    authority: "NASA",
    year: 2026,
    image: "/images/certs/NASA - Open Science Essentials.jpg",
  },
  {
    name: "NASA Open Science 101",
    authority: "NASA",
    year: 2026,
    image: "/images/certs/NASA - Open Science.jpg",
  },
  // 9. CISCO
  {
    name: "Introduction to Data Science",
    authority: "CISCO",
    year: 2026,
    image: "/images/certs/CISCO_DS.jpg",
  },
  {
    name: "Data Analytics Essentials",
    authority: "CISCO",
    year: 2026,
    image: "/images/certs/CISCO_DA.jpg",
  },

  // 9. Infosys
  {
    name: "PostgreSQL Certification",
    authority: "Infosys",
    year: 2026,
    image: "/images/certs/Infosys_PostgreSQL.jpg",
  },

  // Microsoft
  {
    name: "Power BI Certification",
    authority: "Microsoft",
    year: 2026,
    image: "/images/certs/MS-Power-BI.png",
  },
  {
    name: "Azure Fundamentals",
    authority: "Microsoft",
    year: 2025,
    image: "/images/certs/MS-Azure-Fundamentals.png",
  },

  // 3. LinkedIn (Microsoft & GitHub)
  {
    name: "Microsoft Azure Essentials Professional Certificate",
    authority: "LinkedIn",
    year: 2026,
    image: "/images/certs/MicroSoft - Azure.jpg",
  },
  {
    name: "Career Essentials in GitHub Professional Certificate",
    authority: "LinkedIn",
    year: 2026,
    image: "/images/certs/GitHub.jpg",
  },

  // 4. HackerRank — SQL > Python > Problem Solving > Java > CSS
  {
    name: "SQL (Advanced)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/SQL(Advanced).png",
  },
  {
    name: "SQL (Intermediate)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/SQL(Intermediate).png",
  },
  {
    name: "SQL (Basic)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/SQL(Basic).png",
  },
  {
    name: "Python (Basic)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/Python(Basic).png",
  },
  {
    name: "Problem Solving (Intermediate)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/Problem(Intermdiate).png",
  },
  {
    name: "Problem Solving (Basic)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/Problem(Basic).png",
  },
  {
    name: "Java (Basic)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/Java(Basic).png",
  },
  {
    name: "CSS (Basic)",
    authority: "HackerRank",
    year: 2026,
    image: "/images/certs/CSS(Basic).png",
  },

  // 5. Scaler Topics — Data Science > Python > SQL > Full Stack
  {
    name: "Data Science Course: Mastering the Fundamentals",
    authority: "Scaler Topics",
    year: 2026,
    image: "/images/certs/DS-Fundamentals.png",
  },
  {
    name: "Python and SQL for Data Science",
    authority: "Scaler Topics",
    year: 2026,
    image: "/images/certs/Python-SQL-for-DataScience.png",
  },
  {
    name: "Python Skill Assessment (95.29%)",
    authority: "Scaler Topics",
    year: 2026,
    image: "/images/certs/Python Skill Test.png",
  },
  {
    name: "Python Course for Beginners with Certification: Mastering the Essentials",
    authority: "Scaler Topics",
    year: 2026,
    image: "/images/certs/Python Course.png",
  },
  {
    name: "SQL for Beginners: Learn SQL using MySQL and Database Design",
    authority: "Scaler Topics",
    year: 2026,
    image: "/images/certs/SQL Course.png",
  },

  // 6. Code360 — ML > Python OOPs > Basics I > Basics II
  {
    name: "Machine Learning Fundamentals",
    authority: "Code360",
    year: 2026,
    image: "/images/certs/Code360-ML.jpeg",
  },
  {
    name: "Fundamentals of Artificial Intelligence",
    authority: "Code360",
    year: 2026,
    image: "/images/certs/Code360-AI.jpeg",
  },
  {
    name: "OOPs in Python",
    authority: "Code360",
    year: 2026,
    image: "/images/certs/Code360-Python-OOPS.jpg",
  },
  {
    name: "Basics of Python – Part I",
    authority: "Code360",
    year: 2026,
    image: "/images/certs/Code360-Python-I.jpeg",
  },
  {
    name: "Basics of Python – Part II",
    authority: "Code360",
    year: 2026,
    image: "/images/certs/Code360-Python-II.jpeg",
  },

  // 7. Coursera — Python > SQL/Excel > Web
  {
    name: "Create Your First Python Program",
    authority: "Coursera",
    year: 2024,
    image: "/images/certs/Coursera_Python.jpg",
  },
  {
    name: "Introduction to Microsoft Excel",
    authority: "Coursera",
    year: 2024,
    image: "/images/certs/Coursera_Excel.jpg",
  },
  {
    name: "Google Ads for Beginners",
    authority: "Coursera",
    year: 2024,
    image: "/images/certs/Coursera_GoogleAds.jpg",
  },
  {
    name: "Build a Free Website with WordPress",
    authority: "Coursera",
    year: 2024,
    image: "/images/certs/Coursera_WordPress.jpg",
  },

  // 8. Udemy — Data Science/Python > Full Stack > Web
  {
    name: "Professional Certificate in SQL and SQL for Data Analysis",
    authority: "Udemy",
    year: 2025,
    image:
      "/images/certs/Professional Certificate in SQL and SQL for Data Analysis.jpg",
  },
  {
    name: "Python Development and Programming Fundamentals",
    authority: "Udemy",
    year: 2025,
    image:
      "/images/certs/Python Development and Python Programming Fundamentals.jpg",
  },
  {
    name: "Python Full Stack: From Basics to Advanced",
    authority: "Udemy",
    year: 2025,
    image:
      "/images/certs/Python Full Stack- From Basics to Advanced with Real-World.jpg",
  },
  {
    name: "The Complete Django REST Framework Bootcamp",
    authority: "Udemy",
    year: 2025,
    image: "/images/certs/The Complete Django Rest Framework Bootcamp.jpg",
  },
  {
    name: "HTML, CSS, JavaScript, React Certification Course",
    authority: "Udemy",
    year: 2025,
    image:
      "/images/certs/HTML, CSS, JavaScript, React - Online Certification Course.jpg",
  },
  {
    name: "SQL: The Complete Introduction to SQL Programming",
    authority: "Udemy",
    year: 2025,
    image:
      "/images/certs/the basics of SQL programming and Data manipulation with the use SQL.jpg",
  },

  // 10. University Workshops

  {
    name: "Skill Course - Microsoft Power BI",
    authority: "Workshops & Others",
    year: 2026,
    image: "/images/certs/PowerBI.png",
  },
  {
    name: "LetsUpgrade - Zero to Python Hero",
    authority: "Workshops & Others",
    year: 2025,
    image: "/images/certs/Python.jpg",
  },
  {
    name: "DDIT - C Programming Workshop",
    authority: "Workshops & Others",
    year: 2026,
    image: "/images/certs/C-Workshop.jpg",
  },
  {
    name: "DDIT - Software Testing & Test Automation Workshop",
    authority: "Workshops & Others",
    year: 2026,
    image: "/images/certs/Software Testing Workshop.jpg",
  },
];

export const badges = [
  {
    name: "IBM Machine Learning Essentials",
    issuer: "IBM Skills Network",
    year: 2026,
    color: "#0062FF",
    initials: "IBM",
    image: "/images/badges/IBM-ML.png",
  },
  {
    name: "IBM Data Science Methodologies",
    issuer: "IBM Skills Network",
    year: 2026,
    color: "#0062FF",
    initials: "IBM",
    image: "/images/badges/IBM-DS-Methodologies.png",
  },
  {
    name: "Tools for Data Science",
    issuer: "IBM Skills Network",
    year: 2026,
    color: "#0062FF",
    initials: "IBM",
    image: "/images/badges/IBM-DS-Tools.png",
  },
  {
    name: "Data Science 101",
    issuer: "IBM Skills Network",
    year: 2026,
    color: "#0062FF",
    initials: "IBM",
    image: "/images/badges/IBM-DS-101.png",
  },
  {
    name: "Python for Data Science",
    issuer: "IBM Skills Network",
    year: 2026,
    color: "#0062FF",
    initials: "IBM",
    image: "/images/badges/IBM-Python-DS.png",
  },

  // CISCO Badges
  {
    name: "Introduction to Data Science",
    issuer: "CISCO",
    year: 2026,
    color: "#47A00C",
    initials: "LC",
    image: "/images/badges/CISCO_DS.png",
  },
  {
    name: "Data Analytics Essentials",
    issuer: "CISCO",
    year: 2026,
    color: "#47A00C",
    initials: "LC",
    image: "/images/badges/CISCO_DA.png",
  },
  {
    name: "NASA Open Science Essentials Badge",
    issuer: "NASA",
    year: 2026,
    color: "#0B3D91",
    initials: "NASA",
    image: "/images/badges/NASA-2.png",
  },
  {
    name: "NASA Open Science 101 Badge",
    issuer: "NASA",
    year: 2026,
    color: "#0B3D91",
    initials: "NASA",
    image: "/images/badges/NASA-1.png",
  },
  // GSSoC (GirlScript Summer of Code) 2026
  {
    name: "First Steps",
    issuer: "GSSoc 2026",
    year: 2026,
    color: "#FF6B35",
    initials: "GS",
    image: "/images/badges/gssoc-badge-first_steps.png",
  },
  {
    name: "Profile Complete",
    issuer: "GSSoc 2026",
    year: 2026,
    color: "#FF6B35",
    initials: "GS",
    image: "/images/badges/gssoc-badge-profile_complete.png",
  },
  {
    name: "Discord Verified",
    issuer: "GSSoc 2026",
    year: 2026,
    color: "#FF6B35",
    initials: "GS",
    image: "/images/badges/gssoc-badge-discord_verified.png",
  },
  {
    name: "Point Scorer",
    issuer: "GSSoc 2026",
    year: 2026,
    color: "#FF6B35",
    initials: "GS",
    image: "/images/badges/gssoc-badge-point_scorer.png",
  },
  {
    name: "Role Contributor",
    issuer: "GSSoc 2026",
    year: 2026,
    color: "#FF6B35",
    initials: "GS",
    image: "/images/badges/gssoc-badge-role_contributor.png",
  },
  {
    name: "Bounty Hunter",
    issuer: "GSSoc 2026",
    year: 2026,
    color: "#FF6B35",
    initials: "GS",
    image: "/images/badges/gssoc-badge-bounty_hunter.png",
  },
  {
    name: "Bounty Master",
    issuer: "GSSoc 2026",
    year: 2026,
    color: "#FF6B35",
    initials: "GS",
    image: "/images/badges/gssoc-badge-bounty_master.png",
  },

  // LeetCode Badges

  {
    name: "LeetCode 100 Days Badge",
    issuer: "LeetCode",
    year: 2026,
    color: "#FFA116",
    initials: "LC",
    image: "/images/badges/Leetcode-100.png",
  },
  {
    name: "LeetCode 50 Days Badge",
    issuer: "LeetCode",
    year: 2026,
    color: "#FFA116",
    initials: "LC",
    image: "/images/badges/Leetcode-50_1080_1080.png",
  },
  {
    name: "Introduction to Pandas",
    issuer: "LeetCode",
    year: 2026,
    color: "#FFA116",
    initials: "LC",
    image: "/images/badges/Leetcode-Introduction_to_Pandas_Badge.png",
  },
  {
    name: "Study Plan: Quest for Data",
    issuer: "LeetCode",
    year: 2026,
    color: "#FFA116",
    initials: "LC",
    image: "/images/badges/Leetcode-Quest_Data_Large.png",
  },
  {
    name: "Top SQL 50",
    issuer: "LeetCode",
    year: 2026,
    color: "#FFA116",
    initials: "LC",
    image: "/images/badges/Leetcode-Top_SQL_50.png",
  },
];

export const quotes = [
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Simplicity is prerequisite for reliability.",
    author: "Edsger W. Dijkstra",
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
  },
];

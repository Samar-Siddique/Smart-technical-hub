export interface ITService {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  lessons: number;
  instructor: string;
  instructorImage?: string;
  level: string;
  category: string;
  objectives: string[];
  requirements: string[];
  curriculum: {
    module: string;
    topics: string[];
  }[];
}

export const itServicesData: ITService[] = [
  {
    id: "it1",
    title: "Full Stack Web Development",
    description: "Master modern web development from front-end to back-end. Learn HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, Nest.js, MongoDB, and PostgreSQL to build complete, production-ready web applications. This comprehensive program covers both client-side and server-side development with both SQL and NoSQL databases.",
    image: "/traning-images/35-Web-Development_01.jpg",
    price: 500,
    rating: 4.9,
    students: 3250,
    duration: "14-18 weeks",
    lessons: 140,
    instructor: "Muhammad Adil Nisar",
    instructorImage: "/Adil Nisar.png",
    level: "Beginner to Advanced",
    category: "Web Development",
    objectives: [
      "Master HTML5, CSS3, and modern JavaScript (ES6+) fundamentals",
      "Build responsive and interactive user interfaces with React.js",
      "Create server-side applications with Node.js and Express.js",
      "Build enterprise-grade applications with Nest.js framework",
      "Develop full-stack applications with Next.js framework",
      "Design and implement MongoDB (NoSQL) databases for web applications",
      "Work with PostgreSQL (SQL) for relational database management",
      "Deploy and host web applications on modern platforms",
      "Understand RESTful APIs and API integration",
      "Implement authentication and authorization systems"
    ],
    requirements: [
      "Basic computer literacy and familiarity with using a computer",
      "No prior programming experience required",
      "Access to a computer with internet connection",
      "Willingness to learn and practice coding regularly",
      "Text editor (VS Code recommended) and modern web browser"
    ],
    curriculum: [
      {
        module: "Module 1: Front-End Fundamentals - HTML & CSS",
        topics: [
          "Introduction to HTML5: Structure, semantic elements, and best practices",
          "HTML forms, inputs, and validation",
          "CSS3 fundamentals: Selectors, properties, and styling",
          "CSS Layout: Flexbox and Grid systems",
          "Responsive design with media queries",
          "CSS animations and transitions",
          "CSS preprocessors (SASS/SCSS) introduction",
          "Project: Building a responsive landing page"
        ]
      },
      {
        module: "Module 2: JavaScript Fundamentals",
        topics: [
          "JavaScript basics: Variables, data types, and operators",
          "Control flow: Conditionals, loops, and functions",
          "ES6+ features: Arrow functions, destructuring, spread operator",
          "Arrays and objects manipulation",
          "DOM manipulation and event handling",
          "Asynchronous JavaScript: Promises and async/await",
          "Fetch API and working with APIs",
          "Project: Interactive web application with JavaScript"
        ]
      },
      {
        module: "Module 3: React.js - Front-End Framework",
        topics: [
          "Introduction to React: Components, JSX, and Virtual DOM",
          "React Hooks: useState, useEffect, useContext, and custom hooks",
          "Component lifecycle and state management",
          "Props, prop drilling, and component composition",
          "React Router for navigation and routing",
          "Forms handling and validation in React",
          "Context API for global state management",
          "Project: Building a complete React application"
        ]
      },
      {
        module: "Module 4: Next.js - Production-Ready React Framework",
        topics: [
          "Next.js introduction: Server-side rendering and static generation",
          "File-based routing system",
          "API routes in Next.js",
          "Data fetching: getServerSideProps, getStaticProps, and getStaticPaths",
          "Image optimization and performance",
          "Deployment with Vercel and other platforms",
          "Next.js 13+ App Router and Server Components",
          "Project: Building a production-ready Next.js application"
        ]
      },
      {
        module: "Module 5: Back-End Fundamentals - Node.js",
        topics: [
          "Introduction to Node.js and npm",
          "Node.js modules and file system operations",
          "Asynchronous programming in Node.js",
          "Working with streams and buffers",
          "Creating HTTP servers with Node.js",
          "Environment variables and configuration",
          "Error handling and debugging",
          "Project: Building a Node.js server application"
        ]
      },
      {
        module: "Module 6: Express.js - Web Application Framework",
        topics: [
          "Introduction to Express.js and middleware",
          "Routing: GET, POST, PUT, DELETE requests",
          "Request and response handling",
          "Middleware: Custom middleware, error handling, and third-party",
          "Template engines and views",
          "File uploads and handling",
          "Authentication and session management",
          "Project: Building RESTful APIs with Express.js"
        ]
      },
      {
        module: "Module 7: Nest.js - Enterprise Node.js Framework",
        topics: [
          "Introduction to Nest.js and its architecture",
          "TypeScript fundamentals for Nest.js",
          "Controllers, services, and dependency injection",
          "Modules and application structure",
          "Decorators and metadata",
          "Request handling and validation with DTOs",
          "Exception filters and error handling",
          "Pipes, guards, and interceptors",
          "Database integration with TypeORM",
          "Authentication and authorization in Nest.js",
          "Testing Nest.js applications",
          "Project: Building enterprise-grade APIs with Nest.js"
        ]
      },
      {
        module: "Module 8: MongoDB - Database Management",
        topics: [
          "Introduction to NoSQL databases and MongoDB",
          "MongoDB installation and setup",
          "CRUD operations: Create, Read, Update, Delete",
          "MongoDB queries: Find, filter, sort, and aggregate",
          "Schema design and data modeling",
          "MongoDB Atlas (cloud database) setup",
          "Mongoose ODM: Models, schemas, and validation",
          "Project: Building a database-driven application"
        ]
      },
      {
        module: "Module 9: PostgreSQL - Relational Database",
        topics: [
          "Introduction to SQL and relational databases",
          "PostgreSQL installation and setup",
          "SQL fundamentals: SELECT, INSERT, UPDATE, DELETE",
          "Table creation and schema design",
          "Primary keys, foreign keys, and relationships",
          "SQL joins: INNER, LEFT, RIGHT, FULL OUTER",
          "Aggregation functions and GROUP BY",
          "Indexes and query optimization",
          "Transactions and ACID properties",
          "PostgreSQL with Node.js using pg library",
          "Project: Building a relational database application"
        ]
      },
      {
        module: "Module 10: Full-Stack Integration",
        topics: [
          "Connecting React/Next.js front-end with Express.js back-end",
          "RESTful API design and implementation",
          "CORS configuration and security best practices",
          "JWT (JSON Web Tokens) authentication",
          "User authentication and authorization flow",
          "File upload and storage solutions",
          "Error handling across the stack",
          "Project: Complete full-stack application with authentication"
        ]
      },
      {
        module: "Module 11: Advanced Front-End Topics",
        topics: [
          "State management with Redux or Zustand",
          "React performance optimization techniques",
          "Testing React applications with Jest and React Testing Library",
          "TypeScript introduction for React",
          "CSS-in-JS solutions (Styled Components, Tailwind CSS)",
          "Progressive Web Apps (PWA) concepts",
          "Web accessibility (a11y) best practices",
          "Project: Advanced React application with state management"
        ]
      },
      {
        module: "Module 12: Advanced Back-End Topics",
        topics: [
          "RESTful API best practices and design patterns",
          "GraphQL introduction and implementation",
          "WebSocket and real-time communication",
          "Caching strategies: Redis and in-memory caching",
          "File storage: Local, cloud storage (AWS S3, Cloudinary)",
          "Email services integration (Nodemailer, SendGrid)",
          "Payment gateway integration",
          "Project: Advanced back-end with real-time features"
        ]
      },
      {
        module: "Module 13: Database Advanced Concepts",
        topics: [
          "MongoDB advanced queries and aggregation pipelines",
          "Database indexing and performance optimization",
          "Relationships: Embedding vs referencing",
          "Data validation and sanitization",
          "Database backup and recovery strategies",
          "MongoDB transactions",
          "Working with multiple databases",
          "Project: Optimized database design and queries"
        ]
      },
      {
        module: "Module 14: Deployment & DevOps",
        topics: [
          "Version control with Git and GitHub",
          "CI/CD pipelines introduction",
          "Deploying front-end: Vercel, Netlify, GitHub Pages",
          "Deploying back-end: Heroku, Railway, DigitalOcean",
          "Environment configuration for production",
          "Domain setup and SSL certificates",
          "Monitoring and logging",
          "Project: Deploying a full-stack application"
        ]
      },
      {
        module: "Module 15: Security & Best Practices",
        topics: [
          "Web security fundamentals: XSS, CSRF, SQL injection",
          "Authentication and authorization best practices",
          "Password hashing and encryption",
          "API security and rate limiting",
          "Input validation and sanitization",
          "HTTPS and secure communication",
          "Security headers and CORS policies",
          "Project: Securing a web application"
        ]
      },
      {
        module: "Module 16: Capstone Project",
        topics: [
          "Project planning and architecture design",
          "Building a complete full-stack web application",
          "Front-end development: React/Next.js implementation",
          "Back-end development: Node.js/Express.js API",
          "Database design and MongoDB implementation",
          "Authentication and user management",
          "Testing and debugging",
          "Deployment and presentation of final project"
        ]
      }
    ]
  },
  {
    id: "it2",
    title: "Basic to Advanced Networking (CCNA Level Introduction)",
    description: "A comprehensive journey into the world of computer networking. From fundamental concepts of LAN, WAN, and TCP/IP to advanced switching, routing protocols, and network security. Designed to build a strong foundation for practical networking and CCNA certification preparation.",
    image: "/IT-services-training/Basic to Advanced Networking.jpeg",
    price: 500,
    rating: 4.8,
    students: 1200,
    duration: "2 weeks",
    lessons: 8,
    instructor: "Senior Network Engineer",
    level: "Beginner to Intermediate",
    category: "Networking",
    objectives: [
      "Understand fundamental networking concepts (OSI, TCP/IP)",
      "Configure and manage network devices (Routers, Switches)",
      "Master IP addressing and subnetting (IPv4 & IPv6)",
      "Configure static and dynamic routing protocols",
      "Implement VLANs and basic network security",
      "Troubleshoot common network issues using CLI tools",
      "Gain practical hands-on experience with network simulation",
      "Prepare for CCNA certification path"
    ],
    requirements: [
      "Basic computer literacy",
      "Interest in computer networks and infrastructure",
      "No prior networking knowledge required"
    ],
    curriculum: [
      {
        module: "Week 1 - Day 1: Networking Fundamentals",
        topics: [
          "Introduction to networking: LAN, WAN, MAN",
          "OSI and TCP/IP models",
          "Network topologies and protocols"
        ]
      },
      {
        module: "Week 1 - Day 2: Network Devices & Cabling",
        topics: [
          "Routers, switches, hubs, and their roles",
          "Types of cables (UTP, fiber, coaxial)",
          "Physical and logical network design"
        ]
      },
      {
        module: "Week 1 - Day 3: IP Addressing & Subnetting",
        topics: [
          "IPv4 and IPv6 addressing",
          "Subnetting basics and subnet mask",
          "Assigning IP addresses and subnet planning"
        ]
      },
      {
        module: "Week 1 - Day 4: Network Access & Switching",
        topics: [
          "Ethernet basics",
          "Switch operation and VLANs",
          "Frame forwarding and MAC address tables"
        ]
      },
      {
        module: "Week 2 - Day 5: Routing Concepts",
        topics: [
          "Static and dynamic routing",
          "Introduction to routing protocols (RIP, OSPF)",
          "Configuring routers for basic connectivity"
        ]
      },
      {
        module: "Week 2 - Day 6: Advanced Switching & Security",
        topics: [
          "VLAN configuration and management",
          "Access Control Lists (ACLs)",
          "Basic network security principles"
        ]
      },
      {
        module: "Week 2 - Day 7: Network Services & Troubleshooting",
        topics: [
          "DHCP, DNS, and NAT configuration",
          "Troubleshooting network issues",
          "Using CLI and troubleshooting tools"
        ]
      },
      {
        module: "Week 2 - Day 8: Practical Assessment & Certification Guidance",
        topics: [
          "Building and configuring a small network",
          "Troubleshooting real-world scenarios",
          "Review of key concepts and guidance on CCNA certification"
        ]
      }
    ]
  },
  {
    id: "it3",
    title: "Cloud Computing Fundamentals (AWS / Azure)",
    description: "Launch your cloud career with this comprehensive introduction to AWS and Azure. Master core cloud concepts (IaaS, PaaS, SaaS), global infrastructure, and essential services like Compute, Storage, and Networking. Gain hands-on experience by deploying your first web application on the cloud.",
    image: "/IT-services-training/Cloud Computing Fundamentals.jpeg",
    price: 500,
    rating: 4.9,
    students: 950,
    duration: "2 weeks",
    lessons: 8,
    instructor: "Cloud Solutions Architect",
    level: "Beginner to Intermediate",
    category: "Cloud Computing",
    objectives: [
      "Understand Cloud Service Models (IaaS, PaaS, SaaS)",
      "Navigate AWS Console & Azure Portal confidently",
      "Deploy and manage Virtual Machines (EC2 / Azure VM)",
      "Manage Cloud Storage buckets and blobs (S3 / Blob Storage)",
      "Configure Cloud Networking (VPC / VNet)",
      "Implement Identity & Access Management (IAM) policies",
      "Monitor cloud resources and manage costs",
      "Deploy a live web application on the cloud"
    ],
    requirements: [
      "Basic computer literacy",
      "Stable internet connection for accessing cloud consoles",
      "No prior cloud experience required"
    ],
    curriculum: [
      {
        module: "Week 1 - Module 1: Introduction to Cloud Computing",
        topics: [
          "What is cloud computing? Cloud deployment types (Public, Private, Hybrid)",
          "Cloud service models (IaaS, PaaS, SaaS)",
          "Introduction to AWS & Azure",
          "Setting up free-tier accounts and dashboard walkthrough"
        ]
      },
      {
        module: "Week 1 - Module 2: Global Infrastructure",
        topics: [
          "Regions, Availability Zones & Edge locations",
          "Data Centers architecture",
          "Shared responsibility model and Cloud security basics",
          "Hands-on: Explore AWS/Azure dashboard & services"
        ]
      },
      {
        module: "Week 1 - Module 3: Virtual Servers (Compute Services)",
        topics: [
          "AWS EC2 basics & Azure Virtual Machines",
          "Instance types & pricing models",
          "Launching a virtual server, SSH/RDP connection",
          "Hands-on: Create & manage a cloud VM"
        ]
      },
      {
        module: "Week 1 - Module 4: Cloud Storage Fundamentals",
        topics: [
          "AWS S3 buckets & Azure Blob Storage basics",
          "File storage vs object storage",
          "Storage classes & pricing strategies",
          "Practical task: Create S3/Blob storage & upload files"
        ]
      },
      {
        module: "Week 2 - Module 5: Networking in Cloud (VPC / VNets)",
        topics: [
          "Introduction to Virtual Private Cloud (AWS VPC) & Azure VNet",
          "Subnets, route tables, security groups",
          "Public vs private IPs",
          "Hands-on: Create a VPC/VNet architecture"
        ]
      },
      {
        module: "Week 2 - Module 6: Identity, Users & Permissions (IAM)",
        topics: [
          "Creating users, groups & roles in IAM",
          "Azure Active Directory basics",
          "MFA (Multi-factor authentication) setup",
          "Hands-on: Create IAM users and assign policies"
        ]
      },
      {
        module: "Week 2 - Module 7: Cloud Monitoring & Billing",
        topics: [
          "AWS CloudWatch / Azure Monitor basics",
          "Setting up alerts & logs",
          "Cost management dashboard & budget planning",
          "Resource groups & tagging strategies"
        ]
      },
      {
        module: "Week 2 - Module 8: Final Project + Deployment",
        topics: [
          "Deploy a simple web application on cloud",
          "Connect compute + storage + networking components",
          "Apply IAM rules for security",
          "Final evaluation & Certificate distribution"
        ]
      }
    ]
  },
  {
    id: "it4",
    title: "IT Support & Helpdesk Technician Training",
    description: "Start your IT career with this practical helpdesk technician training. Learn to troubleshoot hardware, software, and network issues, manage user accounts, use ticketing systems like Jira/Zendesk, and provide professional remote support. Perfect for landing your first job in IT.",
    image: "/IT-services-training/IT Support & Helpdesk Technician Training.jpeg",
    price: 500,
    rating: 4.7,
    students: 850,
    duration: "2 weeks",
    lessons: 8,
    instructor: "Senior IT Support Specialist",
    level: "Beginner to Intermediate",
    category: "IT Support",
    objectives: [
      "Understand the roles and responsibilities of IT Support (L1/L2/L3)",
      "Troubleshoot computer hardware and Windows OS issues",
      "Manage software installation, updates, and compatibility",
      "Configure basic networking (IP, DHCP, Wi-Fi) for users",
      "Manage email accounts and user access (Active Directory/IAM)",
      "Master ticketing systems (Jira, Zendesk) and remote tools",
      "Perform backups and data recovery operations",
      "Develop professional communication and soft skills"
    ],
    requirements: [
      "Basic computer literacy",
      "Problem-solving mindset",
      "Access to a Windows computer for practice"
    ],
    curriculum: [
      {
        module: "Week 1 - Lecture 1: Introduction to IT Support",
        topics: [
          "What is IT Support? Levels of support (L1, L2, L3)",
          "Responsibilities of a Helpdesk Technician",
          "Soft skills: Communication & problem-solving",
          "IT support tools overview"
        ]
      },
      {
        module: "Week 1 - Lecture 2: Computer Systems & Hardware",
        topics: [
          "Computer parts (CPU, RAM, SSD, motherboard)",
          "Common hardware issues & device drivers",
          "Troubleshooting hardware failures (basic)"
        ]
      },
      {
        module: "Week 1 - Lecture 3: Operating System Support",
        topics: [
          "Windows OS environment & User accounts",
          "Control Panel, Settings, System updates & patches",
          "Troubleshooting common OS errors"
        ]
      },
      {
        module: "Week 1 - Lecture 4: Software Installation & Troubleshooting",
        topics: [
          "Installing & uninstalling software, License types",
          "Resolving crashes, slow apps, and compatibility issues",
          "Tools for diagnostics"
        ]
      },
      {
        module: "Week 2 - Lecture 5: Networking Basics for Helpdesk",
        topics: [
          "LAN, WAN, Wi-Fi, Routers, switches, access points",
          "IP addressing, DHCP & checking connectivity",
          "Troubleshooting common network issues"
        ]
      },
      {
        module: "Week 2 - Lecture 6: Email, Accounts & User Support",
        topics: [
          "Creating/managing email accounts (Outlook/Gmail)",
          "Password resets & Account lockout troubleshooting",
          "User identity & access management (basic IAM)"
        ]
      },
      {
        module: "Week 2 - Lecture 7: Helpdesk Tools & Remote Support",
        topics: [
          "Ticketing systems (Jira, Zendesk, Freshdesk)",
          "Creating & updating support tickets",
          "Remote support tools (AnyDesk, TeamViewer)",
          "Documentation & Professional communication"
        ]
      },
      {
        module: "Week 2 - Lecture 8: Backup, Recovery & Final Assessment",
        topics: [
          "Types of backups (full, incremental, cloud)",
          "Data recovery methods & File permissions",
          "Final practical test: Diagnose issues, Create ticket, Remote troubleshooting",
          "Certificate & career guidance"
        ]
      }
    ]
  },
  {
    id: "it5",
    title: "Database Management (SQL Fundamentals)",
    description: "Master the language of data. Learn to design, create, and manage relational databases using SQL (MySQL). From basic CRUD operations to advanced joins, aggregations, and subqueries. Essential skill for data analysts and developers.",
    image: "/IT-services-training/Database Management .jpeg",
    price: 500,
    rating: 4.8,
    students: 750,
    duration: "2 weeks",
    lessons: 8,
    instructor: "Senior Database Administrator",
    level: "Beginner to Intermediate",
    category: "Database Management",
    objectives: [
      "Create, manage, and query relational databases",
      "Write professional SQL queries for data retrieval",
      "Understand database schema, tables, and relationships",
      "Perform complex operations using JOINs and Subqueries",
      "Analyze data using Aggregations and Grouping",
      "Build small database projects using MySQL"
    ],
    requirements: [
      "Basic computer literacy",
      "No prior coding experience required",
      "Laptop for installing MySQL / XAMPP"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Databases",
        topics: [
          "Understanding Databases & SQL: Relational vs Non-relational",
          "Popular systems: MySQL, SQL Server, Oracle, PostgreSQL",
          "Installing MySQL / XAMPP & Introduction to Workbench",
          "Understanding schema, tables, rows, columns"
        ]
      },
      {
        module: "Module 2: SQL Basics – CRUD Operations",
        topics: [
          "Creating & Managing Tables: Primary Keys, Auto Increment",
          "Data Types in SQL",
          "Insert, Update, Delete & Retrieve Data (CRUD)",
          "Filtering data with WHERE clause"
        ]
      },
      {
        module: "Module 3: SQL Intermediate Concepts",
        topics: [
          "Data Filtering & Sorting: Operators, LIKE, BETWEEN, IN",
          "Ordering Results (ORDER BY) and Limiting (LIMIT)",
          "SQL Joins: Inner, Left, Right Joins",
          "Understanding Relationships & Foreign Keys"
        ]
      },
      {
        module: "Module 4: Advanced SQL",
        topics: [
          "Aggregations: COUNT, SUM, AVG, MIN, MAX",
          "Grouping Data: GROUP BY and HAVING clause",
          "Subqueries & Views: Single-row vs Multi-row",
          "Mini project: Build a small database with queries"
        ]
      }
    ]
  },
  {
    id: "it6",
    title: "Software Troubleshooting & System Management Training",
    description: "Become a system expert. Learn to diagnose and resolve software issues, optimize system performance, manage installations, and secure computing environments. A practical guide to maintaining healthy and efficient systems.",
    image: "/IT-services-training/Software Troubleshooting.jpeg",
    price: 500,
    rating: 4.6,
    students: 600,
    duration: "2 weeks",
    lessons: 8,
    instructor: "System Administrator",
    level: "Beginner to Intermediate",
    category: "System Management",
    objectives: [
      "Diagnose common software issues",
      "Manage system performance & optimize speed",
      "Perform safe installations & configurations",
      "Troubleshoot network-based software errors",
      "Use professional system management tools"
    ],
    requirements: [
      "Basic computer literacy",
      "Access to a computer (Windows/Mac)"
    ],
    curriculum: [
      {
        module: "Module 1: System Basics & Software Environment",
        topics: [
          "Introduction to System Components: OS overview (Windows/Mac/Linux)",
          "Application vs System software, Drivers, Firmware",
          "Installation & Configuration: Standard errors & fixes",
          "License types & System configuration tools"
        ]
      },
      {
        module: "Module 2: Troubleshooting Essentials",
        topics: [
          "Common Software Issues: Freezing, Crashes, Missing DLLs",
          "Printer & Software connectivity issues",
          "Antivirus, Malware & System Security Fixes",
          "Windows Defender tools & Safe Mode troubleshooting"
        ]
      },
      {
        module: "Module 3: System Performance Management",
        topics: [
          "System Optimization: Disk cleanup, Task Manager analysis",
          "Startup/program optimization, Cache clearing",
          "Backup, Recovery & Restore Operations",
          "Creating restore points & Windows Recovery Environment"
        ]
      },
      {
        module: "Module 4: Advanced System Management",
        topics: [
          "Network-Based Software Issues: DNS, IP, Firewall",
          "Browser errors & Remote connection app troubleshooting",
          "System Management Tools: MSConfig, Event Viewer, Disk Management",
          "Final practical project: Troubleshoot a full system scenario"
        ]
      }
    ]
  }
];


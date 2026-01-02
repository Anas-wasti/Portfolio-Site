import { BsLightningCharge } from "react-icons/bs";
import { CiMobile3 } from "react-icons/ci";
import {
  FaAws,
  FaBell,
  FaCarSide,
  FaCloud,
  FaCode,
  FaCogs,
  FaCoins,
  FaCreditCard,
  FaEnvelope,
  FaEquals,
  FaGraduationCap,
  FaKey,
  FaMoneyBillWave,
  FaNetworkWired,
  FaProjectDiagram,
  FaRegCircle,
  FaRobot,
  FaServer,
  FaShieldAlt,
  FaWallet,
} from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";
import { MdFunctions, MdWebhook } from "react-icons/md";
import {
  SiApachekafka,
  SiBitbucket,
  SiExpress,
  SiFirebase,
  SiFormik,
  SiGithub,
  SiGitlab,
  SiGooglecloud,
  SiHeroku,
  SiJavascript,
  SiJest,
  SiLangchain,
  SiMongodb,
  SiMui,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPaypal,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiRender,
  SiSendgrid,
  SiShadcnui,
  SiSocketdotio,
  SiSqlite,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTwilio,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export const skills2 = [
  {
    name: "TypeScript",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
  },
  {
    name: "Node.js",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
  },
  {
    name: "Apache Kafka",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq34P2Cba39bVvM93RTp98yET9wp8qJ2utJA&s",
  },
  {
    name: "gRPC",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFeyRF3MPwLc4iiLuF61ieNASz2B8WHiEp6Q&s",
  },
  {
    name: "BullMQ",
    img: "https://static.vecteezy.com/system/resources/thumbnails/005/073/360/small/bull-head-circle-logo-design-vector.jpg",
  },
  {
    name: "Redis",
    img: "https://icons.veryicon.com/png/o/miscellaneous/gwidc_1/redis.png",
  },
  {
    name: "Tile38",
    img: "https://raw.githubusercontent.com/tidwall/tile38/master/.github/images/logo-small.png",
  },
  {
    name: "Geofencing",
    img: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  },
  {
    name: "Webhooks",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVQtyw3YP4pW8owoHsGyCI2o8POL2m7Hf9NA&s",
  },
  {
    name: "WebSockets",
    img: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
  },
  {
    name: "Twilio",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Twilio-logo-red.svg",
  },
  {
    name: "AWS S3",
    img: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Amazon_S3_Logo.svg",
  },
  {
    name: "Microservices",
    img: "https://cdn-icons-png.flaticon.com/512/9291/9291322.png",
  },
  {
    name: "Next.js",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
  },
  {
    name: "MongoDB",
    img: "https://d2lgmzy8vjj79z.cloudfront.net/mongodb.svg",
  },
  {
    name: "PostgreSQL",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
  },
  {
    name: "Stripe",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7d4zmHcll3gghSf882H6SNHzE9vF_IW6bzQ&s",
  },
  {
    name: "Persona",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-ntVEQUPtQD6L5HygYiLN3WvJZizf9smFfw&s",
  },
  {
    name: "Cron Jobs",
    img: "https://cdn-icons-png.flaticon.com/512/2933/2933186.png",
  },
  {
    name: "Docker",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg",
  },
  {
    name: "CI/CD",
    img: "https://cdn-icons-png.flaticon.com/512/6062/6062646.png",
  },
  {
    name: "AI / ML",
    img: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
  },
];
// CareerTimeline file >>>
export const careerTimeline = [
  {
    role: "Full Stack Engineer",
    company: "Unanime Planet",
    duration: "Dec 2024 - Present",
    summary:
      "Led backend engineering for a large-scale ride-hailing platform, architecting real-time, event-driven microservices with Redpanda Kafka, gRPC, and Redis. Built a distributed WebSocket system enabling live driver–rider communication with sub-millisecond latency.",
    responsibilities: [
      "Led backend engineering for UPRides, a ride-hailing platform, with focus on system design, scalability, and real-time architecture",
      "Converted monolithic ride-hailing application into scalable microservices architecture, resolving bottlenecks in driver matching and location tracking",
      "Implemented event-based infrastructure using Redpanda Kafka, gRPC, BullMQ, and Redis for high-performance, low-latency operations",
      "Designed real-time geofencing with Tile38 and Pub/Sub socket service using ioredis, increasing driver matching speed by 250%",
      "Engineered distributed WebSocket service for reliable, low-latency real-time communication between drivers and riders",
      "Built dynamic driver heatmap system for identifying high-demand zones in real-time",
      "Containerized 7 independent microservices using Docker with CI/CD automation and Husky hooks",
      "Designed real-time analytics microservice tracking driver activity to determine dynamic subscription fees and generate comprehensive reports",
      "Integrated Stripe for secure pre-authorized payments using payment intents for ride confirmation and settlement",
      "Deployed AI-powered document verification pipeline using LangChain and Hugging Face, improving KYC efficiency by 500%",
    ],
    skills: [
      {
        name: "TypeScript",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
      },
      {
        name: "Node.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
      },
      {
        name: "Apache Kafka",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq34P2Cba39bVvM93RTp98yET9wp8qJ2utJA&s",
      },
      {
        name: "gRPC",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFeyRF3MPwLc4iiLuF61ieNASz2B8WHiEp6Q&s",
      },
      {
        name: "BullMQ",
        img: "https://static.vecteezy.com/system/resources/thumbnails/005/073/360/small/bull-head-circle-logo-design-vector.jpg",
      },
      {
        name: "Redis",
        img: "https://icons.veryicon.com/png/o/miscellaneous/gwidc_1/redis.png",
      },
      {
        name: "Tile38",
        img: "https://raw.githubusercontent.com/tidwall/tile38/master/.github/images/logo-small.png",
      },
      {
        name: "Geofencing",
        img: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
      },
      {
        name: "Webhooks",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVQtyw3YP4pW8owoHsGyCI2o8POL2m7Hf9NA&s",
      },
      {
        name: "WebSockets",
        img: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
      },
      {
        name: "Twilio",
        img: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Twilio-logo-red.svg",
      },
      {
        name: "AWS S3",
        img: "https://miro.medium.com/1*QEri1hIqY62hsA94e00oQA.png",
      },
      {
        name: "Microservices",
        img: "https://cdn-icons-png.flaticon.com/512/9291/9291322.png",
      },
      {
        name: "Next.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
      },
      {
        name: "MongoDB",
        img: "https://d2lgmzy8vjj79z.cloudfront.net/mongodb.svg",
      },
      {
        name: "PostgreSQL",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg",
      },
      {
        name: "Stripe",
        img: "https://cdn.prod.website-files.com/63ce9d04b1ff6e1c14514251/643039c1497e2596d78af94b_stripe-v2.svg",
      },
      {
        name: "Persona",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-ntVEQUPtQD6L5HygYiLN3WvJZizf9smFfw&s",
      },
      {
        name: "Cron Jobs",
        img: "https://cdn-icons-png.flaticon.com/512/2933/2933186.png",
      },
      {
        name: "Docker",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg",
      },
      {
        name: "CI/CD",
        img: "https://cdn-icons-png.flaticon.com/512/6062/6062646.png",
      },
      {
        name: "AI / ML",
        img: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
      },
    ],
  },

  {
    role: "Software Engineer",
    company: "DevNexus",
    duration: "May 2024 - Jan 2025",
    summary:
      "Developed Omooma healthcare platform and SYS POS offline e-commerce system. Architected dedicated authentication microservice with cross-domain cookie management, implemented offline-first architecture with PouchDB/IndexedDB, and optimized performance with RTQ and indexed search.",
    responsibilities: [
      "Developed Omooma healthcare platform with tracking tools for pregnancy, ovulation, and period calculators",
      "Built SYS POS, an offline-first e-commerce booking platform using PouchDB and IndexedDB for local data storage and synchronization",
      "Architected dedicated authentication microservice with JWT tokens and cross-domain authentication using secure cookies for seamless SSO across Omooma subdomains",
      "Implemented offline-first architecture with PouchDB for data persistence and IndexedDB for high-performance local storage and caching",
      "Integrated Shopify APIs to browse and display products on Omooma platform with seamless product catalog integration",
      "Integrated Strapi CMS APIs to browse and display courses on Omooma platform, enabling dynamic content management",
      "Optimized search performance with pagination and database indexing, reducing query times significantly",
      "Integrated React Hook Form with Formik for robust client-side form validation and enhanced user experience",
      "Implemented RTQ (React Query) for efficient API state management, reducing unnecessary API calls and improving application speed by 60%",
      "Improved SEO rankings with dynamic meta tags, Open Graph, Twitter Cards, and JSON-LD schema markup",
      "Implemented i18n-next for multilingual support, enabling seamless user experience across multiple languages",
    ],
    skills: [
      {
        name: "Next.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
      },
      {
        name: "React.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      },
      {
        name: "TypeScript",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
      },
      {
        name: "Redis",
        img: "https://cdn-icons-png.flaticon.com/512/919/919836.png",
      },
      {
        name: "PouchDB",
        img: "https://pouchdb.com/static/img/studymd.png",
      },
      {
        name: "IndexedDB",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE1yepU0gv32cLDX9DTa_3T3v4RKGy3pxZpw&s",
      },
      {
        name: "JWT",
        img: "https://jwt.io/img/pic_logo.svg",
      },
      {
        name: "Cookies",
        img: "https://cdn-icons-png.flaticon.com/512/2910/2910762.png",
      },
      {
        name: "Authentication",
        img: "https://cdn-icons-png.flaticon.com/512/1828/1828465.png",
      },
      {
        name: "Strapi",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSom3owrxuImGomgYNaeQkg4TXoJsMUsClwA&s",
      },
      {
        name: "Shopify",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyXcEHZI76M9cTd4Ut52kGxllLpfiyLu68Sw&s",
      },
    ],
  },

  {
    role: "Full Stack Developer",
    company: "Anderson Corporation",
    duration: "Jul 2023 - May 2024",
    summary:
      "Developed end-to-end platform for bookings of doors and windows with 3D live view. Worked with team of 20 developers, built RESTful APIs, and utilized RabbitMQ for high-volume real-time requests.",
    responsibilities: [
      "Developed end-to-end solution for booking doors and windows with 3D live view feature",
      "Worked on backend and frontend with team of 20 developers in a collaborative environment",
      "Built RESTful APIs with strong error-handling measures in the backend infrastructure",
      "Utilized RabbitMQ to handle high volumes of real-time user requests efficiently",
      "Implemented CI/CD pipelines to enhance development workflow and deployment speed",
      "Ensured scalable architecture to support platform growth and user demand",
    ],
    skills: [
      {
        name: "React.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      },
      {
        name: "Node.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
      },
      {
        name: "TypeScript",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg",
      },
      {
        name: "MongoDB",
        img: "https://d2lgmzy8vjj79z.cloudfront.net/mongodb.svg",
      },
      {
        name: "Redux",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/49/Redux.png",
      },
      {
        name: "SendGrid",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmgp-3RTf3OIY1dy5aJ-MOte_AYW80UnWiXw&s",
      },
      {
        name: "RabbitMQ",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8mJszsyVmqZyBgG5uGayWawB992p4KfLTZg&s",
      },
      {
        name: "Stripe",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYMSyvRmX6EjYjR9Q4vXAo9WbURuag0X8Q2g&s",
      },
    ],
  },

  {
    role: "MERN Stack Developer",
    company: "NextHome",
    duration: "Feb 2022 - Jun 2023",
    summary:
      "Developed ASAANHOME platform for real estate firm with team of four developers. Integrated SendGrid for email communication and Google Translate API for multi-language support.",
    responsibilities: [
      "Developed ASAANHOME platform for real estate firm to manage bookings and property listings",
      "Worked with team of four developers in collaborative development environment",
      "Integrated SendGrid for automated email communication and notifications",
      "Implemented Google Translate API for multi-language support across the platform",
      "Built complete booking management system for real estate operations",
      "Ensured seamless user experience and reliable platform performance",
    ],
    skills: [
      {
        name: "React.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      },
      {
        name: "Node.js",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
      },
      {
        name: "JavaScript",
        img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
      },
      {
        name: "MongoDB",
        img: "https://d2lgmzy8vjj79z.cloudfront.net/mongodb.svg",
      },
      {
        name: "EC2",
        img: "https://cdn-icons-png.flaticon.com/512/919/919832.png",
      },
      {
        name: "CI/CD",
        img: "https://cdn-icons-png.flaticon.com/512/6062/6062646.png",
      },
      {
        name: "S3",
        img: "https://freepngdesign.com/content/uploads/images/t_p-910-3-aws-solidarnosc-logo-png-transparent-logo-478709318542.png",
      },
      {
        name: "Context API",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjM0S4aJrScSVZBqYQzjsOlTIXzg53Xd0_0w&s",
      },
    ],
  },
];

// CorsValues file >>>
export const technologies = [
  {
    name: "React.js",
    icon: <SiReact size={40} className="text-sky-500 shadow shadow-2xl" />,
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "React Native",
    icon: <SiReact size={40} className="text-sky-500 shadow shadow-2xl" />,
  },
  {
    name: "React Native Web",
    icon: <SiReact size={40} className="text-cyan-500 shadow shadow-2xl" />,
  },
  {
    name: "TypeScript",
    icon: (
      <SiTypescript size={40} className="text-blue-600 shadow shadow-2xl" />
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <SiJavascript size={40} className="text-yellow-400 shadow shadow-2xl" />
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <SiTailwindcss size={40} className="text-sky-400 shadow shadow-2xl" />
    ),
  },
  {
    name: "Redux",
    icon: <SiRedux size={40} className="text-purple-600 shadow shadow-2xl" />,
  },
  {
    name: "Socket.IO",
    icon: <SiSocketdotio size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "React Query",
    icon: <SiReactquery size={40} className="text-red-500 shadow shadow-2xl" />,
  },
  {
    name: "Shadcn UI",
    icon: <SiShadcnui size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "Material UI",
    icon: <SiMui size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "Formik",
    icon: <SiFormik size={40} className="text-indigo-600 shadow shadow-2xl" />,
  },
  {
    name: "Context API",
    icon: <SiReact size={40} className="text-pink-600 shadow shadow-2xl" />,
  },
  {
    name: "Zustand",
    icon: <SiReact size={40} className="text-black shadow shadow-2xl" />,
  },
];

// backend
export const backend = [
  {
    name: "Node.js",
    icon: <SiNodedotjs size={40} className="text-green-500" />,
  },
  {
    name: "Express.js",
    icon: <SiExpress size={40} className="text-gray-700" />,
  },
  { name: "Python", icon: <SiPython size={40} className="text-yellow-500" /> },
  { name: "NestJS", icon: <SiNestjs size={40} className="text-red-500" /> },
  {
    name: "Apache Kafka",
    icon: <SiApachekafka size={40} className="text-black" />,
  },
  {
    name: "RabbitMQ",
    icon: <SiRabbitmq size={40} className="text-orange-500" />,
  },
  {
    name: "BullMQ",
    icon: <FaNetworkWired size={40} className="text-purple-500" />,
  },
  {
    name: "gRPC",
    icon: <FaProjectDiagram size={40} className="text-blue-500" />,
  },
  {
    name: "Geofencing",
    icon: <FaNetworkWired size={40} className="text-teal-500" />,
  },
  {
    name: "Microservices",
    icon: <FaNetworkWired size={40} className="text-indigo-500" />,
  },
  { name: "Redis", icon: <SiRedis size={40} className="text-red-600" /> },
  { name: "SQLite", icon: <SiSqlite size={40} className="text-blue-600" /> },
  { name: "MongoDB", icon: <SiMongodb size={40} className="text-green-600" /> },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql size={40} className="text-blue-700" />,
  },
  {
    name: "Socket.IO",
    icon: <SiSocketdotio size={40} className="text-black" />,
  },
  {
    name: "Supabase",
    icon: <SiSupabase size={40} className="text-emerald-500" />,
  },
  {
    name: "Authentication",
    icon: <FaKey size={40} className="text-yellow-600" />,
  },
  {
    name: "Authorization",
    icon: <FaShieldAlt size={40} className="text-green-700" />,
  },
  { name: "OAuth", icon: <FaKey size={40} className="text-blue-500" /> },
  {
    name: "Auth0",
    icon: <FaShieldAlt size={40} className="text-orange-600" />,
  },
  {
    name: "Firebase",
    icon: <SiFirebase size={40} className="text-yellow-500" />,
  },
  {
    name: "Webhooks",
    icon: <MdWebhook size={40} className="text-purple-600" />,
  },
];

// AI/ML skills
export const ai = [
  {
    name: "OpenAI",
    icon: <SiOpenai size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "LangChain",
    icon: (
      <SiLangchain size={40} className="text-green-500 shadow shadow-2xl" />
    ),
  },
  {
    name: "LangGraph",
    icon: (
      <FaProjectDiagram
        size={40}
        className="text-yellow-500 shadow shadow-2xl"
      />
    ),
  },
  {
    name: "Gen AI",
    icon: <FaRobot size={40} className="text-red-500 shadow shadow-2xl" />,
  },
];
// Cloud Platforms
export const cloudPlatforms = [
  {
    name: "AWS",
    icon: <FaAws size={40} className="text-orange-500 shadow shadow-2xl" />,
  },
  {
    name: "Vercel",
    icon: <SiVercel size={40} className="text-gray-800 shadow shadow-2xl" />,
  },
  {
    name: "Render",
    icon: <SiRender size={40} className="text-indigo-500 shadow shadow-2xl" />,
  },
  {
    name: "S3",
    icon: <FaCloud size={40} className="text-blue-500 shadow shadow-2xl" />,
  },
  {
    name: "CI/CD",
    icon: <FaCogs size={40} className="text-green-500 shadow shadow-2xl" />,
  },
  {
    name: "EC2",
    icon: <FaServer size={40} className="text-red-500 shadow shadow-2xl" />,
  },
  {
    name: "AWS Lambda",
    icon: <FaAws size={40} className="text-purple-500 shadow shadow-2xl" />,
  },
  {
    name: "GCP",
    icon: <SiGooglecloud size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "Heroku",
    icon: <SiHeroku size={40} className="text-purple-700 shadow shadow-2xl" />,
  },
];

// Git Platforms
export const gitPlatforms = [
  {
    name: "Github",
    icon: <SiGithub size={40} className="text-gray-800 shadow shadow-2xl" />,
  },
  {
    name: "GitLab",
    icon: <SiGitlab size={40} className="text-orange-600 shadow shadow-2xl" />,
  },
  {
    name: "BitBucket",
    icon: <SiBitbucket size={40} className="text-blue-600 shadow shadow-2xl" />,
  },
];

// Payment Gateways
export const paymentGateways = [
  {
    name: "Stripe",
    icon: <FaCoins size={40} className="text-pink-500 shadow shadow-2xl" />,
  },
  {
    name: "PayPal",
    icon: <SiPaypal size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "Moyassar",
    icon: (
      <FaMoneyBillWave size={40} className="text-green-500 shadow shadow-2xl" />
    ),
  },
];

// Communication
export const communication = [
  {
    name: "Twilio",
    icon: <SiTwilio size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "One Signal",
    icon: <FaBell size={40} className="text-red-500 shadow shadow-2xl" />,
  },
  {
    name: "FCM",
    icon: <SiFirebase size={40} className="text-black shadow shadow-2xl" />,
  },
  {
    name: "Nodemailer",
    icon: (
      <FaEnvelope size={40} className="text-purple-500 shadow shadow-2xl" />
    ),
  },
  {
    name: "SendGrid",
    icon: <SiSendgrid size={40} className="text-sky-400 shadow shadow-2xl" />,
  },
];

// Testing
export const test = [
  {
    name: "Jest",
    icon: <SiJest size={40} className="text-black shadow shadow-2xl" />,
  },
];

// Core file >>>
export const cards = [
  {
    title: "Full Stack Engineering",
    icon: <FaCode size={30} />,
    experience: "4+ Years",
    description:
      "Build production-ready applications with React, Next.js, Node.js, and modern TypeScript across healthcare, e-commerce, and ride-hailingn platforms.",
    points: [
      "React • Next.js • TypeScript",
      "Node.js • Express • NestJS",
      "MongoDB • PostgreSQL • Redis",
      "Stripe • Auth • Payment Integration",
    ],
  },
  {
    title: "Mobile Engineering",
    icon: <CiMobile3 size={30} />,
    experience: "Cross-Platform",
    description:
      "High‑quality cross‑platform mobile apps with React Native, ensuring consistent user experience across iOS and Android.",
    points: [
      "React Native • RN Web",
      "Native Modules • Performance",
      "State Management • Navigation",
      "App Store Deployment",
    ],
  },
  {
    title: "Microservices & Real-Time Systems",
    icon: <BsLightningCharge size={30} />,
    experience: "250% Faster",
    description:
      "Architect scalable event-driven systems with Kafka, gRPC, and WebSockets for sub-millisecond real-time communication.",
    points: [
      "Apache Kafka • gRPC • BullMQ",
      "WebSockets • Redis • Tile38",
      "Event-Driven Architecture",
      "Microservices • Docker • CI/CD",
    ],
  },
  {
    title: "Ride Hailing",
    icon: <FaCarSide size={30} />,
    experience: "Large Scale",
    description:
      "Led backend engineering for large-scale ride-hailing platform with real-time driver-rider matching and location tracking.",
    points: [
      "Real-time Geofencing (Tile38)",
      "Driver Matching (250% Faster)",
      "WebSocket Communication",
      "Dynamic Pricing & Heatmaps",
    ],
  },
  {
    title: "Mentorship",
    icon: <FaGraduationCap size={30} />,
    experience: "40+ Mentees",
    description:
      "Guide aspiring developers from beginner to job-ready professionals, helping them understand market standards and best practices.",
    points: [
      "Technical Mentorship",
      "Career Guidance",
      "Code Reviews",
      "Project Portfolio Development",
    ],
  },
  {
    title: "Hackathons",
    icon: <GiTrophyCup size={30} />,
    experience: "Winner",
    description:
      "Winner of multiple hackathons, building innovative solutions for financial tracking and social media optimization using AI/ML.",
    points: [
      "Smart Money Tracker (Fintech)",
      "AI Content Optimization",
      "LangChain • Hugging Face",
      "40% Engagement Boost",
    ],
  },
];

export const features = [
  {
    id: 1,
    icon: "⚡",
    title: "Real-Time Systems",
    desc: "Built sub-millisecond driver-rider communication systems using distributed WebSocket architecture. Implemented real-time geofencing with Tile38, increasing driver matching speed by 250%.",
    tags: ["WebSockets", "Tile38", "Redis"],
  },
  {
    id: 2,
    icon: "🏗️",
    title: "Microservices",
    desc: "Architected and deployed 7+ independent containerized microservices with Docker and CI/CD. Each service handles specific responsibilities, enabling horizontal scalability.",
    tags: ["Docker", "CI/CD", "Kafka"],
  },
  {
    id: 3,
    icon: "🔄",
    title: "Event-Driven",
    desc: "Implemented event-driven infrastructure using Kafka, gRPC, and BullMQ for high-throughput messaging. Supporting millions of events per day with horizontal scalability.",
    tags: ["Kafka", "gRPC", "BullMQ"],
  },
  {
    id: 4,
    icon: "📈",
    title: "Large-Scale",
    desc: "Built platforms handling millions of requests daily with efficient data processing and scaling strategies.",
    tags: ["Redis", "PostgreSQL", "MongoDB"],
  },
  {
    id: 5,
    icon: "🎯",
    title: "Smart Matching",
    desc: "Developed intelligent driver-rider matching algorithms to optimize wait time and route efficiency.",
    tags: ["AI/ML", "Redis", "WebSockets"],
  },
  {
    id: 6,
    icon: "⚙️",
    title: "Background Jobs",
    desc: "Implemented BullMQ for robust background processing of asynchronous tasks, ensuring high reliability.",
    tags: ["BullMQ", "Redis", "Node.js"],
  },
];

// RecentProjects file >>>
export const challenges = [
  {
    title: "Monolithic Architecture Performance Bottlenecks",
    problem:
      "Existing monolithic ride-hailing application couldn't handle concurrent user requests during peak hours, experiencing major bottlenecks in driver matching, location tracking, and secure ride journey operations. The system was degrading under load and couldn't scale horizontally.",
    solution:
      "Converted the entire monolithic application into a scalable, production-ready microservices architecture. Implemented 7 independent containerized microservices using Docker with full CI/CD automation and Husky hooks for commit-level validations. Each service handles specific responsibilities (authentication, ride management, payment processing, analytics, etc.), enabling horizontal scalability and eliminating performance bottlenecks",
  },
  {
    title: "Real-time Driver-Rider Matching at Scale",
    problem:
      "Need to match thousands of concurrent ride requests with drivers in real-time while maintaining sub-millisecond latency for optimal user experience. Traditional matching algorithms couldn't handle the scale and geographic distribution of drivers.",
    solution:
      "Implemented Tile38 for real-time geofencing where all active driver locations are continuously updated at set intervals. Developed a Pub/Sub socket service using ioredis with multi-instance deployment to broadcast live location updates with sub-millisecond latency. This architecture increased driver matching speed by 250% and supported millions of concurrent location updates with horizontal scalability",
  },
  {
    title: "Reliable Real-time Communication",
    problem:
      "Need for reliable, low-latency communication between drivers and riders for ride requests, acceptances, cancellations, and updates. Standard HTTP polling was inefficient and couldn't provide real-time experience.",
    solution:
      "Engineered a distributed WebSocket service with Redis pub/sub for reliable real-time communication. The system maintains sub-millisecond latency for critical ride operations, ensuring instant delivery of ride requests, driver acceptances, cancellations, and live location updates between drivers and riders",
  },
  {
    title: "Critical Background Job Management",
    problem:
      "Ride journeys were getting disrupted when drivers killed the application or switched devices. Critical ride operations (status updates, location tracking, payment processing, ride completion) needed to execute reliably in the background even if the app is closed or device is switched.",
    solution:
      "Implemented BullMQ for robust background job management with scheduled retries and automatic execution. Created job queues for ride status tracking, location updates, payment processing, and ride completion that execute at specific intervals. Even if a driver kills the app or switches devices, the BullMQ jobs continue executing, tracking the ride progress and taking appropriate actions automatically. This ensures zero ride disruptions and seamless user experience",
  },
  {
    title: "Dynamic Driver Heatmap System",
    problem:
      "Drivers needed a way to identify high-demand zones in real-time to increase their ride frequency and earnings. Without visibility into demand patterns, drivers were inefficiently distributed.",
    solution:
      "Developed a dynamic driver heatmap system that continuously analyzes ride requests and driver locations. The heatmap identifies high-demand zones in real-time and provides visual feedback to drivers, allowing them to position themselves strategically to increase ride frequency and optimize their earnings",
  },
  {
    title: "Scalable Payment Infrastructure",
    problem:
      "Traditional payment processing was unreliable during peak hours and lacked security for ride-hailing transactions. Needed secure, pre-authorized payment system for ride confirmations.",
    solution:
      "Integrated Stripe for secure, pre-authorized payments utilizing payment intents for ride confirmation and settlement. Implemented payment holds during ride booking, ensuring funds are available and only charged upon ride completion, contributing to a safer and more reliable payment flow",
  },
  {
    title: "Manual KYC Verification Bottleneck",
    problem:
      "Manual document verification for drivers, vehicles, and fleet owners was extremely time-consuming and inefficient, causing significant onboarding delays and poor user experience. The manual process couldn't scale with the growing user base.",
    solution:
      "Designed and deployed an AI-powered document verification pipeline using LangChain and Hugging Face to automate the entire KYC process. The system automatically verifies driver licenses, vehicle registration documents, insurance papers, and fleet ownership documents with high accuracy. This improved KYC efficiency by 500% and accelerated onboarding processes, reducing manual overhead significantly",
  },
  {
    title: "Dynamic Subscription Fee Management",
    problem:
      "The platform needed a fair subscription pricing model that adjusts based on driver activity and performance, but manual fee calculation was prone to errors and couldn't scale.",
    solution:
      "Designed and developed a real-time analytics microservice that tracks driver activity including online hours, ride count, acceptance ratio, and earnings history. The system dynamically determines weekly subscription fees based on performance metrics, ensuring fair pricing while optimizing platform revenue. Generated comprehensive reports including gross earnings, VAT, and platform commission for the platform, drivers, and fleet owners",
  },
  {
    title: "Event-Driven Infrastructure Implementation",
    problem:
      "Services needed to communicate efficiently without tight coupling, handling high-throughput messaging and inter-service communication at scale.",
    solution:
      "Led the end-to-end system design and backend architecture, implementing a data-driven, event-based infrastructure using Redpanda Kafka for high-throughput messaging, gRPC for inter-service communication, BullMQ for background job handling, and Redis for session control and caching. This architecture enabled loose coupling between services and supported millions of events per day",
  },
  {
    title: "Zone-Based Ride Operations System",
    problem:
      "The platform needed to restrict ride operations to specific geographic zones (currently operating in Portugal) to control service areas, manage driver distribution, and ensure efficient operations. Without zone control, drivers and riders could request/accept rides outside operating areas, causing service inconsistencies and operational challenges.",
    solution:
      "Implemented a comprehensive zone-based system that validates all ride requests against defined operating zones. The system checks driver and rider locations against zone boundaries before allowing ride requests, real-time matching, and ride completion. Integrated with the geofencing service (Tile38) to ensure drivers can only accept rides within active zones and riders can only request rides in areas where the platform operates. This enables controlled geographic expansion and efficient resource management",
  },
];

// RecentProjects file >>>
export const data = [
  "✓ 250% increase in driver matching speed through real-time geofencing",
  "✓ 500% improvement in KYC efficiency with AI-powered automation",
  "✓ 7 independent microservices with full CI/CD automation and Husky validation",
  "✓ Sub-millisecond real-time communication latency for critical operations",
  "✓ Zero ride disruptions through BullMQ background job management",
  "✓ Dynamic subscription fee model optimizing both driver and platform revenue",
  "✓ Comprehensive analytics generating reports for drivers and fleet owners",
  "✓ Horizontal scalability supporting millions of concurrent users",
  "✓ Event-driven architecture handling high-throughput messaging",
  "✓ Secure payment flow with pre-authorized Stripe payments",
];

// RecentProjects file box--1 >>>
export const stackData = [
  {
    title: "Backend:",
    desc: "TypeScript, Node.js, Express, Nest.js, Apache Kafka (Redpanda), gRPC, BullMQ, Redis, Tile38, PostgreSQL, MongoDB",
  },
  {
    title: "Frontend:",
    desc: "Next.js, React, TypeScript, Tailwind CSS",
  },
  {
    title: "Infrastructure:",
    desc: "Docker, CI/CD, AWS EC2, S3, Microservices Architecture, Husky Hooks",
  },
  {
    title: "Integrations::",
    desc: "Stripe (Payment Intents), Twilio, Persona, AI/ML (LangChain, Hugging Face)",
  },
  {
    title: "Databases:",
    desc: "MongoDB (session management), PostgreSQL (analytics), Redis (caching, pub/sub)",
  },
];

// RecentProjects file box---2 >>>
export const challenges2 = [
  {
    title: "Real-Time Driver Tracking at Scale",
    problem:
      "Need to track thousands of active drivers in real-time with sub-second latency for accurate ride matching. Standard polling mechanisms were inefficient and couldn't handle the scale.",
    solution:
      "Developed a dedicated microservice for driver tracking using WebSocket connections and Redis pub/sub architecture. Drivers continuously send location updates which are broadcast to relevant services through Redis pub/sub, enabling real-time tracking with minimal latency and horizontal scalability",
  },
  {
    title: "Centralized Authentication & Authorization",
    problem:
      "Authentication logic was scattered across multiple services, leading to inconsistent security policies, difficulty in managing user sessions, and challenges in implementing role-based access control.",
    solution:
      "Created a separate authentication microservice that handles all authentication and authorization logic centrally. The service manages JWT tokens, session management, role-based access control (RBAC), and user permissions. Other services validate requests through this centralized auth service, ensuring consistent security policies across the platform",
  },
  {
    title: "Database Performance Degradation",
    problem:
      "As the ride history grew, the database queries for active rides became slow, impacting ride matching and ride details API response times. The active rides table contained millions of historical records, causing significant performance degradation.",
    solution:
      "Implemented a ride completion archiving strategy where completed rides are immediately moved from the active rides table to the ride history table. This keeps the active rides table lean and fast, improving ride details API response speed by 80%. Added strategic database indexes on frequently queried fields (driver_id, rider_id, status, created_at) for optimal query performance",
  },
  {
    title: "Dynamic Pagination & Scalability",
    problem:
      "The system needed to handle varying loads efficiently, from low traffic periods to peak hours with thousands of concurrent requests. Static pagination wasn't optimal for different load scenarios.",
    solution:
      "Implemented dynamic pagination that adjusts the page size based on current system load and performance metrics. During high load, the system automatically reduces page sizes to maintain response times, and during low load, it increases page sizes for better efficiency. This self-adjusting mechanism ensures optimal performance across all traffic conditions",
  },
  {
    title: "Background Ride Operations Reliability",
    problem:
      "Critical ride operations like status updates, location tracking, payment processing, and ride completion needed to execute reliably in the background. Standard background jobs were failing during high load.",
    solution:
      "Integrated BullMQ for robust background job management with built-in retry mechanisms, job prioritization, and distributed processing. Created multiple job queues for different ride operations (status updates, location tracking, payment processing, ride completion) with appropriate priorities and retry strategies. This ensures zero ride disruptions even during system failures or high load periods",
  },
  {
    title: "Driver Heatmap for Zone Optimization",
    problem:
      "Drivers needed visibility into high-demand zones to increase their ride frequency and earnings. Without heatmap data, drivers were randomly distributed, leading to poor ride matching efficiency.",
    solution:
      "Developed a real-time driver heatmap system that continuously analyzes ride requests and driver locations to identify high-demand zones. The heatmap displays visual indicators showing where ride requests are concentrated, allowing drivers to position themselves strategically to increase their ride frequency and optimize earnings",
  },
  {
    title: "Real-Time Driver Analytics",
    problem:
      "Drivers needed insights into their performance metrics (online time, acceptance rate, rejection ratio, total income) to improve their service quality. Manual tracking was inaccurate and didn't provide real-time feedback.",
    solution:
      "Built a real-time analytics microservice that captures driver performance events through RabbitMQ. When drivers complete actions (accept ride, reject ride, complete ride), events are published to RabbitMQ and processed by the analytics service. The system aggregates metrics in real-time and provides drivers with dashboards showing their total online time, acceptance rate, rejection ratio, total income, and other key performance indicators",
  },
  {
    title: "Dispatcher Service for Recurring Rides",
    problem:
      "Businesses needed a way to schedule recurring rides for their employees (e.g., daily commutes, weekly meetings). Manual scheduling was time-consuming and error-prone.",
    solution:
      "Developed a dispatcher service that allows businesses to schedule recurring rides for their employees. The service supports multiple scheduling patterns (daily, weekly, monthly) and automatically creates ride requests at specified times. Businesses can manage employee schedules, set recurring ride preferences, and track ride history through a dedicated dashboard",
  },
  {
    title: "Application Update Management",
    problem:
      "How to ensure that customers and drivers have the latest version of the mobile applications? The platform needed a way to enforce app updates for critical bug fixes and security updates without manual intervention.",
    solution:
      "Implemented a settings API that controls application update requirements for iOS and Android, both on the driver and customer sides. The API provides configuration for minimum required app version, update urgency (optional, recommended, mandatory), and update messages. When users open the app, it checks against the settings API and prompts users to update if their version is below the required version, ensuring all users have the latest features and security fixes",
  },
  {
    title: "Zone-Based Ride Operations",
    problem:
      "The platform needed to restrict ride operations to specific geographic zones within Oman to control service areas, manage driver distribution, and ensure efficient operations. Without zone control, drivers and riders could request/accept rides outside operating areas.",
    solution:
      "Implemented a comprehensive zone-based system that validates all ride requests against defined operating zones. The system checks driver and rider locations against zone boundaries before allowing ride requests, real-time matching, and ride completion. When drivers enter or exit zones, the system updates their availability status accordingly. This enables controlled geographic expansion and efficient resource management, ensuring service consistency within operating areas",
  },
];

// RecentProjects file >>>
export const data2 = [
  "✓ 80% improvement in ride details API response time through ride completion archiving",
  "✓ Real-time driver tracking with sub-second latency using WebSocket and Redis pub/sub",
  "✓ Centralized authentication service ensuring consistent security across all services",
  "✓ Dynamic pagination system optimizing performance across varying traffic loads",
  "✓ Zero ride disruptions through BullMQ background job management",
  "✓ Real-time driver analytics providing actionable performance insights",
  "✓ Zone-based operations enabling controlled geographic service expansion in Oman",
  "✓ Dispatcher service supporting recurring ride scheduling for businesses",
  "✓ Automated app update management ensuring all users have latest versions",
  "✓ Scalable microservices architecture handling thousands of concurrent users",
];

// RecentProjects file >>>
export const stackData2 = [
  {
    title: "Backend:",
    desc: "TypeScript, Node.js, Express, WebSockets, Redis, RabbitMQ, BullMQ, Nest.js",
  },
  {
    title: "Frontend:",
    desc: "React Native, React, TypeScript",
  },
  {
    title: "Infrastructure:",
    desc: "Docker, CI/CD, Microservices Architecture",
  },
  {
    title: "Databases:",
    desc: "MongoDB (session management, real-time data), PostgreSQL (analytics, ride history)",
  },
  {
    title: "Messaging:",
    desc: "RabbitMQ (event-driven architecture), Redis (pub/sub, caching), WebSockets (real-time communication)",
  },
];

// RecentProjects file box---3 >>>
export const challenges3 = [
  {
    title: "Offline-First Data Storage Architecture",
    problem:
      "The platform needed to operate in areas with unreliable internet connectivity, requiring local data storage that could sync seamlessly when connectivity returned. Users needed to browse products, check availability, and complete bookings entirely offline without losing data.",
    solution:
      "Implemented a dual-database offline architecture using IndexedDB for high-performance local queries and PouchDB for persistent data storage and synchronization. When users browse products, API responses are stored concurrently in PouchDB. The booking flow checks internet connectivity at checkout—if online, orders are created immediately; if offline, orders are stored in PouchDB with a specific payload. Background jobs continuously monitor connectivity and synchronize offline orders when internet returns",
  },
  {
    title: "Concurrent API Integration with RTQ",
    problem:
      "Need to integrate multiple APIs efficiently without causing performance bottlenecks or race conditions. Standard sequential API calls were slow and didn't leverage React Query's powerful caching and state management capabilities.",
    solution:
      "Integrated all APIs using RTQ (React Query) in Next.js with TypeScript for efficient data fetching, caching, and state management. Implemented concurrent API calls strategy where product-related APIs are called simultaneously when users land on product pages. All responses are cached by RTQ, reducing unnecessary API calls and improving application speed by 60%. RTQ's automatic refetching and cache invalidation ensures data freshness",
  },
  {
    title: "Offline Order Synchronization",
    problem:
      "Orders placed offline needed to be automatically synchronized when connectivity returned, ensuring no orders were lost and maintaining data consistency between offline and online states.",
    solution:
      "Developed an intelligent background synchronization system using cron jobs that continuously monitors PouchDB for pending offline orders. When internet connectivity is detected, the system automatically calls the booking API with stored order payloads, creates orders on the server, and removes them from PouchDB once successfully synchronized. Failed sync attempts are retried with exponential backoff, ensuring eventual consistency",
  },
  {
    title: "Comprehensive Admin Analytics Dashboard",
    problem:
      "Administrators needed detailed insights into system performance and business metrics across multiple time dimensions (hourly, daily, weekly, monthly, yearly) for data-driven decision making.",
    solution:
      "Built a comprehensive admin analytics dashboard with granular time-based filtering. The system aggregates data at multiple levels: hourly for real-time monitoring, daily for operational insights, weekly for trend analysis, monthly for business planning, and yearly for strategic forecasting. Analytics APIs are optimized with database views, materialized aggregations, and strategic indexing to deliver fast query performance across all time dimensions",
  },
  {
    title: "Database Scalability with Indexing and Pagination",
    problem:
      "As the product catalog grew, database queries became slow, impacting user experience. Loading all products at once caused performance degradation and increased memory consumption.",
    solution:
      "Implemented strategic database indexing on frequently queried fields (product name, category, status, created_at) and added full-text search indexes for product descriptions. Implemented server-side pagination that fetches only a limited number of products per request (e.g., 20-50 products). The system uses cursor-based pagination for efficient scrolling and infinite scroll on the frontend, loading products on-demand as users scroll. This approach maintains optimal performance regardless of catalog size",
  },
  {
    title: "Multi-Store Stock Management System",
    problem:
      "The platform operates across multiple store locations, each with its own inventory. When a store receives an order but doesn't have sufficient stock, the system needed to automatically identify nearby stores with available stock and facilitate inter-store transfers.",
    solution:
      "Designed and implemented a multi-store stock management system using the Factory Pattern to handle different store configurations and stock transfer workflows. When an order is placed at a store without sufficient stock, the system automatically checks nearby stores (based on location data) for available inventory. If found, the system creates a stock transfer request between stores, updates inventory levels in real-time, and tracks transfer status until fulfillment. Each store maintains its own inventory with real-time synchronization across all locations",
  },
  {
    title: "Product Search Optimization",
    problem:
      "Product search queries were slow and didn't provide relevant results, especially as the catalog grew. Standard LIKE queries couldn't handle complex search patterns efficiently.",
    solution:
      "Optimized product search operations using full-text indexing on product names, descriptions, and categories. Implemented relevance scoring based on multiple factors: exact matches, partial matches, category matching, and popularity metrics. Added fuzzy search capabilities for handling typos and variations. Search results are ordered by relevance score, ensuring the most appropriate products appear first. Redis caching is implemented for frequently searched terms to reduce database load",
  },
  {
    title: "Concurrent API Calling for Product Browsing",
    problem:
      "Users landing on product pages needed multiple pieces of data simultaneously (product details, inventory status, pricing, reviews), but sequential API calls caused slow load times.",
    solution:
      "Implemented concurrent API calling strategy where all required APIs are called simultaneously when users land on a product page. Product details, inventory status, pricing information, and reviews are fetched in parallel using RTQ's Promise.all pattern. This approach reduces total load time by up to 70% compared to sequential calls. All data is stored in PouchDB for offline access, ensuring the same product information is available even without connectivity",
  },
  {
    title: "Background Job Processing for Sync Operations",
    problem:
      "Offline orders and data synchronization needed to be processed reliably in the background without blocking the main application thread or requiring user intervention.",
    solution:
      "Implemented background job processing system using cron jobs that run at regular intervals (every 5-10 minutes) to check for pending synchronization tasks. Jobs scan PouchDB for offline orders, attempt synchronization, log successes and failures, and retry failed operations. The system uses exponential backoff for retries and maintains a job history for monitoring and debugging. Jobs are designed to be idempotent, ensuring safe retries without data duplication",
  },
  {
    title: "Redis Caching for Hot Products",
    problem:
      "Popular or trending products were being queried repeatedly, causing unnecessary database load and slowing down product listing pages.",
    solution:
      "Implemented Redis-based caching for hot products (trending items, recently viewed products, frequently purchased items). Products are cached in Redis with appropriate TTL (Time To Live) values, reducing database queries significantly. Cache invalidation strategies ensure data freshness when product details or inventory changes. This approach improved product listing page load times by 80% and reduced database load by 60%",
  },
];

// RecentProjects file >>>
export const data3 = [
  "✓ 60% improvement in application speed through RTQ API integration and caching",
  "✓ Seamless offline-to-online synchronization with zero data loss",
  "✓ 80% reduction in product listing load times through Redis caching",
  "✓ Comprehensive admin analytics across multiple time dimensions",
  "✓ Scalable product queries with indexing and pagination handling 100k+ products",
  "✓ Multi-store stock management enabling efficient inter-store transfers",
  "✓ Optimized search with full-text indexing and relevance scoring",
  "✓ Concurrent API calling reducing product page load time by 70%",
  "✓ Background job processing ensuring reliable offline order synchronization",
  "✓ Offline-first architecture enabling 100% uptime even with poor connectivity",
];

// RecentProjects file >>>
export const stackData3 = [
  {
    title: "Frontend:",
    desc: "Next.js, React, TypeScript, RTQ (React Query), IndexedDB, PouchDB, Tailwind CSS",
  },
  {
    title: "Backend:",
    desc: "Node.js, Express, MySQL, Redis, Cron Jobs",
  },
  {
    title: "Architecture:",
    desc: "Offline-First, Factory Pattern, Microservices",
  },
  {
    title: "Databases:",
    desc: "MySQL (primary data), Redis (caching, hot products), IndexedDB (local queries), PouchDB (offline storage)",
  },
  {
    title: "Integrations:",
    desc: "Payment APIs, Inventory Management, Multi-Store Management",
  },
  {
    title: "Performance:",
    desc: "Database Indexing, Pagination, Full-Text Search, Caching Strategy",
  },
];

// RecentProjects file box---3 >>>
export const challenges4 = [
  {
    title: "Pre-Arrival Booking Workflow Integration",
    problem:
      "Need to integrate seamlessly with Airbnb bookings so that when customers book accommodations, they can immediately browse and pre-order groceries that will be available when they arrive. The system needed to redirect customers to the platform and allow product browsing without disruption.",
    solution:
      "Designed a flow where customers are redirected to the BellHopt platform after making Airbnb bookings. The system displays curated grocery products based on the accommodation type and location. Customers can browse categories, add items to cart, and complete pre-arrival orders. The booking integration ensures groceries are ready when customers arrive at their destination",
  },
  {
    title: "Backend Architecture with Team Collaboration",
    problem:
      "Building a comprehensive backend system with a team of 2 developers required clear architecture, code organization, and seamless collaboration. The backend needed to handle multiple components: customer management, order processing, driver management, and email automation.",
    solution:
      "Designed and developed a modular backend architecture using Node.js and MongoDB with clear separation of concerns. Implemented RESTful API structure with team members owning specific modules (customer/order management, driver services, email automation). Used Git for version control with feature branching strategy, ensuring smooth collaboration and code quality through code reviews and documentation",
  },
  {
    title: "Automated Email Marketing System",
    problem:
      "The platform needed an intelligent email automation system that sends timely, contextual emails to customers based on their booking status. This included reminders for groceries, arrival notifications, and follow-ups for incomplete bookings.",
    solution:
      "Implemented OAuth2-based email automation system using SendGrid for reliable email delivery. Designed cron jobs that run at scheduled intervals to check customer booking statuses and trigger appropriate email campaigns. Email templates are dynamically generated based on booking details, including personalized product recommendations and arrival reminders. The system sends: booking confirmation, '1 day left' arrival reminders, grocery reminder for customers who booked accommodation but not groceries, and post-delivery follow-up emails",
  },
  {
    title: "Airbnb Email Scraping for Contextual Marketing",
    problem:
      "Need to extract relevant information from Airbnb confirmation emails to understand customer booking details and trigger appropriate marketing emails. Manual data entry was inefficient and error-prone.",
    solution:
      "Implemented email scraping functionality that extracts data from Airbnb confirmation emails by targeting specific CSS tags and IDs. The system parses email HTML content, extracts booking dates, accommodation details, guest information, and location data. This parsed data is then used to make intelligent decisions about which emails to send, when to send them, and what content to include. The scraping system includes error handling and data validation to ensure reliability",
  },
  {
    title: "Driver Authentication and Service Architecture",
    problem:
      "Drivers needed a separate, secure authentication system and dedicated backend service to manage their operations independently from customers. The driver app required real-time order updates, location tracking, and delivery management.",
    solution:
      "Developed a dedicated driver backend service with separate authentication using JWT tokens and secure API endpoints. The service handles driver registration, login, profile management, order acceptance, delivery tracking, and earning management. The authentication system ensures only verified drivers can access orders and customer information. The service is isolated from customer-facing APIs, ensuring security and independent scaling",
  },
  {
    title: "Order Approval Workflow",
    problem:
      "Customer orders needed to be reviewed and approved by administrators before being assigned to drivers. Without proper approval workflow, incorrect or fraudulent orders could be delivered.",
    solution:
      "Implemented a comprehensive order approval workflow where customer orders are first submitted to the admin panel. Administrators can review order details, customer information, and payment status before approving or rejecting orders. Once approved, orders are automatically pushed to driver mobile applications. The system provides real-time order status updates to both customers and drivers, ensuring transparency throughout the delivery process",
  },
  {
    title: "Nearby Store Integration for Drivers",
    problem:
      "Drivers needed to know which stores to visit to fulfill orders. Without store visibility, drivers would waste time searching for products and couldn't efficiently plan their delivery routes.",
    solution:
      "Integrated third-party store API that provides store location and inventory data based on geographic proximity. The driver application displays nearby stores on an interactive map, showing store names, distances, and available products. Drivers can view store details, navigate to stores, and optimize their delivery routes. The system automatically updates store availability and suggests the best store for each order based on product availability and distance",
  },
  {
    title: "Order Delivery and Proof System",
    problem:
      "Customer orders needed to be fulfilled by drivers who would visit stores, pick up groceries, and deliver to customer destinations. The system needed to track delivery progress and provide proof of delivery to customers.",
    solution:
      "Developed a complete order fulfillment workflow where drivers accept orders, visit assigned stores to pick up groceries, and deliver to customer addresses. Implemented an image upload system that requires drivers to capture photos at each stage: store arrival, grocery pickup, and delivery confirmation. These images are stored securely and made available to customers through the web application, ensuring transparency and building trust. The system tracks order status in real-time and updates all stakeholders",
  },
  {
    title: "API Integration with Frontend Applications",
    problem:
      "Both the React.js web application and React Native mobile application needed to integrate with backend APIs while managing complex state across multiple components and screens.",
    solution:
      "Integrated all backend APIs with frontend applications using Redux for centralized state management. Implemented API service layers with error handling, loading states, and data caching. The Redux store manages customer data, orders, product catalogs, authentication tokens, and delivery tracking information. API endpoints are abstracted through reusable service functions, ensuring consistent data flow and reducing code duplication. The architecture supports both customer and driver applications with shared API logic",
  },
  {
    title: "Database Performance and Scalability",
    problem:
      "The application needed to handle large datasets including products, categories, orders, and user data. Without proper indexing and pagination, database queries would become slow as data grew, impacting user experience.",
    solution:
      "Implemented strategic database indexing on frequently queried fields including product names, categories, order status, user IDs, and timestamps. Added pagination to all large data APIs (products, categories, admin orders, order history), returning only a limited number of records per request (typically 20-50 items). Implemented cursor-based pagination for smooth infinite scrolling experiences. This approach ensures optimal query performance regardless of dataset size and provides smooth user experience across web and mobile applications",
  },
];

// RecentProjects file >>>
export const data4 = [
  "✓ Seamless pre-arrival grocery booking experience for Airbnb customers",
  "✓ Automated email marketing system reducing manual campaign management by 90%",
  "✓ Email scraping system extracting booking data with 95% accuracy",
  "✓ Separate driver service enabling independent operations and scaling",
  "✓ Order approval workflow ensuring 100% accurate deliveries",
  "✓ Third-party store integration improving driver efficiency by 60%",
  "✓ Image upload system providing full transparency to customers",
  "✓ Redux-based API integration ensuring consistent data flow across platforms",
  "✓ Database indexing and pagination handling 100k+ records efficiently",
  "✓ Complete end-to-end solution from booking to delivery with real-time tracking",
];

// RecentProjects file >>>
export const stackData4 = [
  {
    title: "Frontend:",
    desc: "React.js, React Native, Redux, Tailwind CSS",
  },
  {
    title: "Backend:",
    desc: "Node.js, Express, MongoDB",
  },
  {
    title: "Authentication:",
    desc: "JWT, OAuth2",
  },
  {
    title: "Email:",
    desc: "SendGrid, Email Scraping, Cron Jobs",
  },
  {
    title: "Integrations:",
    desc: "Store API, Payment APIs, Airbnb Integration",
  },
  {
    title: "State_management:",
    desc: "Redux (Web & Mobile)",
  },
  {
    title: "Database:",
    desc: "MongoDB with Indexing and Pagination",
  },
];

// Touch File >>>
export const backendData = [
  {
    title: "Backend Engineering & Architecture",
    tasks: [
      "Architected real-time, event-driven microservices for large-scale ride-hailing platform",
      "Converted monolithic application into scalable microservices, resolving critical bottlenecks",
      "Designed WebSocket system enabling sub-millisecond driver-rider communication",
      "Built 7 independent containerized microservices with Docker and CI/CD automation",
    ],
  },
  {
    title: "AI Integration & Optimization",
    tasks: [
      "Deployed AI-powered document verification pipeline improving KYC efficiency by 500%",
      "Integrated LangChain and Hugging Face for intelligent workflow automation",
      "Built AI-powered expense tracking system with automatic categorization and spending insights",
      "Developed AI content optimizer analyzing engagement patterns and recommending optimal posting strategies",
    ],
  },
  {
    title: "Mentorship & Community",
    tasks: [
      "Guided 40+ aspiring developers from beginner to job-ready professionals",
      "Mentored developers on market standards, best practices, and real-world workflows",
      "Built offline-first e-commerce platform with PouchDB and optimized API performance by 60%",
      "Shared knowledge through technical workshops and code review sessions for career growth",
    ],
  },
];

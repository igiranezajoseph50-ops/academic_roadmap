export type Milestone = {
  title: string;
  description: string;
};

export type Phase = {
  id: "1" | "2" | "3";
  year: string;
  title: string;
  tagline: string;
  goal: string;
  accent: "pink" | "cyan" | "purple";
  skills: { name: string; level: number; track: string }[];
  milestones: Milestone[];
  projects: { name: string; description: string }[];
  resources: { label: string; url: string }[];
};

export const phases: Phase[] = [
  {
    id: "1",
    year: "Year 4",
    title: "Foundations & Backend Mastery",
    tagline: "Lay the steel beams of your stack.",
    goal: "Master core software engineering, modern backend with NestJS, and build mathematical fluency for AI.",
    accent: "cyan",
    skills: [
      { name: "TypeScript & NestJS", level: 80, track: "Backend" },
      { name: "Databases & SQL", level: 75, track: "Backend" },
      { name: "Linear Algebra", level: 65, track: "Math" },
      { name: "Calculus", level: 60, track: "Math" },
      { name: "Data Structures", level: 85, track: "CS" },
    ],
    milestones: [
      { title: "RSA Qualification", description: "Compete in the Rwanda School Olympiad qualifiers." },
      { title: "First NestJS API in production", description: "Ship a real-world REST/GraphQL service." },
      { title: "Pass Year 4 final exams with distinction", description: "Build the academic foundation for advanced AI." },
    ],
    projects: [
      { name: "Personal Portfolio API", description: "NestJS + PostgreSQL + JWT auth." },
      { name: "Math Visualizer", description: "Interactive linear algebra playground." },
    ],
    resources: [
      { label: "NestJS Official Docs", url: "https://docs.nestjs.com" },
      { label: "MIT 18.06 Linear Algebra", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/" },
      { label: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" },
    ],
  },
  {
    id: "2",
    year: "Year 5",
    title: "AI, Robotics & Systems",
    tagline: "Wire the neural circuits.",
    goal: "Dive deep into machine learning, robotics fundamentals, and distributed systems thinking.",
    accent: "pink",
    skills: [
      { name: "Python & PyTorch", level: 80, track: "AI" },
      { name: "Machine Learning", level: 70, track: "AI" },
      { name: "ROS / Embedded C++", level: 60, track: "Robotics" },
      { name: "System Design", level: 65, track: "CS" },
      { name: "Probability & Stats", level: 70, track: "Math" },
    ],
    milestones: [
      { title: "RCA Qualification", description: "Reach the Rwanda Coding Academy national stage." },
      { title: "First robotics prototype", description: "Build an autonomous line-following or vision robot." },
      { title: "Train and deploy first ML model", description: "End-to-end: dataset → training → API." },
    ],
    projects: [
      { name: "Vision-based Sorting Robot", description: "OpenCV + Arduino/Raspberry Pi." },
      { name: "Recommender Engine", description: "Collaborative filtering with PyTorch + FastAPI." },
    ],
    resources: [
      { label: "Andrew Ng — Deep Learning Specialization", url: "https://www.coursera.org/specializations/deep-learning" },
      { label: "ROS 2 Documentation", url: "https://docs.ros.org" },
      { label: "Designing Data-Intensive Apps", url: "https://dataintensive.net" },
    ],
  },
  {
    id: "3",
    year: "Early Year 6",
    title: "Launch & Global Reach",
    tagline: "Go live. Compete worldwide.",
    goal: "Polish portfolio, win competitions, prepare for top-tier university or industry opportunities globally.",
    accent: "purple",
    skills: [
      { name: "Advanced AI Research", level: 75, track: "AI" },
      { name: "Robotics Integration", level: 75, track: "Robotics" },
      { name: "Cloud & DevOps", level: 70, track: "Backend" },
      { name: "Technical Writing", level: 70, track: "Soft" },
      { name: "Leadership", level: 75, track: "Soft" },
    ],
    milestones: [
      { title: "International competition entry", description: "ICPC / Kaggle / FIRST Robotics-tier event." },
      { title: "Capstone open-source release", description: "Ship a flagship public project with documentation." },
      { title: "University & internship applications", description: "Target world-class STEM programs." },
    ],
    projects: [
      { name: "Autonomous Drone Platform", description: "Full stack: perception, planning, control." },
      { name: "AI SaaS MVP", description: "Cloud-native, Stripe-ready, public launch." },
    ],
    resources: [
      { label: "Kaggle Competitions", url: "https://www.kaggle.com/competitions" },
      { label: "Papers With Code", url: "https://paperswithcode.com" },
      { label: "AWS / GCP Free Tier", url: "https://aws.amazon.com/free/" },
    ],
  },
];

export const resourceCategories = [
  {
    title: "System Design",
    accent: "cyan" as const,
    items: [
      { label: "Designing Data-Intensive Applications", url: "https://dataintensive.net" },
      { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
    ],
  },
  {
    title: "Mathematics",
    accent: "pink" as const,
    items: [
      { label: "MIT OCW — Linear Algebra", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/" },
      { label: "3Blue1Brown — Essence of Calculus", url: "https://www.3blue1brown.com/topics/calculus" },
      { label: "Khan Academy — Probability", url: "https://www.khanacademy.org/math/statistics-probability" },
    ],
  },
  {
    title: "Artificial Intelligence",
    accent: "purple" as const,
    items: [
      { label: "Deep Learning Specialization", url: "https://www.coursera.org/specializations/deep-learning" },
      { label: "Fast.ai Practical Deep Learning", url: "https://course.fast.ai" },
      { label: "Hugging Face Course", url: "https://huggingface.co/learn" },
    ],
  },
  {
    title: "Backend Engineering",
    accent: "cyan" as const,
    items: [
      { label: "NestJS Docs", url: "https://docs.nestjs.com" },
      { label: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com" },
      { label: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" },
    ],
  },
  {
    title: "Robotics",
    accent: "pink" as const,
    items: [
      { label: "ROS 2 Docs", url: "https://docs.ros.org" },
      { label: "MIT 6.832 Underactuated Robotics", url: "https://underactuated.mit.edu" },
      { label: "Arduino Tutorials", url: "https://docs.arduino.cc/tutorials/" },
    ],
  },
];

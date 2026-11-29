import { About, Blog, Home, Newsletter, Oss, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Christopher",
  lastName: "Onyiuke",
  name: `Christopher Onyiuke`,
  role: "Software Engineer",
  avatar: "/images/avatar.jpg",
  email: "chrisonyiuke@gmail.com",
  location: "America/New_York", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Bahasa"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/coloneltoad",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/christopheronyiuke/",
    essential: true,
  },
  {
    name: "Blog",
    icon: "globe",
    link: "https://christopheronyiuke.substack.com/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Building bridges between design and code</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
    I'm Christopher, a software engineer building intuitive products and open source tools. After hours, I write about engineering and design.
</>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <Text>
        Christopher is a software engineer based in Orlando, Florida, building intuitive
        products and open source tools. He writes about engineering and design on{" "}
        <a href="https://christopheronyiuke.substack.com/">Substack</a>. Open to remote
        roles and relocation across the US.
      </Text>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "University of Central Florida",
        timeframe: "Jan 2023 – May 2025",
        role: "Machine Learning Research Assistant",
        achievements: [
          "Implemented a physics-informed approach to multimodal detection using Maxwell inverse-scattering priors; developed a Bayesian physics-informed neural network in PyTorch and Pyro to investigate performance with limited training data.",
          "Built ingestion, versioning, and preprocessing workflows for training datasets on AWS S3; benchmarked model accuracy, training-data requirements, and inference latency under deployment constraints.",
        ],
      },
      {
        company: "University of Central Florida",
        timeframe: "Sep 2022 – Sep 2024",
        role: "Hardware Research Assistant",
        achievements: [
          "Built a Python graph-analysis tool to identify recurring computational patterns in transformer models for compute-in-memory hardware; produced the initial research artifact for the lab's CIM work.",
        ],
      },
      {
        company: "Transtek International Group",
        timeframe: "May 2023 – Aug 2023",
        role: "Software Engineering Intern",
        achievements: [
          "Designed and ran experiments to characterize an automotive component's behavior under varying conditions; developed a five-class classification proof of concept to investigate its use in roadway assessment.",
          "Shaped the experimental and modeling workflow within a four-person civil and software engineering team, supporting an ongoing Department of Transportation roadway-assessment project.",
          "Built a C++/Python pipeline to consolidate experimental data from existing spreadsheets, adding validation and structured persistence to support model development and evaluation.",
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "University of Central Florida",
        description: <>B.S. in Computer Engineering · Aug 2020 – May 2025</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Languages",
        description: <>Primary languages I use for systems, research, and product work.</>,
        tags: [
          { name: "Python", icon: "python" },
          { name: "Rust", icon: "rust" },
          { name: "C++20", icon: "cplusplus" },
          { name: "C", icon: "c" },
          { name: "TypeScript", icon: "typescript" },
          { name: "SQL" },
          { name: "Java", icon: "java" },
        ],
      },
      {
        title: "Scientific Computing & ML",
        description: <>Libraries I use for numerical modeling and machine learning.</>,
        tags: [
          { name: "PyTorch", icon: "pytorch" },
          { name: "NumPy", icon: "numpy" },
          { name: "Polars", icon: "polars" },
        ],
      },
      {
        title: "Systems & Development",
        description: <>Tools and platforms I use to build, test, and ship software.</>,
        tags: [
          { name: "Linux", icon: "linux" },
          { name: "Docker", icon: "docker" },
          { name: "AWS (S3, EC2)", icon: "aws" },
          { name: "GitHub Actions", icon: "githubactions" },
          { name: "Git", icon: "git" },
          { name: "CMake", icon: "cmake" },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
};

const oss: Oss = {
  path: "/oss",
  label: "OSS",
  title: `Open Source – ${person.name}`,
  description: `Open source projects by ${person.name}`,
  projects: [
    {
      name: "Example OSS Project",
      description: "A brief description of what this open source project does.",
      link: "https://github.com/coloneltoad/example-oss",
      stars: 0,
      language: "TypeScript",
      tags: ["nextjs", "react", "oss"],
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, oss };

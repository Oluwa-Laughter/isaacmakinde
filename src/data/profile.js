export const person = {
  name: "Isaac Makinde",
  role: "Software Engineer",
  email: "ismakinde@gmail.com",
  city: "Lagos",
  country: "Nigeria",
};

export const socials = [
  { name: "GitHub", url: "https://github.com/Oluwa-Laughter" },
  { name: "LinkedIn", url: "https://linkedin.com/in/isaacmakinde" },
  { name: "X", url: "https://x.com/isaacmakinde_" },
  { name: "Telegram", url: "https://t.me/isaacmakinde" },
];

export const experience = [
  {
    company: "Lumina", role: "Frontend Engineer", time: "May 2026 to Oct 2026",
    summary: "Built the customer and installer sides of a clean-energy platform for Nigerian households and small businesses: onboarding, appliance load assessment, system sizing and financing.",
    tags: ["Next.js", "TypeScript", "TanStack Query", "Zod"],
  },
  {
    company: "Komtal Business Consult", role: "Frontend Engineer", time: "Aug 2025 to Nov 2026",
    summary: "Built komtal.com.ng from scratch, moved it to Next.js 15 and React 19, and wired in Sanity so the team can manage their own content.",
    tags: ["Next.js", "React", "Sanity", "Framer Motion"],
  },
  {
    company: "Freelance", role: "Frontend Developer", time: "Since Sep 2023",
    summary: "Shipped more than ten responsive projects from Figma to production, connecting third-party APIs, Supabase and Firebase.",
    tags: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
  },
];

export const education = [
  {
    title: "B.Sc. Mathematics", place: "University of Lagos", time: "2026",
    note: "Final-year project: matrix invertibility and its application in encryption and decryption with the Hill cipher.",
  },
  {
    title: "Web3Bridge", place: "Web2 to Web3 cohorts", time: "Training",
    note: "Solidity, Foundry, Ethereum architecture, elliptic curves and signatures.",
  },
  {
    title: "Cyfrin Updraft", place: "Blockchain Basics, Foundry Fundamentals", time: "Training",
    note: "Contract development and testing with Foundry.",
  },
];

/** Split by how well I know it, so the list stays honest. */
export const skills = [
  {
    title: "Frontend",
    lead: "Where I started, and what I use every day.",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion", "TanStack Query", "Redux Toolkit", "Zod", "Figma"],
  },
  {
    title: "Smart contracts",
    lead: "Vaults, escrow, governance and signed quotes, tested before anything else.",
    items: ["Solidity", "Foundry", "Hardhat", "Rust and Soroban", "Clarity", "OpenZeppelin", "Viem", "Wagmi", "Ethers.js"],
  },
  {
    title: "Backend and tooling",
    lead: "Enough of the server to ship the whole product.",
    items: ["Node.js", "Axum", "PostgreSQL", "Supabase", "Firebase", "Sanity", "MCP servers", "GitHub Actions", "Vercel"],
  },
  {
    title: "Still learning",
    lead: "I use some of these in projects, but I would not call myself an expert yet.",
    exploring: true,
    items: ["Zero-knowledge circuits", "Fully homomorphic encryption", "Post-quantum signatures", "Account abstraction", "Ethereum client internals", "Rust systems work"],
  },
];

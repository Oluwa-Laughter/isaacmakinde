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

/** What I can take on, each with somewhere to see it. */
export const capabilities = [
  {
    title: "Build the interface",
    text: "Take a Figma file or a rough idea to a fast, accessible app in React and Next.js, with the states, forms and animation worked out.",
    proof: ["See the frontend work", "/#interfaces"],
  },
  {
    title: "Write and test contracts",
    text: "Vaults, escrow, governance and signed quotes in Solidity, Soroban or Clarity, with unit, fuzz and invariant tests.",
    proof: ["See Kudex", "/work/kudex"],
  },
  {
    title: "Connect the two",
    text: "Wallet sign-in, signatures, transaction states and network changes, handled so people always know what they are signing.",
    proof: ["See HashGuard", "/work/hashguard"],
  },
  {
    title: "Design for privacy",
    text: "Work out what a system reveals and to whom, then build tools and flows that reveal less. Mostly on Zcash and Stellar.",
    proof: ["See Zerynex", "/work/zerynex"],
  },
  {
    title: "Give AI agents limits",
    text: "Connect agents over MCP so they can research and propose, while a person or a contract keeps the power to spend.",
    proof: ["See PrigenFi", "/work/prigenfi"],
  },
  {
    title: "Ship the backend too",
    text: "APIs in Node.js or Rust, PostgreSQL, sessions, webhooks and CI, so a product can go live without waiting on another team.",
    proof: ["See StealthBridge", "/work/stealthbridge"],
  },
];

export const experience = [
  {
    company: "Lumina", role: "Frontend Engineer", time: "May 2026 to Oct 2026", place: "Lagos, Nigeria",
    summary: "A clean-energy platform that helps Nigerian households and small businesses work out their energy needs, choose a solar and inverter system, and pay for it over time.",
    points: [
      "Built the multi-step customer journey: onboarding, appliance load assessment, energy analysis, system sizing and financing.",
      "Built the customer dashboard and the workflows installers use.",
      "Designed the application architecture around PostgreSQL, Prisma, Redis and BullMQ for customer records, installer matching and background jobs.",
      "Added type-safe validation for identity, location, financial and installation data.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zod"],
  },
  {
    company: "Komtal Business Consult", role: "Frontend Engineer", time: "Aug 2025 to Nov 2026", place: "Lagos, Nigeria",
    link: "https://komtal.com.ng",
    summary: "The website and platform for an African business-development firm, covering talent acquisition, consulting and company reviews.",
    points: [
      "Built komtal.com.ng from scratch, and was responsible for the whole of it.",
      "Led the move to Next.js 15 with the App Router and React 19.",
      "Built accessible, animated components for talent search, registration forms and company profiles.",
      "Connected Sanity to the blog, talent and company registration, and reviews, so the team can edit content without a developer.",
    ],
    tags: ["Next.js 15", "React 19", "TypeScript", "Sanity", "Radix UI", "Framer Motion"],
  },
  {
    company: "Freelance", role: "Frontend Developer", time: "Sep 2023 to present", place: "Remote",
    summary: "Client and personal projects, taken from Figma to production.",
    points: [
      "Designed and shipped more than ten responsive projects on Vercel and Netlify.",
      "Connected Supabase, Firebase and third-party APIs, with clear loading and error states.",
      "Improved load times with lazy loading, code splitting and image optimisation.",
    ],
    tags: ["React", "JavaScript", "Tailwind CSS", "Supabase", "Firebase"],
  },
];

const gh = (repo) => `https://github.com/Oluwa-Laughter/${repo}`;

export const education = [
  {
    company: "University of Lagos", role: "B.Sc. Mathematics, Second Class (Upper Division)", time: "Nov 2021 to Aug 2026", place: "Lagos, Nigeria",
    summary: "Final-year project: Analysis of Matrix Invertibility and its Application in Encryption and Decryption Systems using the Hill Cipher Method.",
    points: [
      "Analysis and algebra: real, complex and functional analysis, Lebesgue integration, linear algebra and abstract algebra.",
      "Applied mathematics: numerical analysis, differential equations, mathematical modelling and mechanics.",
      "Computing: Python programming, data structures and algorithms.",
      "Leadership: First Speaker of the Physical and Earth Sciences Students Association House of Representatives, and Class Governor from 100 to 400 level.",
      "Communities: Web3Unilag, Blockchain Club Unilag, Google Developer Group on Campus, Microsoft Learn Student Ambassadors, and the National Association of Mathematical Science Students Nigeria (NAMSSN).",
    ],
  },
  {
    company: "Web3Bridge", role: "Web2 Beginner, Web2 Advanced and Web3", time: "Training",
    summary: "Where I learned Solidity and smart contract development, from web fundamentals to contracts and dApps of my own.",
    points: [
      "Contracts: ERC-20, ERC-721, ERC-4626 vaults, ERC-7984, EIP-712 signatures and the EIP-2535 Diamond standard.",
      "Testing: Foundry unit and fuzz tests, and a fork of Ethereum mainnet.",
      "dApps: wallet connection and contract calls with Ethers.js, Wagmi, Reown AppKit and Privy.",
      "Largest build: Name & Mint, an ENS and NFT app running on an upgradeable Diamond I deployed to Sepolia.",
    ],
    builds: [
      ["Name & Mint", "https://name-and-mint.vercel.app"],
      ["Diamond", gh("name-mint-price/tree/main/contracts")],
      ["Confidential token", gh("erc7984-confidential-fungible-token")],
      ["Lending market", gh("collaterized-lending")],
      ["Yield vault", gh("erc4626-yield-vault")],
      ["Multisig payroll", gh("eip712-multisig-payroll")],
      ["DAO treasury", gh("dao-treasury-governance")],
      ["Token launchpad", gh("erc20-token-launchpad")],
      ["dApp frontends", gh("dapp-frontend-integration")],
    ],
  },
  {
    company: "Cyfrin Updraft", role: "Blockchain Basics, Foundry Fundamentals and Advanced Foundry", time: "Training, completed",
    summary: "The Solidity path from first principles to advanced protocol work, building and testing everything in Foundry.",
    points: [
      "Tokens and NFTs: ERC-20s, and ERC-721s with metadata stored on IPFS and fully on-chain.",
      "DeFi: an overcollateralised stablecoin with price feeds and liquidations, tested with fuzzing and invariants.",
      "Merkle airdrops, with proofs and signed claims so someone else can pay the gas.",
      "Upgradeable contracts, account abstraction, and a DAO with on-chain governance.",
      "Deployment scripts, forked-network tests, and an introduction to contract security.",
    ],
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
    items: ["Solidity", "Foundry", "Rust", "Hardhat", "Soroban", "Clarity", "OpenZeppelin", "Viem", "Wagmi", "Ethers.js"],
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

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

/** What I do, each with somewhere to see it. */
export const capabilities = [
  {
    title: "Frontend",
    text: "Fast, accessible apps in React, Next.js and TypeScript, from a Figma file to production.",
    proof: ["See the frontend work", "/#interfaces"],
  },
  {
    title: "Backend",
    text: "APIs in Node.js and Rust, PostgreSQL, sessions, webhooks and deployment, so I can ship the whole product.",
    proof: ["See StealthBridge", "/work/stealthbridge"],
  },
  {
    title: "Smart contracts",
    text: "Vaults, escrow, governance and signed quotes in Solidity, with Foundry tests. I also write contracts in Soroban and Clarity.",
    proof: ["See Kudex", "/work/kudex"],
  },
  {
    title: "Privacy",
    text: "Tools and payment flows that reveal less, mostly on Zcash and Stellar.",
    proof: ["See Zerynex", "/work/zerynex"],
  },
  {
    title: "AI agents and workflows",
    text: "I work with AI agents every day, and I build them: MCP servers, tool calling, and approval steps that keep a person in charge.",
    proof: ["See PrigenFi", "/work/prigenfi"],
  },
  {
    title: "Automation",
    text: "CI pipelines, scheduled checks and scripts that take over the repetitive work and catch mistakes early.",
    proof: ["See a daily check", "https://github.com/stealthbridge-labs/stealthbridge-contracts/blob/main/.github/workflows/testnet-daily.yml"],
  },
];

/** Areas I am studying and using, without claiming to have mastered them. */
export const learning = [
  { title: "Zero-knowledge proofs", text: "How circuits and proof systems work, and how to use them safely in a product." },
  { title: "Fully homomorphic encryption", text: "Computing on data that stays encrypted. I am applying it in PrigenFi with Zama." },
  { title: "Cryptography", text: "Elliptic curves, finite fields, digital signatures and post-quantum schemes." },
  { title: "Ethereum internals", text: "Execution clients and account abstraction. I have merged work in Besu and Erigon." },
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
    company: "University of Lagos", role: "B.Sc. Mathematics", time: "2026", place: "Lagos, Nigeria",
    summary: "Final-year project: Analysis of Matrix Invertibility and its Application in Encryption and Decryption Systems using the Hill Cipher Method.",
    points: [
      "Coursework in Python programming, data structures and algorithms, mathematical modelling, calculus and analysis.",
      "Member of Google Developer Group on Campus, Microsoft Learn Student Ambassadors and the mathematical sciences students' association, NAMSSN.",
    ],
  },
  {
    company: "Web3Bridge", role: "Web2 Beginner, Web2 Advanced and Web3", time: "Training",
    summary: "Where I learned Solidity and smart contract development, starting from web fundamentals and finishing with contracts and dApps of my own.",
    points: [
      "Solidity from the ground up: storage, access control, custom errors, events, factory contracts, and reading and writing storage in assembly.",
      "Token and contract standards: ERC-20, ERC-721, ERC-4626 vaults, ERC-7984 confidential tokens, EIP-712 signatures and the EIP-2535 Diamond.",
      "Testing in Foundry with unit and fuzz tests, and against a fork of Ethereum mainnet.",
      "Connecting contracts to interfaces: EIP-1193 and EIP-6963 wallets, Ethers.js, Wagmi, Reown AppKit and Privy.",
      "The theory underneath: Ethereum architecture, elliptic curves and signatures.",
      "Open source: I started contributing in the same period, with 34 pull requests merged between August and October 2026.",
    ],
    builds: [
      { name: "Name & Mint", note: "ENS lookup, an NFT studio and live Chainlink prices in one Next.js app. It runs on an upgradeable Diamond I deployed to Sepolia, and can mint two NFTs in one smart-account operation.", url: "https://name-and-mint.vercel.app", lead: true },
      { name: "The Diamond behind it", note: "My EIP-2535 implementation: cut, loupe, ownership, NFT, price feed and file registry facets, with Foundry tests.", url: gh("name-mint-price/tree/main/contracts"), lead: true },
      { name: "Confidential token", note: "The ERC-7984 interface with balance handles and operators. A simulation, not real encryption.", url: gh("erc7984-confidential-fungible-token") },
      { name: "Collateralised lending", note: "Deposit, borrow, repay and liquidate against an oracle price.", url: gh("collaterized-lending") },
      { name: "Yield vault", note: "An ERC-4626 style vault whose shares grow as yield arrives.", url: gh("erc4626-yield-vault") },
      { name: "Token launchpad", note: "A timed token sale, with claims after it ends. 40 tests.", url: gh("erc20-token-launchpad") },
      { name: "Vesting vault", note: "Linear release with a cliff, and optional revocation.", url: gh("erc20-token-vesting-vault") },
      { name: "Multisig payroll", note: "Owners sign off-chain with EIP-712, and anyone can submit.", url: gh("eip712-multisig-payroll") },
      { name: "DAO treasury", note: "Token voting, a quorum and a timelock before funds move.", url: gh("dao-treasury-governance") },
      { name: "Milestone crowdfunding", note: "Money is released stage by stage, or refunded.", url: gh("milestone-crowdfunding") },
      { name: "NFT marketplace", note: "Fixed-price sales with royalties, without taking custody.", url: gh("erc721-nft-marketplace") },
      { name: "Merkle NFT minter", note: "An allowlist sale proven with a Merkle root.", url: gh("merkle-nft-minter") },
      { name: "On-chain NFT", note: "Artwork and metadata stored in contract bytecode.", url: gh("laughter-onchain-nft") },
      { name: "dApp frontends", note: "Staking, prediction market, crowdfunding and student portal interfaces.", url: gh("dapp-frontend-integration") },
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

/** Tools I have used in real projects. What I am still studying is in `learning`. */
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
];

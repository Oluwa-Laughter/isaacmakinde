import Home from "./pages/Home";
import Work from "./pages/Work";
import CaseStudy from "./pages/CaseStudy";
import OpenSource from "./pages/OpenSource";
import NotFound from "./pages/NotFound";
import { person, socials } from "./data/profile";
import { projects } from "./data/projects";
import { pulls, repoCount } from "./data/openSource";
import { SITE_URL, absolute } from "./site.config";

const personId = SITE_URL + "/#person";
const siteId = SITE_URL + "/#website";

const personLd = {
  "@type": "Person",
  "@id": personId,
  name: person.name,
  alternateName: ["Makinde Isaac", "Laughter", "Oluwa-Laughter"],
  description: "Software engineer in Lagos, Nigeria, working across frontend, backend, blockchain, privacy tools and AI agents. Open to remote work worldwide.",
  url: absolute("/"),
  jobTitle: person.role,
  email: "mailto:" + person.email,
  image: absolute("/isaac.webp"),
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Lagos" },
  knowsAbout: ["Software engineering", "Blockchain", "Frontend engineering", "Backend engineering", "TypeScript", "Solidity", "Smart contracts", "Soroban", "Rust", "Zcash", "Privacy engineering", "AI agents"],
  sameAs: socials.map((s) => s.url),
};
const siteLd = { "@type": "WebSite", "@id": siteId, url: absolute("/"), name: person.name, inLanguage: "en", publisher: { "@id": personId } };

const crumbs = (...items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
});

export const routes = [
  {
    path: "/",
    title: "Isaac Makinde | Software Engineer, Blockchain and AI | Lagos",
    description: "Isaac Makinde is a software engineer in Lagos, Nigeria, building apps, blockchain, privacy and AI products. Open to remote roles and projects worldwide.",
    image: "/og/home.png",
    render: () => <Home />,
    ld: [personLd, siteLd, { "@type": "ProfilePage", url: absolute("/"), name: "Isaac Makinde", mainEntity: { "@id": personId }, isPartOf: { "@id": siteId } }],
  },
  {
    path: "/work",
    title: "Work: blockchain, privacy and AI projects | Isaac Makinde",
    description: "Case studies by Isaac Makinde: private payments on Stellar, Zcash developer tools, confidential DeFi with AI agents, and the apps before them.",
    image: "/og/home.png",
    render: () => <Work />,
    ld: [crumbs(["Home", "/"], ["Work", "/work"]), { "@type": "CollectionPage", url: absolute("/work"), name: "Work", about: { "@id": personId }, hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.name, url: absolute("/work/" + p.slug) })) }],
  },
  ...projects.map((project) => ({
    path: "/work/" + project.slug,
    title: `${project.name}: ${project.search.title} | Isaac Makinde`,
    description: project.search.description,
    image: `/og/${project.slug}.png`,
    type: "article",
    render: () => <CaseStudy project={project} />,
    ld: [
      crumbs(["Home", "/"], ["Work", "/work"], [project.name, "/work/" + project.slug]),
      {
        "@type": "SoftwareSourceCode", name: project.name, description: project.summary, url: absolute("/work/" + project.slug),
        image: absolute(project.image.src), codeRepository: project.links.source, programmingLanguage: project.stack.filter((s) => /^(TypeScript|Solidity|Rust|Python|Go|Clarity)$/.test(s)),
        keywords: project.keywords, creativeWorkStatus: project.status,
        [{ hashguard: "contributor", stealthbridge: "creator" }[project.slug] || "author"]: { "@type": "Person", "@id": personId, name: person.name },
      },
    ],
  })),
  {
    path: "/open-source",
    title: "Open source: merged pull requests | Isaac Makinde",
    description: `${pulls.length} merged pull requests across ${repoCount} repositories, including the Ethereum clients Besu and Erigon and many Soroban projects on Stellar.`,
    image: "/og/open-source.png",
    render: () => <OpenSource />,
    ld: [crumbs(["Home", "/"], ["Open source", "/open-source"])],
  },
];

export const notFound = {
  path: "/404",
  title: "Page not found | Isaac Makinde",
  description: "This page does not exist.",
  image: "/og/home.png",
  noindex: true,
  render: () => <NotFound />,
  ld: [],
};

const clean = (path) => path.replace(/\/+$/, "") || "/";
export const match = (path) => routes.find((r) => r.path === clean(path)) || notFound;

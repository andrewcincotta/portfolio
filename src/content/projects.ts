import type { Lens, Track } from "@/lib/lens";

/**
 * Featured projects. Each one gets a card on the home page and a page at /projects/<slug>.
 * Forks describe only the work done in them; private repos get no link.
 */

export type ProjectPart = {
  title: string;
  stack: string;
  body: string;
  href?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Plain-English card text. */
  summary: string;
  period: string;
  role: string;
  stack: string[];
  tracks: Track[];
  stats: { value: string; label: string }[];
  links: { label: string; href: string }[];
  /** Project page body. */
  overview: string[];
  parts: ProjectPart[];
  highlights: string[];
  related?: { title: string; body: string; href?: string };
};

const gh = (repo: string) => `https://github.com/andrewcincotta/${repo}`;

export const projects: Project[] = [
  {
    slug: "medication-timeline",
    title: "Medication timeline",
    summary:
      "Turns Apple Health and Medisafe exports into a clean, queryable medication history that I host myself.",
    period: "2026",
    role: "Sole developer",
    stack: ["Python", "FastAPI", "SQLite", "Docker", "nginx", "MCP"],
    tracks: ["engineering"],
    stats: [
      { value: "38", label: "commits" },
      { value: "2", label: "data sources" },
    ],
    links: [
      { label: "apple-health-medications", href: gh("apple-health-medications") },
      { label: "med-tracker", href: gh("med-tracker") },
    ],
    overview: [
      "Apple Health and Medisafe export medication logs as flat CSV files. This project turns those exports into one durable, queryable history that I host myself.",
      "It follows the same pattern as reconciliation work in finance: ingest the raw files, keep the originals, transform them into a consistent shape, and reconcile new rows against what is already recorded.",
    ],
    parts: [
      {
        title: "apple-health-medications",
        stack: "Python · FastAPI · SQLite · nginx · Docker Compose",
        body: "Ingests Apple Health and Medisafe CSV exports, keeps raw snapshots, transforms them, and reconciles rows into a durable SQLite timeline. Includes a web UI with login and medication editing, a zip backup endpoint, and an MCP server so an LLM can query the history.",
        href: gh("apple-health-medications"),
      },
      {
        title: "med-tracker",
        stack: "FastAPI · SQLAlchemy · Alembic · React · Docker",
        body: "An earlier self-hosted logger for as-needed (PRN) medications.",
        href: gh("med-tracker"),
      },
    ],
    highlights: [
      "Designing an ingest → transform → reconcile pipeline",
      "Shipping a self-hosted app with Docker Compose",
      "Exposing data to LLMs through an MCP server",
    ],
  },
  {
    slug: "life360-web-ui",
    title: "Life360 Web UI",
    summary:
      "A self-hosted web dashboard for a Life360 family circle: a FastAPI service over the unofficial Life360 API and a React + TypeScript map front end.",
    period: "2025",
    role: "Sole developer",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Leaflet"],
    tracks: ["engineering"],
    stats: [
      { value: "55", label: "commits" },
      { value: "3", label: "GitHub stars" },
    ],
    links: [{ label: "GitHub", href: gh("Life360-Web-UI") }],
    overview: [
      "A monorepo with two apps: a FastAPI backend that talks to the unofficial Life360 API and exposes clean REST endpoints, and a React front end that shows everyone in a circle on a live map.",
    ],
    parts: [
      {
        title: "Backend",
        stack: "Python · FastAPI",
        body: "REST routers for circles, locations and analytics on top of the unofficial Life360 API.",
      },
      {
        title: "Frontend",
        stack: "React · TypeScript · Vite · Leaflet",
        body: "A live member map with light, dark and satellite layers that persist when you switch circles.",
      },
      {
        title: "Tooling",
        stack: "pnpm",
        body: "55 commits over the project; moved the front end from npm to pnpm.",
      },
    ],
    highlights: [
      "Wrapping an undocumented API in a typed REST service",
      "Building an interactive map UI in React and TypeScript",
      "Structuring a two-app monorepo",
    ],
    related: {
      title: "Triangular-inator",
      body: "An earlier Python logger that saves circle locations to daily CSV files and emails updates to the group.",
      href: gh("Triangular-inator"),
    },
  },
  {
    slug: "macos-window-stack",
    title: "macOS window-management stack",
    summary:
      "Keeps my tiling setup running on macOS 27: a port of the yabai window manager that upstream doesn't support yet, new features for yabai-dockstack, and my own Raycast extension.",
    period: "2026",
    role: "Fork maintainer and contributor",
    stack: ["C", "Objective-C", "Swift", "TypeScript", "Raycast"],
    tracks: ["engineering"],
    stats: [
      { value: "4", label: "repos" },
      { value: "48", label: "commits" },
    ],
    links: [
      { label: "yabai (macOS 27 port)", href: gh("yabai-c") },
      { label: "yabai-dockstack", href: gh("yabai-dockstack") },
      { label: "yabai-plus", href: gh("yabai-plus-raycast-extension") },
      { label: "JankyBorders", href: gh("JankyBorders") },
    ],
    overview: [
      "I work in a keyboard-driven tiling window manager every day. When macOS 27 shipped, the open-source project behind it, yabai, didn't support the new release yet: switching, creating and moving desktops silently stopped working.",
      "Rather than wait, I patched it myself, then kept improving the tools I run alongside it.",
    ],
    parts: [
      {
        title: "yabai: macOS 27 port",
        stack: "C · Objective-C",
        body: "Updated yabai's low-level hooks for the new macOS, building on another community fork's work for moving desktops between displays. Fixed a bug that left yabai convinced Mission Control was always open, and added a one-command script that builds, signs and safely swaps in new versions.",
        href: gh("yabai-c"),
      },
      {
        title: "yabai-dockstack: contributor",
        stack: "Swift",
        body: "23 commits to an open-source app that adds Dock window previews and an Alt-Tab-style switcher: new switcher shortcuts and scopes, the switcher on every display, desktop labels in previews, minimized windows that return to the right desktop, and event-driven updates instead of constant polling.",
        href: gh("yabai-dockstack"),
      },
      {
        title: "yabai-plus: my Raycast extension",
        stack: "TypeScript · Raycast",
        body: "Raycast commands for the window moves I make most: send windows between desktops and displays (including a “send back” command), restore minimized windows by desktop name, and resize a window to a percentage of the screen.",
        href: gh("yabai-plus-raycast-extension"),
      },
      {
        title: "JankyBorders: macOS 27 fix",
        stack: "C",
        body: "Applied the same Mission Control fix to the window-border tool I run alongside yabai.",
        href: gh("JankyBorders"),
      },
    ],
    highlights: [
      "Debugging unfamiliar, undocumented systems code",
      "Getting a tool working on a new macOS release before the upstream project did",
      "Contributing features to someone else's codebase",
      "Building and maintaining my own tools",
    ],
  },
];

/** Project order per lens (by slug). */
export const PROJECT_ORDER: Record<Lens, string[]> = {
  all: ["medication-timeline", "life360-web-ui", "macos-window-stack"],
  finance: ["medication-timeline", "life360-web-ui", "macos-window-stack"],
  engineering: ["macos-window-stack", "life360-web-ui", "medication-timeline"],
};

export function projectsFor(lens: Lens): Project[] {
  const order = PROJECT_ORDER[lens];
  return [...projects].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

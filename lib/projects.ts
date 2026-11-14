import type { ServiceId } from "./services";

export type MockVariant = "browser" | "phone" | "chat" | "dashboard";

/** A picture on a project page: either a real image file or generated placeholder art. */
export type Media =
  | { kind: "mock"; variant: MockVariant; seed: number; caption: string }
  | { kind: "image"; src: string; alt: string; width: number; height: number; caption: string };

/**
 * Per-project styling. The project page reads only from this object,
 * so future styling controls can edit it without touching the page code.
 */
export type ProjectTheme = {
  /** Main highlight color for the page. */
  accent: string;
  /** Secondary color used in gradients and glows. */
  glow: string;
  /** "split" puts facts beside the story, "stacked" puts them above it. */
  layout: "split" | "stacked";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: ServiceId;
  year: number;
  client: string;
  services: string[];
  stack: string[];
  summary: string;
  sections: { heading: string; body: string[] }[];
  cover: Media;
  gallery: Media[];
  theme: ProjectTheme;
  /** Test projects carry placeholder content and are labelled as such in the UI. */
  demo: boolean;
};

export const categoryLabels: Record<ServiceId, string> = {
  web: "Website",
  app: "Web application",
  mobile: "Mobile app",
  bot: "Bot",
};

// All four entries are test projects with placeholder content.
export const projects: Project[] = [
  {
    slug: "helix-commerce",
    title: "Helix Commerce",
    tagline: "A storefront rebuilt around speed.",
    category: "web",
    year: 2026,
    client: "Test client",
    services: ["Design", "Frontend", "CMS setup"],
    stack: ["Next.js", "TypeScript", "Headless CMS"],
    summary:
      "Test project. A fictional online store moved from a slow template to a custom storefront with a product catalogue the client edits on their own.",
    sections: [
      {
        heading: "The problem",
        body: [
          "The old store took too long to open on a phone, and every catalogue change went through a developer. Seasonal launches kept slipping.",
          "The brief was short: make it fast, make it editable, keep the checkout the customers already trust.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A storefront that renders product pages ahead of time and updates them the moment the catalogue changes. Editors work in a content system with live preview.",
          "Filters, search and cart run without full page reloads, so browsing feels immediate.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "This is placeholder text for the result of a test project. Replace it with measured results from a real engagement.",
        ],
      },
    ],
    cover: { kind: "mock", variant: "browser", seed: 3, caption: "Storefront home" },
    gallery: [
      { kind: "mock", variant: "browser", seed: 3, caption: "Storefront home" },
      { kind: "mock", variant: "browser", seed: 11, caption: "Product page" },
      { kind: "mock", variant: "dashboard", seed: 5, caption: "Catalogue editor" },
      { kind: "mock", variant: "phone", seed: 8, caption: "Mobile checkout" },
    ],
    theme: { accent: "#5cc8ff", glow: "#0466c8", layout: "split" },
    demo: true,
  },
  {
    slug: "orbit-ops",
    title: "Orbit Ops",
    tagline: "One screen for a logistics team's whole day.",
    category: "app",
    year: 2026,
    client: "Test client",
    services: ["Product scoping", "Frontend", "Backend"],
    stack: ["React", "Node.js", "PostgreSQL"],
    summary:
      "Test project. A fictional operations dashboard that replaces a tangle of spreadsheets with live shipment tracking, roles and alerts.",
    sections: [
      {
        heading: "The problem",
        body: [
          "Dispatchers were tracking shipments across several spreadsheets and a group chat. Nobody had the full picture, and late deliveries surfaced only after a customer called.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A web application with a live board of every shipment, filters per region and an alert the moment a delivery falls behind.",
          "Managers, dispatchers and drivers each see a view built for their job, with permissions to match.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "This is placeholder text for the result of a test project. Replace it with measured results from a real engagement.",
        ],
      },
    ],
    cover: { kind: "mock", variant: "dashboard", seed: 2, caption: "Live shipment board" },
    gallery: [
      { kind: "mock", variant: "dashboard", seed: 2, caption: "Live shipment board" },
      { kind: "mock", variant: "dashboard", seed: 9, caption: "Regional report" },
      { kind: "mock", variant: "browser", seed: 6, caption: "Driver view" },
    ],
    theme: { accent: "#ffa63d", glow: "#0353a4", layout: "stacked" },
    demo: true,
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness",
    tagline: "Training plans that fit in a pocket.",
    category: "mobile",
    year: 2025,
    client: "Test client",
    services: ["Interface design", "iOS and Android build", "Store release"],
    stack: ["React Native", "TypeScript", "Push notifications"],
    summary:
      "Test project. A fictional fitness studio app for booking classes, following a plan and tracking progress, released on both stores from one codebase.",
    sections: [
      {
        heading: "The problem",
        body: [
          "Members booked classes by phone and tracked workouts on paper. The studio wanted one app that covered both and worked in a basement gym with no signal.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A mobile app with class booking, a daily plan and progress rings. Workouts are stored on the device and sync when the connection returns.",
          "Reminders arrive as push notifications the member can tune or switch off.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "This is placeholder text for the result of a test project. Replace it with measured results from a real engagement.",
        ],
      },
    ],
    cover: { kind: "mock", variant: "phone", seed: 4, caption: "Daily plan" },
    gallery: [
      { kind: "mock", variant: "phone", seed: 4, caption: "Daily plan" },
      { kind: "mock", variant: "phone", seed: 13, caption: "Class booking" },
      { kind: "mock", variant: "dashboard", seed: 7, caption: "Studio admin" },
    ],
    theme: { accent: "#7df0c8", glow: "#023e7d", layout: "split" },
    demo: true,
  },
  {
    slug: "relay-support-bot",
    title: "Relay",
    tagline: "A support bot that knows when to call a human.",
    category: "bot",
    year: 2025,
    client: "Test client",
    services: ["Conversation design", "Bot build", "CRM integration"],
    stack: ["Node.js", "Telegram Bot API", "Webhooks"],
    summary:
      "Test project. A fictional messenger bot that answers order questions, books callbacks and hands the conversation to a person when it gets stuck.",
    sections: [
      {
        heading: "The problem",
        body: [
          "The support inbox was mostly the same five questions. Answers were slow at night and on weekends, when most orders came in.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A bot that looks up orders, changes delivery slots and answers common questions in the messenger customers already use.",
          "When it cannot help, it passes the full conversation to a support agent, so the customer never repeats themselves.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "This is placeholder text for the result of a test project. Replace it with measured results from a real engagement.",
        ],
      },
    ],
    cover: { kind: "mock", variant: "chat", seed: 1, caption: "Order lookup conversation" },
    gallery: [
      { kind: "mock", variant: "chat", seed: 1, caption: "Order lookup conversation" },
      { kind: "mock", variant: "chat", seed: 10, caption: "Handover to an agent" },
      { kind: "mock", variant: "dashboard", seed: 12, caption: "Conversation log" },
    ],
    theme: { accent: "#c79bff", glow: "#0466c8", layout: "stacked" },
    demo: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

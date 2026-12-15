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
  /** Public address of the finished work. Shows a "Visit the live site" button when set. */
  url?: string;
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

// TODO: replace every screenshotPending() below with real screenshots before publishing.
const screenshotPending = (variant: MockVariant, seed: number): Media => ({
  kind: "mock",
  variant,
  seed,
  caption: "Placeholder art, screenshot to come",
});

export const projects: Project[] = [
  {
    slug: "precision-tech-hvac",
    title: "Precision Tech HVAC",
    tagline: "A heating and cooling company's website, built around the service request.",
    category: "web",
    year: 2026,
    client: "Precision Tech LLC",
    url: "https://precisiontechhvac.com",
    services: ["Design", "Frontend", "Backend", "Admin area"],
    stack: ["React", "Tailwind CSS", "Node.js", "Express"],
    summary:
      "A company website for a residential HVAC contractor. It explains each service in plain terms and takes a homeowner from a broken furnace to a submitted service request in a few steps.",
    sections: [
      {
        heading: "The client",
        body: [
          "Precision Tech LLC installs and repairs heating and cooling systems in private homes, with emergency service around the clock. Its visitors range from people comparing the cost of a new unit to people whose heating has just stopped.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A site with a dedicated page for each line of work: installation, air conditioning repair, heating, emergency service and thermostats. The pages answer the questions homeowners ask first, such as the signs that a system needs repair and how a heat pump compares with a furnace.",
          "A request form collects contact details, the type of service and a description of the problem, then confirms that the company will reply within 24 hours. The form is linked from the main menu, so it is one click away on every page.",
        ],
      },
      {
        heading: "Behind the scenes",
        body: [
          "The owner has a password-protected admin area for the project gallery. Photos of finished jobs can be uploaded, described, edited and removed there without calling a developer.",
        ],
      },
    ],
    cover: screenshotPending("browser", 3),
    gallery: [screenshotPending("browser", 3)],
    theme: { accent: "#5cc8ff", glow: "#0466c8", layout: "split" },
    demo: false,
  },
  {
    slug: "gymbro",
    title: "GymBro",
    tagline: "A training log that shows whether the work is paying off.",
    category: "app",
    year: 2026,
    client: "In-house product",
    url: "https://gymbroapp.replit.app",
    services: ["Product design", "Frontend", "Data and sign-in", "Analytics"],
    stack: ["Angular", "Firebase", "Chart.js"],
    summary:
      "A web application for people who lift. Members log their workouts week by week, reuse the routines they repeat, and see their progress, records and body weight on one dashboard.",
    sections: [
      {
        heading: "The idea",
        body: [
          "Logging a workout should take less time than resting between sets. GymBro is built around that: pick an exercise, enter the sets, move on. The app turns those entries into something worth looking back at.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A weekly training log for lifting and cardio, with reps, weight, time and heart rate. A day or a whole week can be saved as a set and dropped onto a later day or week.",
          "Analytics break training down by exercise and by muscle group over a chosen date range, and a records page keeps the personal best for every exercise logged.",
          "Body weight has its own tracker. Set a goal and a target date, and the app shows the current pace and a projected finish date.",
        ],
      },
      {
        heading: "Details that matter",
        body: [
          "Members can sign in with an email address or a Google account, and add friends to keep each other honest. Units, muscle groups and the light or dark theme are all adjustable.",
          "A changelog inside the app lists what shipped in each release.",
        ],
      },
    ],
    cover: screenshotPending("dashboard", 2),
    gallery: [screenshotPending("dashboard", 2)],
    theme: { accent: "#7df0c8", glow: "#023e7d", layout: "stacked" },
    demo: false,
  },
  {
    slug: "neman-remodeling",
    title: "Neman LLC",
    tagline: "A remodeling contractor's work, shown before and after.",
    category: "web",
    year: 2026,
    client: "Neman LLC",
    url: "https://nemanllc.replit.app",
    services: ["Design", "Frontend", "Backend", "Photo portfolio"],
    stack: ["React", "Tailwind CSS", "Node.js", "Express"],
    summary:
      "A website for a home remodeling company whose best argument is its finished work. The site puts 49 completed projects up front and gives visitors one clear next step: request a free estimate.",
    sections: [
      {
        heading: "The client",
        body: [
          "Neman LLC remodels bathrooms, kitchens, fireplaces and staircases. Homeowners choosing a contractor want to see real rooms, so the photos had to carry the site.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "A portfolio of 49 projects that visitors can filter by type, from master bathrooms and kitchen backsplashes to saunas and staircases. Each project opens into its own photo set, and twelve of them show the space before and after the work.",
          "A services page explains each kind of remodel and how a job runs, from the first consultation to the final walkthrough.",
        ],
      },
      {
        heading: "From visitor to estimate",
        body: [
          "The estimate form asks for the project type and a short description, and the page spells out what happens next: a review, a consultation and a detailed estimate.",
        ],
      },
    ],
    cover: screenshotPending("browser", 11),
    gallery: [screenshotPending("browser", 11)],
    theme: { accent: "#ffa63d", glow: "#0353a4", layout: "split" },
    demo: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

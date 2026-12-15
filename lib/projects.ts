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

/** A screenshot stored in public/portfolio. Sizes other than 1920x1200 must be passed in. */
const shot = (file: string, caption: string, alt: string, width = 1920, height = 1200): Media => ({
  kind: "image",
  src: `/portfolio/${file}.webp`,
  alt,
  width,
  height,
  caption,
});

const precisionTechHome = shot(
  "precision-tech-home",
  "Home page",
  "Precision Tech home page with a service van, the headline Expert Residential HVAC Installation and Repair, and a Request Service button",
);

const gymbroWeight = shot(
  "gymbro-weight",
  "Body weight against the goal, with a projected finish date",
  "GymBro analytics page with a body weight trend line, the planned pace, and tiles for current weight, goal and projected date",
  1856,
  900,
);

const nemanHome = shot(
  "neman-home",
  "Home page",
  "Neman LLC home page with a remodeled bathroom behind the headline Transform Your Home with Expert Remodeling",
);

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
    cover: precisionTechHome,
    gallery: [
      shot(
        "precision-tech-services",
        "Services, each with its own page",
        "Five service cards: HVAC installation, air conditioning repair, heating, emergency service and thermostat installation",
      ),
      shot(
        "precision-tech-request",
        "Service request form",
        "Request Service form with fields for name, email, phone, service needed and a description",
      ),
      precisionTechHome,
    ],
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
      "A web application for people who lift. Members log their workouts week by week, reuse the routines they repeat, and follow their progress, records and body weight over time.",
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
    cover: gymbroWeight,
    gallery: [
      shot(
        "gymbro-weeks",
        "A training week at a glance",
        "GymBro week view with seven day columns listing exercises, sets, reps and weights",
        1856,
        913,
      ),
      gymbroWeight,
      shot(
        "gymbro-totals",
        "Training totals, broken down by exercise",
        "GymBro totals for training days, sets, reps and weight lifted, above a table ranking exercises by volume",
        1852,
        901,
      ),
      shot(
        "gymbro-sets",
        "Saved day and week routines",
        "GymBro sets page with a saved chest day and a saved seven-day week",
        1856,
        909,
      ),
      shot(
        "gymbro-workouts",
        "Exercise library, grouped by muscle",
        "GymBro workouts page with exercises grouped under cardio, legs, shoulders and arms",
        1859,
        902,
      ),
    ],
    theme: { accent: "#c79bff", glow: "#0466c8", layout: "stacked" },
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
    cover: nemanHome,
    gallery: [
      shot(
        "neman-portfolio",
        "Project portfolio, filtered by room",
        "Neman LLC portfolio filtered to master bathrooms, showing a grid of finished bathroom photos",
      ),
      shot(
        "neman-viewer",
        "Project viewer with a before and after switch",
        "A finished master bathroom open in the project viewer, with Before and After buttons above the photo",
      ),
      shot(
        "neman-services",
        "Services on the home page",
        "Bathroom and kitchen remodeling cards, each with a large photo and a short description",
      ),
      shot(
        "neman-estimate",
        "Free estimate form",
        "Request Free Estimate page with a form beside a three-step explanation of what happens next",
      ),
      nemanHome,
    ],
    theme: { accent: "#ffa63d", glow: "#0353a4", layout: "split" },
    demo: false,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

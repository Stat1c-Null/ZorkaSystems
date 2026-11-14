export type ServiceId = "web" | "app" | "mobile" | "bot";

export type Service = {
  id: ServiceId;
  title: string;
  short: string;
  pitch: string;
  deliverables: string[];
  stack: string[];
};

// Draft copy: adjust deliverables and stack to match what the team actually offers.
export const services: Service[] = [
  {
    id: "web",
    title: "Websites",
    short: "Landing pages, company sites and online stores that load fast and read clearly.",
    pitch:
      "A site that explains what you do in seconds and gives visitors one obvious next step. We design it, write the code, connect the content system and put it live.",
    deliverables: [
      "Design tailored to your brand",
      "Responsive build for phone, tablet and desktop",
      "Content editing you can use without a developer",
      "Search and performance groundwork",
    ],
    stack: ["Next.js", "React", "TypeScript", "Headless CMS"],
  },
  {
    id: "app",
    title: "Web applications",
    short: "Dashboards, portals and internal tools with real logic behind the screen.",
    pitch:
      "When a spreadsheet stops being enough. We build the application your team or your customers sign in to: accounts, roles, data, payments and the integrations that hold it together.",
    deliverables: [
      "Product scoping and clickable prototype",
      "Frontend, backend and database",
      "Sign-in, roles and permissions",
      "Hosting, monitoring and handover",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "REST and GraphQL APIs"],
  },
  {
    id: "mobile",
    title: "Mobile apps",
    short: "iOS and Android apps from first prototype to store release.",
    pitch:
      "An app people keep on their home screen. We take it from interface design through build and testing to App Store and Google Play submission, then keep it updated.",
    deliverables: [
      "Interface design for iOS and Android",
      "One codebase or native builds, chosen per project",
      "Push notifications, offline mode, device features",
      "Store submission and release updates",
    ],
    stack: ["React Native", "Swift", "Kotlin", "Push and analytics services"],
  },
  {
    id: "bot",
    title: "Bots and automation",
    short: "Chat bots and background workers that handle the repetitive part of the job.",
    pitch:
      "Support answers, order updates, bookings, internal alerts. We build bots for the messengers your customers already use and wire them into your systems.",
    deliverables: [
      "Conversation design and fallback paths",
      "Telegram, Discord, Slack and web chat bots",
      "Connections to your CRM, payments and databases",
      "Admin view to see what the bot is doing",
    ],
    stack: ["Node.js", "Python", "Messenger APIs", "Webhooks and queues"],
  },
];

export const process = [
  {
    title: "Discover",
    body: "We map your goal, your users and your constraints. You get a written scope and an estimate.",
  },
  {
    title: "Design",
    body: "Flows first, then the interface. You click through a prototype before any code is written.",
  },
  {
    title: "Build",
    body: "Short cycles with a preview link you can open any day to see exactly where things stand.",
  },
  {
    title: "Launch",
    body: "We deploy, watch the first weeks closely and hand over everything: code, access and docs.",
  },
];

// The App Store at /apps. Facts come from each app's README / source in ../JobRadar and ../DualMouse.
// Pricing isn't decided yet: `price: null` shows "Coming soon" and the Get sheet offers a launch email.
// When an app goes on sale, set `price` (e.g. "$9") and `checkoutUrl`.

export type AppFeature = { title: string; body: string };

export type StoreApp = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  icon: string;
  /** Two colours from the icon, used for the app's hero gradient. */
  tint: [string, string];
  price: string | null;
  checkoutUrl?: string;
  version: string;
  size: string;
  requires: string;
  chips: string;
  languages: string;
  description: string[];
  features: AppFeature[];
  howItWorks: string[];
  whatsNew: string;
  privacy: { title: string; body: string };
  screenshots: { src: string; alt: string }[];
  demo?: "dualmouse";
};

export const apps: StoreApp[] = [
  {
    slug: "jobradar",
    name: "JobRadar",
    subtitle: "Find jobs you can apply to directly",
    category: "Productivity",
    icon: "/apps/jobradar/icon.png",
    tint: ["#6c6cf0", "#1e1b4b"],
    price: null,
    version: "1.0.0",
    size: "64 MB download",
    requires: "macOS 14 or later",
    chips: "Apple Silicon and Intel",
    languages: "Vietnamese",
    description: [
      "JobRadar scans ITviec, TopDev and the careers pages of about 87 companies in Ho Chi Minh City, then shows every matching job in one place, so you can apply on the company's own page instead of going through a recruiter.",
      "Out of the box it looks for Frontend and React, Product Engineer, Forward Deployed Engineer and AI-native fullstack roles in Ho Chi Minh City, with ready-made Google searches for each. Add a profile for any other role, such as Backend, Mobile or Data, and it searches for that too.",
    ],
    features: [
      {
        title: "Reads nine hiring systems",
        body: "Lever, Greenhouse, Ashby, Workable, SmartRecruiters, Recruitee, Breezy, BambooHR and Workday, plus hand-built careers pages, including WordPress and Next.js sites.",
      },
      {
        title: "Only new jobs look new",
        body: "Remembers when each job first appeared and marks it closed when it disappears, so the New label means new.",
      },
      {
        title: "Follow any company",
        body: "Paste a job link or a careers page. JobRadar recognises the kind of page and adds the company to every scan.",
      },
      {
        title: "Polite scanning",
        body: "Spaces out requests to each site and backs off when a site asks it to, so scans don't get blocked. A full scan of about 87 companies takes around two minutes.",
      },
      {
        title: "Built for the next step",
        body: "Each job has quick links to the company's careers page and its recruiters on LinkedIn, and you can mark jobs as applied or hidden.",
      },
      {
        title: "Everything in one app",
        body: "Node.js comes bundled inside, so there's nothing else to install. Your data stays on your Mac.",
      },
    ],
    howItWorks: [
      "Open JobRadar. It starts its own local server on a free port and stops it when you quit.",
      "Press Scan now (⌘K). The first scan records the jobs that are already open.",
      "From then on, jobs that appear are labelled New for three days.",
    ],
    whatsNew: "First release. Universal app with Node.js 26 LTS bundled, keyboard shortcuts, and a data folder you can open from the menu.",
    privacy: {
      title: "Data not collected",
      body: "JobRadar runs on your Mac and only contacts job sites. Your profiles, marks and history stay in ~/Library/Application Support/JobRadar.",
    },
    screenshots: [
      { src: "/apps/jobradar/jobs.jpg", alt: "Job list with filters, direct-apply labels and quick links" },
      { src: "/apps/jobradar/companies.jpg", alt: "Companies hiring for the selected role, with type and size" },
      { src: "/apps/jobradar/watch.jpg", alt: "Followed companies and the number of jobs each has in Ho Chi Minh City" },
    ],
  },
  {
    slug: "dualmouse",
    name: "DualMouse",
    subtitle: "A second mouse with a cursor of its own",
    category: "Utilities",
    icon: "/apps/dualmouse/icon.png",
    tint: ["#6b5cf0", "#1e1b4b"],
    price: null,
    version: "1.0.0",
    size: "1.7 MB",
    requires: "macOS 14 or later",
    chips: "Apple Silicon and Intel",
    languages: "Vietnamese",
    description: [
      "Plug in a second mouse and DualMouse gives it its own pointer, so two people, or your two hands, can point and click on the same screen.",
      "It lives in the menu bar. Turn it on and off from there, and set up each mouse in the control panel.",
    ],
    features: [
      {
        title: "One cursor per mouse",
        body: "Each external mouse can drive its own pointer, share the normal cursor, or be switched off.",
      },
      {
        title: "Remembers every mouse",
        body: "Settings are saved per mouse and per USB port, so two identical mice can behave differently.",
      },
      {
        title: "Can't lock you out",
        body: "DualMouse never touches the MacBook's own trackpad or keyboard. Turning it off gives every mouse back to macOS.",
      },
      {
        title: "One pointer per screen",
        body: "With more than one display, a single menu item gives each pointer its own screen to work on.",
      },
      {
        title: "Easy to tell apart",
        body: "Every extra pointer has its own colour and a small number badge, so you always know which mouse is which.",
      },
      {
        title: "Tiny and native",
        body: "A 1.7 MB menu-bar app written in Swift. It reads the mouse directly through IOKit and draws the second pointer itself.",
      },
    ],
    howItWorks: [
      "Plug in an extra mouse and open DualMouse from the menu bar.",
      "Give the mouse its own pointer in the control panel. The first external mouse gets one automatically.",
      "Move both. Each pointer clicks, scrolls and drags on its own.",
      "Turn it on or off from anywhere with ⌃⌥M.",
    ],
    whatsNew: "First release.",
    privacy: {
      title: "Data not collected",
      body: "DualMouse works offline. It reads your mice on your Mac and never connects to the internet.",
    },
    screenshots: [],
    demo: "dualmouse",
  },
];

export const appBySlug = (slug: string) => apps.find((a) => a.slug === slug);

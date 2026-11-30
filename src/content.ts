export type Fact = {
  readonly term: string;
  readonly detail: string;
  readonly href?: string;
};

export type SiteLink = {
  readonly label: string;
  readonly href: string;
};

export type Project = {
  readonly name: string;
  readonly summary: string;
  readonly detail: string;
  readonly facts: readonly Fact[];
  readonly links: readonly SiteLink[];
};

export const person = {
  name: "Leo Wong",
  role: "Full stack developer",
  place: "Sydney",
  email: "leoelicos@gmail.com",
  summary:
    "I build web applications and the services behind them. Live work includes ingré, a shopping list for home cooks, and apps for shopping, weather, films, books, typing and play.",
} as const;

export const skills = {
  web: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
  inProgress: ["Swift", "Kotlin"],
} as const;

export const projects: readonly Project[] = [
  {
    name: "ingré",
    summary:
      "A shopping list for the home cook. You pick recipes, mark what you already have, then tick items off at the shop. The sections follow an Australian supermarket.",
    detail:
      "The recipes are part of the website, so opening one does not wait on a server. Hearts and the list stay on that device. Sign-in and card payments are the only things on the API.",
    facts: [
      { term: "Live", detail: "ingre.vercel.app", href: "https://ingre.vercel.app/" },
      { term: "Stack", detail: "React, TypeScript, Node.js, Express, MongoDB" },
      { term: "Phone", detail: "iPhone and Android are not in the stores yet" },
    ],
    links: [
      { label: "Website", href: "https://ingre.vercel.app/" },
      { label: "Code", href: "https://github.com/leoelicos/ingre" },
    ],
  },
  {
    name: "kiddin’",
    summary:
      "A playful community for parents. You buy and sell baby gear, share confessions, and guess why everyone’s kid is mad.",
    detail:
      "Signed-in parents post a photo, a title and a short story. Marketplace posts also carry a price. The site is a React app on an Express API with Postgres.",
    facts: [
      { term: "Live", detail: "kiddin.onrender.com", href: "https://kiddin.onrender.com/" },
      { term: "Stack", detail: "React, TypeScript, Express, Postgres" },
    ],
    links: [
      { label: "Website", href: "https://kiddin.onrender.com/" },
      { label: "Code", href: "https://github.com/leoelicos/kiddin" },
    ],
  },
  {
    name: "shopr",
    summary:
      "A small shop you can browse, filter and search. Add things to a cart and pay with Stripe Checkout.",
    detail:
      "The storefront is a React app on a typed GraphQL API. The cart stays on the device. Orders are priced on the server and recorded in Postgres.",
    facts: [
      { term: "Live", detail: "shopr-seven.vercel.app", href: "https://shopr-seven.vercel.app/" },
      { term: "Stack", detail: "React, TypeScript, GraphQL, Postgres, Stripe" },
    ],
    links: [
      { label: "Website", href: "https://shopr-seven.vercel.app/" },
      { label: "Code", href: "https://github.com/leoelicos/shopr" },
    ],
  },
  {
    name: "moovee",
    summary:
      "Search any movie or series and watch its trailer. Results follow your typing, and the open title stays in the address so links are shareable.",
    detail:
      "The detail view has the plot, cast, ratings and a YouTube trailer. A watchlist and recent searches stay on the device. Missing posters get a titled placeholder.",
    facts: [
      { term: "Live", detail: "mooovee.vercel.app", href: "https://mooovee.vercel.app/" },
      { term: "Stack", detail: "React, TypeScript, Vite" },
    ],
    links: [
      { label: "Website", href: "https://mooovee.vercel.app/" },
      { label: "Code", href: "https://github.com/leoelicos/moovee" },
    ],
  },
  {
    name: "Readr",
    summary:
      "Search millions of books with Google Books and keep a personal reading shelf that follows you across devices.",
    detail:
      "Search results use a shareable address. Signed-in readers can save, sort and remove books, with undo if they change their mind.",
    facts: [
      { term: "Live", detail: "readr-murex.vercel.app", href: "https://readr-murex.vercel.app/" },
      { term: "Stack", detail: "React, TypeScript, Vite" },
    ],
    links: [
      { label: "Website", href: "https://readr-murex.vercel.app/" },
      { label: "Code", href: "https://github.com/leoelicos/readr" },
    ],
  },
  {
    name: "Clima",
    summary:
      "A weather dashboard for any city. You get current conditions, a 24-hour chart and a 5-day forecast, in a sky that changes with the weather.",
    detail:
      "Search as you type, save recent places on the device, and switch °C or °F. The chart has a text summary and a data table, so the numbers stay readable.",
    facts: [
      { term: "Live", detail: "leoelicos.github.io/clima", href: "https://leoelicos.github.io/clima/" },
      { term: "Stack", detail: "React, TypeScript, Vite" },
    ],
    links: [
      { label: "Website", href: "https://leoelicos.github.io/clima/" },
      { label: "Code", href: "https://github.com/leoelicos/clima" },
    ],
  },
  {
    name: "typr",
    summary:
      "A typing trainer with timed and word tests, live WPM and accuracy, and an on-screen keyboard that shows the next key.",
    detail:
      "Results include a speed chart and a mistakes heat map. History stays on the device and never leaves it.",
    facts: [
      { term: "Live", detail: "typr-zeta.vercel.app", href: "https://typr-zeta.vercel.app/" },
      { term: "Stack", detail: "React, TypeScript, Vite" },
    ],
    links: [
      { label: "Website", href: "https://typr-zeta.vercel.app/" },
      { label: "Code", href: "https://github.com/leoelicos/typr" },
    ],
  },
  {
    name: "Kiddle",
    summary:
      "A Wordle-style game for kids. Guess a four-letter word before the timer runs out, on a large on-screen keyboard.",
    detail:
      "Wins and losses stay on the device. It works on a phone in portrait and landscape, and a physical keyboard still works.",
    facts: [
      { term: "Live", detail: "leoelicos.github.io/kiddle", href: "https://leoelicos.github.io/kiddle/" },
      { term: "Stack", detail: "HTML, CSS, JavaScript" },
    ],
    links: [
      { label: "Website", href: "https://leoelicos.github.io/kiddle/" },
      { label: "Code", href: "https://github.com/leoelicos/kiddle" },
    ],
  },
];

export const contact = [
  { label: "leoelicos@gmail.com", href: "mailto:leoelicos@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/leoelicos" },
  { label: "GitHub", href: "https://github.com/leoelicos" },
  {
    label: "CV",
    href: "https://drive.google.com/file/d/1Z6-Ec7gif7m8Zc9oGTFRcGc_SKSbtbzV/view?usp=sharing",
  },
] satisfies readonly SiteLink[];

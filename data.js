/*
  All the work on the site lives here.
  To add a project: copy one block, give it a unique `slug`, put the files in /assets
  and list them under `tiles` (what shows in the grid) and `media` (the project page).

  disciplines: "graphic" | "motion" | "ux" | "web" | "photography"
  media items:  { img: "path", alt: "" }
                { video: "path", poster: "path" }
                { row: ["path", "path", ...], alt: "" }   // phone screens side by side
                { caption: "text" }                       // optional, after any item
*/

window.SITE = {
  name: "Andzile",
  fullName: "Andzile B. Dlamini",
  location: "Eswatini",
  linkedin: "https://www.linkedin.com/in/andzile-billy-dlamini-4029a6223/",
  caseStudies: "https://billydot.com",
  formAction: "https://formspree.io/f/mykgaqdk",
  hero: [
    { video: "assets/video/tini-ad-loop.mp4", poster: "assets/img/tini-ad-poster.jpg", slug: "tini-display-ad" },
    { video: "assets/video/lumina-sale-loop.mp4", poster: "assets/img/lumina-sale-poster.jpg", slug: "lumina" },
    { video: "assets/video/wordis-intentional-loop.mp4", poster: "assets/img/wordis-intentional-poster.jpg", slug: "wordis" }
  ]
};

window.DISCIPLINES = [
  { id: "all", label: "All work" },
  { id: "graphic", label: "Graphic design" },
  { id: "motion", label: "Motion" },
  { id: "ux", label: "UX & product" },
  { id: "web", label: "Web" },
  { id: "photography", label: "Photography" }
];

window.PROJECTS = [
  {
    slug: "tini-display-ad",
    title: "Tini Express display ad",
    kind: "Mall screen ad",
    year: 2026,
    disciplines: ["motion", "graphic"],
    tiles: [
      { cover: "assets/img/tini-ad-poster.jpg", video: "assets/video/tini-ad-loop.mp4" }
    ],
    meta: [
      ["Client", "Tini Express"],
      ["Format", "1080 × 1920, 15-second loop"],
      ["Placement", "Digital screen at the mall"]
    ],
    body: [
      "A 15-second looping ad for a digital screen at the mall. People walking past get three beats: what Tini Express is, which stores you can shop from, and a QR code with 20% off a first delivery.",
      "The QR code stays on screen the whole time, so anyone who stops can scan it, no matter which beat they walk in on."
    ],
    media: [
      { video: "assets/video/tini-ad.mp4", poster: "assets/img/tini-ad-poster.jpg" }
    ]
  },
  {
    slug: "referral",
    title: "Give 20%, get 20%",
    kind: "Tini Express referral program",
    year: 2026,
    disciplines: ["ux"],
    tiles: [
      { cover: "assets/img/referral-cover.jpg", hover: "assets/img/referral-02-referral-refer-tab.jpg", focus: "50% 40%" }
    ],
    meta: [
      ["Client", "Tini Express, live product"],
      ["Role", "Flow, reward logic and UX design"],
      ["Launched", "19 October 2026"],
      ["Tools", "Figma, PostHog"]
    ],
    body: [
      "Most new Tini Express customers already hear about us from friends on WhatsApp, but that word of mouth was invisible and unrewarded. I planned and designed the company's first referral program: the reward logic, the sharing and sign-up flow, and how discounts apply at checkout.",
      "Every customer gets a personal invite link. A friend who signs up with it gets 20% off their first delivery, and once that order is paid, the person who invited them gets 20% off too. Discounts sit on the account and apply with a checkbox, so nobody types a code.",
      "44 new accounts came through referral links in the first three and a half weeks."
    ],
    link: ["Read the full case study", "https://billydot.com/Referral.html"],
    media: [
      { img: "assets/img/referral-cover.jpg", alt: "Referral screens on two phones" },
      { row: [
        "assets/img/referral-01-menu-refer-a-friend.jpg",
        "assets/img/referral-02-referral-refer-tab.jpg",
        "assets/img/referral-04-signup-autofilled-code.jpg",
        "assets/img/referral-06-checkout-20-discount.jpg",
        "assets/img/referral-08-order-active-discount.jpg"
      ], alt: "Referral flow screens" },
      { caption: "Menu, invite link, sign-up with the code filled in, checkout, and the active discount on an order." },
      { img: "assets/img/referral-flow.jpg", alt: "Referral user flow" }
    ]
  },
  {
    slug: "lumina",
    title: "Lumina Vitamin C",
    kind: "Instagram story ads",
    disciplines: ["graphic", "motion"],
    tiles: [
      { cover: "assets/img/lumina-sale-poster.jpg", video: "assets/video/lumina-sale-loop.mp4", label: "24-hour sale" }
    ],
    meta: [
      ["Role", "Graphic designer"],
      ["Format", "Instagram Story, 1080 × 1920"],
      ["Time", "1 week"],
      ["Tools", "Illustrator, Photoshop"]
    ],
    body: [
      "Story ads for a limited-time Vitamin C collection sale: 20% off for 24 hours with the code LUMINA20.",
      "The offer, the products and the deadline all land in the first few seconds, before the viewer taps away."
    ],
    media: [
      { video: "assets/video/lumina-sale.mp4", poster: "assets/img/lumina-sale-poster.jpg" },
      { video: "assets/video/lumina-story.mp4", poster: "assets/img/lumina-story-poster.jpg" },
      { img: "assets/img/lumina-brief.jpg", alt: "Design brief" },
      { img: "assets/img/lumina-moodboard.jpg", alt: "Moodboard" },
      { img: "assets/img/lumina-assets.jpg", alt: "Assets" },
      { img: "assets/img/lumina-mockup.jpg", alt: "The ad mocked up on a phone" }
    ]
  },
  {
    slug: "zentra",
    title: "Zentra wallet onboarding",
    kind: "Mobile banking sign-up",
    disciplines: ["ux"],
    tiles: [
      { cover: "assets/img/onboarding-cover.jpg", hover: "assets/img/onboarding-19-account-created.jpg", focus: "55% 50%" }
    ],
    meta: [
      ["Role", "UX/UI designer"],
      ["Time", "4 weeks"],
      ["Tools", "Figma, Google Forms, Notion"],
      ["Result", "90% of about 15 testers finished without help"]
    ],
    body: [
      "A redesign of a mobile wallet's sign-up. New users were getting lost in banking jargon, couldn't tell whether the app was safe, and spent more than two minutes getting through identity checks.",
      "I rewrote the flow in plain language, put a security cue at every step, and shortened the ID check, from research and affinity mapping through to a tested high-fidelity prototype."
    ],
    link: ["Read the full case study", "https://billydot.com/onboarding.html"],
    media: [
      { img: "assets/img/onboarding-cover.jpg", alt: "Onboarding screens on phones" },
      { row: [
        "assets/img/onboarding-02-welcome.jpg",
        "assets/img/onboarding-07-about-you.jpg",
        "assets/img/onboarding-11-pin.jpg",
        "assets/img/onboarding-13-biometric-scan.jpg",
        "assets/img/onboarding-19-account-created.jpg"
      ], alt: "Onboarding screens" },
      { img: "assets/img/onboarding-flow.jpg", alt: "User flow" },
      { img: "assets/img/onboarding-lofi.jpg", alt: "Low-fidelity wireframes" }
    ]
  },
  {
    slug: "spotify",
    title: "Spotify: let it take you there",
    kind: "Self-initiated campaign",
    disciplines: ["graphic"],
    tiles: [
      { cover: "assets/img/spotify-poster.jpg", hover: "assets/img/spotify-lounge.jpg" }
    ],
    meta: [
      ["Role", "Graphic & motion designer"],
      ["Time", "1 week"],
      ["Tools", "Illustrator, Photoshop, After Effects"]
    ],
    body: [
      "A concept campaign about music as a journey of self-discovery. Every new track you find is a stop along the way, and Spotify is the plane that gets you there.",
      "You pick the destination; Spotify handles the flight."
    ],
    media: [
      { img: "assets/img/spotify-poster.jpg", alt: "Spotify campaign poster" },
      { img: "assets/img/spotify-lounge.jpg", alt: "The lounge" },
      { img: "assets/img/spotify-move.jpg", alt: "On the move" },
      { img: "assets/img/spotify-flight.jpg", alt: "In flight" }
    ]
  },
  {
    slug: "wordis",
    title: "WordIs Marketing",
    kind: "Design internship",
    year: 2026,
    disciplines: ["motion", "graphic"],
    tiles: [
      { cover: "assets/img/wordis-intentional-poster.jpg", video: "assets/video/wordis-intentional-loop.mp4", label: "Intentional 360 reel" },
      { cover: "assets/img/wordis-boosting.jpg", hover: "assets/img/wordis-engagement.jpg", label: "Social posts" },
      { cover: "assets/img/wordis-talk-poster.jpg", video: "assets/video/wordis-talk-loop.mp4", label: "Talk Is Cheap reel" }
    ],
    meta: [
      ["Role", "Graphic & motion design intern"],
      ["Time", "4 months"],
      ["Tools", "Illustrator, Photoshop, After Effects"]
    ],
    body: [
      "Four months as the in-house graphic and motion design intern at a marketing agency. I made social posts and motion reels for the agency's own brand, including the Intentional 360 and Talk Is Cheap reels."
    ],
    media: [
      { video: "assets/video/wordis-intentional.mp4", poster: "assets/img/wordis-intentional-poster.jpg" },
      { video: "assets/video/wordis-talk.mp4", poster: "assets/img/wordis-talk-poster.jpg" },
      { img: "assets/img/wordis-boosting.jpg", alt: "Boosting without a strategy post" },
      { img: "assets/img/wordis-engagement.jpg", alt: "Engagement post" },
      { img: "assets/img/wordis-graphics.jpg", alt: "A selection of graphic work" }
    ]
  },
  {
    slug: "ekuphileni",
    title: "Ekuphileni prescriptions",
    kind: "Clinic app order flow",
    year: 2025,
    disciplines: ["ux"],
    tiles: [
      { cover: "assets/img/ekuphileni-cover.jpg", hover: "assets/img/ekuphileni-01-order-medication.jpg", focus: "40% 50%" }
    ],
    meta: [
      ["Client", "Ekuphileni Clinic, freelance"],
      ["Role", "UX designer, with a UI designer"],
      ["Time", "4 weeks"],
      ["Tools", "Figma"]
    ],
    body: [
      "How elderly and severely ill patients order and pay for medication from home, then collect it at the clinic once it's ready, with or without a prescription.",
      "I designed the flows and made sure every step stays easy to read, understand and complete for the people the app is for. Taken to a clickable high-fidelity prototype."
    ],
    link: ["Read the full case study", "https://billydot.com/Phile.html"],
    media: [
      { img: "assets/img/ekuphileni-cover.jpg", alt: "Ekuphileni screens on phones" },
      { row: [
        "assets/img/ekuphileni-01-order-medication.jpg",
        "assets/img/ekuphileni-03-nonp-product.jpg",
        "assets/img/ekuphileni-10-rx-patient-filled.jpg",
        "assets/img/ekuphileni-06-order-confirmation.jpg",
        "assets/img/ekuphileni-08-order-confirmed.jpg"
      ], alt: "Order flow screens" },
      { img: "assets/img/ekuphileni-wireframes.jpg", alt: "Wireframes" }
    ]
  },
  {
    slug: "sonrize",
    title: "Sonrize Consultancy",
    kind: "Landing page",
    year: 2026,
    disciplines: ["web", "ux"],
    tiles: [
      { cover: "assets/img/sonrize-cover.jpg", hover: "assets/img/sonrize-final.jpg", focus: "45% 50%" }
    ],
    meta: [
      ["Client", "Sonrize Consultancy, freelance"],
      ["Role", "UX & web designer"],
      ["Time", "2 weeks"],
      ["Tools", "Figma, Webflow"]
    ],
    body: [
      "A job placement agency with no online presence, losing clients who couldn't find or contact it. I designed and built a landing page that tells employers and job seekers what Sonrize does and gets them in touch in one step."
    ],
    link: ["Visit the site", "https://sonrizeconsultancy.org"],
    media: [
      { img: "assets/img/sonrize-cover.jpg", alt: "Sonrize site on a laptop" },
      { img: "assets/img/sonrize-process.jpg", alt: "Design process" },
      { img: "assets/img/sonrize-final.jpg", alt: "Final landing page" }
    ]
  }
];

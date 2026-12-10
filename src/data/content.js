/* ==========================================================
   All site copy, links and media in one place.
   Developers: edit text here — components only read from this file.
   ========================================================== */

/* All photos and the hero video are bundled locally in /public/media
   (originally from Pexels — free to use under the Pexels licence). */
const media = (file) => `${import.meta.env.BASE_URL}media/${file}`;

export const LINKS = {
  whatsapp: "https://wa.me/447941332938",
  youtube: "https://www.youtube.com/@LeehraveyGrowthAcademy",
  tiktok: "https://www.tiktok.com/@leeharveycreative",
  behance: "https://www.behance.net/leeharvey9",
  // TODO(dev): paste the full Facebook URL from the current site (profile.php?id=…)
  facebook: "https://www.facebook.com/",
  email: "info@leeharvey.co.uk",
  phoneDisplay: "+44 79 4133 2938",
};

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#solutions" },
  { label: "Approach", href: "#capabilities" },
  { label: "Pricing", href: "#packages" },
  { label: "Academy", href: "#academy" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  title: "Hello",
  greet: ["If you can imagine it,", "we can make it."],
  tag: "A London creative agency making social content, short-form video, AI content and websites that turn followers into customers.",
  primary: { label: "Book a free call", href: LINKS.whatsapp },
  secondary: { label: "See packages", href: "#packages" },
  note: "Free strategy call · Reply within 24 hours on WhatsApp",
  video: {
    label: "Watch first",
    caption: "Why brands grow with LeeHarvey",
    src: media("hero-video.mp4"),
    poster: media("hero-poster.jpg"),
  },
};

export const APPROACH = {
  title: ["We make brands", "impossible to", "scroll past."],
  lead: "Anyone can post.",
  body: "Creating content that connects with your audience and grows your business is the hard part. It takes strategy, craft and a team that cares.",
  image: { src: media("approach-studio.jpg"), alt: "Creative working at a laptop in a bright studio" },
  badge: "Your trusted creative partner",
  showreel: {
    image: { src: media("showreel-editor.jpg"), alt: "Video editor working across two monitors" },
    label: "Play showreel",
    caption: "Showreel 2026 · Video, social & AI content",
    href: LINKS.youtube,
  },
};

export const PLATFORMS = {
  title: ["Everywhere your", "customers are."],
  lede: "We plan, create and manage content across up to five platforms at once, and build the websites they all point to.",
  items: [
    { name: "Instagram", mark: "IG" },
    { name: "TikTok", mark: "TT" },
    { name: "YouTube", mark: "YT" },
    { name: "Facebook", mark: "FB" },
    { name: "LinkedIn", mark: "in" },
    { name: "WordPress", mark: "WP" },
    { name: "Threads", mark: "@" },
    { name: "Google Ads", mark: "G" },
  ],
};

/* Website screenshots that float on each project card.
   TODO(dev): these PNGs are missing on the live server (404). Put them in
   /public/media/portfolio/ and replace null with e.g. shot("coco.png"). */
// eslint-disable-next-line no-unused-vars
const shot = (file) => ({ src: media(`portfolio/${file}`), alt: "" });

export const WORK = {
  title: "Our work.",
  lede: "Brands we've helped get noticed — scroll to explore.",
  projects: [
    {
      tag: "Furniture · 2021",
      name: "Furniture brand.",
      text: "Product films that made craftsmanship impossible to scroll past.",
      image: { src: media("work-furniture.jpg"), alt: "Orange and blue designer chairs" },
      shot: null, // shot("coco.png") — Furniture brand website,
      tone: "sand",
    },
    {
      tag: "Delivery · 2021",
      name: "Delivery platform.",
      text: "Making fast feel effortless, and boosting app sign-ups.",
      image: { src: media("work-delivery.jpg"), alt: "Courier delivering on a scooter" },
      shot: null, // shot("twoagents.png") — Delivery platform website,
      tone: "mint",
    },
    {
      tag: "ViaMetrics · 2020",
      name: "ViaMetrics.",
      text: "B2B films that turned data into a clear story of growth.",
      image: { src: media("work-viametrics.jpg"), alt: "Analytics dashboard on a laptop" },
      shot: null, // shot("Viametrics_5%201.png") — ViaMetrics website,
      tone: "sage",
    },
    {
      tag: "Hotel · 2021",
      name: "Hotel.",
      text: "Capturing the lounge, the pool and the feeling, to grow direct bookings.",
      image: { src: media("work-hotel.jpg"), alt: "Hotel swimming pool at dusk" },
      shot: null, // shot("Daduo_10%204.png") — Hotel website,
      tone: "mint",
    },
    {
      tag: "Baby Light · 2024",
      name: "Baby Light.",
      text: "A calm bedtime story that built trust with parents.",
      image: { src: media("work-babylight.jpg"), alt: "Baby sleeping peacefully" },
      shot: null, // shot("Beetlo.png") — Baby light brand website,
      tone: "sand",
    },
  ],
  more: {
    tag: "Behance ↗",
    name: "See every project.",
    text: "Our full portfolio lives on Behance.",
    cta: "View portfolio",
    href: LINKS.behance,
  },
};

export const CAPABILITIES = {
  title: "Capabilities.",
  lede: "Creative-led, AI-accelerated.",
  items: [
    {
      name: "Strategy.",
      tone: "sand",
      image: { src: media("cap-strategy.jpg"), alt: "Team planning a content strategy" },
      points: ["Brand & content strategy.", "Trend & competitor insight.", "Ad scripts & concepts."],
    },
    {
      name: "Production.",
      tone: "mint",
      image: { src: media("cap-production.jpg"), alt: "Cinema camera in a studio" },
      points: ["Video, animation & b-roll.", "Social posts & ad editing.", "AI video & graphics."],
    },
    {
      name: "Growth.",
      tone: "sage",
      image: { src: media("cap-growth.jpg"), alt: "Social media apps on a phone" },
      points: ["Social media management.", "AI-driven analytics.", "Friendly, ongoing support."],
    },
  ],
};

export const SERVICES = {
  title: "What we",
  titleAccent: "make.",
  lede: "Six ways we help brands show up, stand out and grow — creative-led and AI-accelerated.",
  items: [
    { title: "Social media content.", text: "Scroll-stopping posts in any design style.", tags: ["Posts", "Carousels", "Any style"], tone: "mint", icon: "grid" },
    { title: "Short-form video.", text: "Animation, raw edits and b-roll for Reels, TikTok and Shorts.", tags: ["Reels", "TikTok", "Shorts"], tone: "sand", icon: "phoneVideo" },
    { title: "Ad video editing.", text: "Scripts and trend insights that make ads convert.", tags: ["Scripts", "Trend insight", "Conversion"], tone: "sage", icon: "target" },
    { title: "AI content creation.", text: "AI video and graphics built on what's trending now.", tags: ["AI video", "AI graphics", "Trends"], tone: "sand", icon: "sparkle" },
    { title: "Websites.", text: "WordPress business sites and personal brand websites, responsive and SEO-ready.", tags: ["WordPress", "Responsive", "SEO-ready"], tone: "sage", icon: "browser" },
    { title: "Growth & analytics.", text: "AI-driven data and marketing strategy.", tags: ["Analytics", "Strategy", "AI-driven"], tone: "mint", icon: "chart" },
  ],
  cta: { text: "Not sure where to start?", sub: "Tell us your goal and we'll build the mix.", label: "Let's talk", href: "#contact" },
};

export const PACKAGES = {
  title: "Packages.",
  lede: "Clear monthly plans for businesses, and one-off builds for personal brands.",
  tabs: [
    {
      id: "business",
      label: "Business",
      plans: [
        { name: "Basic.", price: "£75", suffix: "/month", desc: "For most businesses that want to start showing up online.",
          features: [["8 social media posts", "(any design style)"], ["3 short-form videos"], ["1 ad video edit", "with script & trend insights"], ["2 social platforms managed"]], cta: "Choose plan" },
        { name: "Standard.", price: "£120", suffix: "/month", desc: "For growing businesses looking for more content.",
          features: [["15 social media posts"], ["6 short-form videos"], ["2 ad video edits", "with scripts"], ["2 AI content creations"], ["3 platforms", "of your choice"]], cta: "Choose plan" },
        { name: "Premium.", price: "£220", suffix: "/month", badge: "Most popular", featured: true, desc: "For businesses that need premium content creation.",
          features: [["25 social media posts"], ["12 short-form videos"], ["4 ad video edits", "with scripts"], ["5 AI content creations"], ["4 social platforms managed"]], cta: "Choose plan" },
        { name: "Business Growth.", price: "£599", suffix: "/60 days", desc: "Advanced content management with AI-driven insights. Instalments available.",
          features: [["30 social media posts"], ["28 short-form videos"], ["8 ad video edits"], ["20 AI content creations"], ["Any 5 social platforms"], ["AI analytics & strategy"]], cta: "Choose plan" },
      ],
    },
    {
      id: "personal",
      label: "Personal & web",
      plans: [
        { name: "Pay as you go.", prefix: "from", price: "£4.99", desc: "Flexible pricing depending on style, duration and complexity.",
          features: [["Social post design", "from £4.99"], ["Short-form video edit", "from £9.99"], ["Long-form video edit", "from £6.99"], ["AI content creation", "from £19.99"]], cta: "Get started" },
        { name: "Starter website.", price: "£199", suffix: "/project", desc: "A WordPress website for small businesses.",
          features: [["Up to 5 pages"], ["Mobile-friendly design"], ["Basic SEO setup"], ["1 email account setup"], ["Domain & hosting guidance"]], cta: "Choose plan" },
        { name: "Premium custom.", price: "£499", suffix: "/one-time", badge: "Best value", featured: true, desc: "A fully tailored site with design, development and advanced features.",
          features: [["Up to 10 custom pages"], ["Tailored UI/UX & CMS"], ["SEO & Google Analytics"], ["CRM, chatbot & payment integration"], ["SSL + 6 months free maintenance"]], cta: "Choose plan" },
        { name: "Personal brand website.", price: "£299", suffix: "/project", desc: "A website built around you, for coaches, creators, consultants and founders.",
          features: [["Up to 6 pages", "(home, about, services, portfolio, blog, contact)"], ["Personal branding & custom design"], ["Booking or enquiry form"], ["Social feed & link-in-bio page"], ["Mobile-friendly & basic SEO"]], cta: "Choose plan" },
      ],
    },
  ],
};

export const ACADEMY = {
  title: "Growth Academy.",
  lede: "Free tips on content, editing and growth from the LeeHarvey team. Watch, learn, then let us do it for you.",
  items: [
    { platform: "YouTube", name: "LeeHarvey Growth Academy.", text: "Editing, AI content and growth tutorials, every week.", href: LINKS.youtube, image: { src: media("academy-youtube.jpg"), alt: "Video editing timeline" }, tone: "sand", big: true },
    { platform: "TikTok", name: "Behind the edit.", text: "Quick wins for short-form video.", href: LINKS.tiktok, image: { src: media("academy-tiktok.jpg"), alt: "Creator filming content at home" }, tone: "mint" },
    { platform: "Behance", name: "The portfolio.", text: "Every project, in full.", href: LINKS.behance, image: { src: media("academy-behance.jpg"), alt: "Creative studio desk" }, tone: "sage" },
  ],
};

export const CONTACT = {
  title: "Have a project?",
  titleAccent: "We're here to help.",
  studio: "Unit 2A, 2nd Floor, Cavendish House, 369 Burnt Oak Broadway",
  needs: ["Social media content", "Short-form & ad video", "AI content creation", "Website", "Business Growth package"],
};

export const FOOTER = {
  title: "Cheers",
  nav: NAV.filter((n) => n.label !== "Contact"),
  social: [
    { label: "Contact us.", href: "#contact" },
    { label: "YouTube.", href: LINKS.youtube },
    { label: "TikTok.", href: LINKS.tiktok },
    { label: "Facebook.", href: LINKS.facebook },
    { label: "Behance.", href: LINKS.behance },
    { label: "WhatsApp.", href: LINKS.whatsapp },
  ],
  newsletter: { title: "Get LeeHarvey in your inbox.", note: "We respect your inbox. Trends, tips and new work, once a month." },
  addressLines: ["Unit 2A, 2nd Floor, Cavendish House,", "369 Burnt Oak Broadway"],
  copyright: "Copyright © 2026 LeeHarvey Creative Agency. All rights reserved.",
};

/* Thumbnails that cycle in the floating showreel mini-player */
export const REEL_THUMBS = [media("work-delivery.jpg"), media("work-hotel.jpg"), media("work-furniture.jpg"), media("work-babylight.jpg")];

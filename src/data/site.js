// All site content lives here: edit text, prices, links and images without touching components.
// Images are hotlinked from Pexels (free licence) and leeharvey.co.uk. Before launch, download them
// into /public/images and switch these URLs to local paths (see README).

const pexels = (id, w = 1800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const contact = {
  email: 'info@leeharvey.co.uk',
  phone: '+44 79 4133 2938',
  whatsapp: 'https://wa.me/447941332938',
  address: ['Unit 2A, 2nd Floor, Cavendish House,', '369 Burnt Oak Broadway'],
};

export const social = {
  youtube: 'https://www.youtube.com/@LeehraveyGrowthAcademy',
  tiktok: 'https://www.tiktok.com/@leeharveycreative',
  facebook: 'https://www.facebook.com/profile.php?id=100069880423487',
  behance: 'https://www.behance.net/leeharvey9',
};

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#solutions' },
  { label: 'Approach', href: '#capabilities' },
  { label: 'Pricing', href: '#packages' },
  { label: 'Academy', href: '#academy' },
  { label: 'Contact', href: '#contact' },
];

// VSL: replace with your own sales video + poster when it's recorded.
export const vsl = {
  poster: 'https://images.pexels.com/videos/6561920/business-computer-coworker-office-6561920.jpeg?auto=compress&w=1600',
  srcDesktop: 'https://videos.pexels.com/video-files/6561920/6561920-hd_1920_1080_25fps.mp4',
  srcMobile: 'https://videos.pexels.com/video-files/6561920/6561920-hd_1280_720_25fps.mp4',
};

export const statement = {
  scrub: 'Anyone can post. Creating content that connects with your audience and grows your business is the hard part. It takes strategy, craft and a team that cares.',
  partnerImage: pexels(9040531, 1100),
  showreelImage: pexels(32479534, 2000),
};

export const platforms = ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'LinkedIn', 'WordPress', 'Threads', 'Google Ads'];

export const projects = [
  {
    tag: 'Furniture · 2021', title: 'Furniture brand.', line: 'Product films that made craftsmanship impossible to scroll past.',
    image: pexels(2766975), imageAlt: 'Orange and blue designer chairs',
    shot: 'https://leeharvey.co.uk/assets/images/our-portfolio/coco.png', shotAlt: 'Furniture brand website',
  },
  {
    tag: 'Delivery · 2021', title: 'Delivery platform.', line: 'Making fast feel effortless, and boosting app sign-ups.',
    image: pexels(27299954), imageAlt: 'Courier delivering on a scooter',
    shot: 'https://leeharvey.co.uk/assets/images/our-portfolio/twoagents.png', shotAlt: 'Delivery platform website',
  },
  {
    tag: 'ViaMetrics · 2020', title: 'ViaMetrics.', line: 'B2B films that turned data into a clear story of growth.',
    image: pexels(6248959), imageAlt: 'Analytics dashboard on a laptop',
    shot: 'https://leeharvey.co.uk/assets/images/our-portfolio/Viametrics_5%201.png', shotAlt: 'ViaMetrics website',
  },
  {
    tag: 'Hotel · 2021', title: 'Hotel.', line: 'Capturing the lounge, the pool and the feeling, to grow direct bookings.',
    image: pexels(7974839), imageAlt: 'Hotel swimming pool at dusk',
    shot: 'https://leeharvey.co.uk/assets/images/our-portfolio/Daduo_10%204.png', shotAlt: 'Hotel website',
  },
  {
    tag: 'Baby Light · 2024', title: 'Baby Light.', line: 'A calm bedtime story that built trust with parents.',
    image: pexels(32979883), imageAlt: 'Baby sleeping peacefully',
    shot: 'https://leeharvey.co.uk/assets/images/our-portfolio/Beetlo.png', shotAlt: 'Baby light brand website',
  },
];

export const capabilities = [
  { title: 'Strategy.', image: pexels(9849319, 1000), alt: 'Team planning a content strategy',
    items: ['Brand & content strategy.', 'Trend & competitor insight.', 'Ad scripts & concepts.'] },
  { title: 'Production.', image: pexels(30070234, 1000), alt: 'Cinema camera in a studio',
    items: ['Video, animation & b-roll.', 'Social posts & ad editing.', 'AI video & graphics.'] },
  { title: 'Growth.', image: pexels(16229745, 1000), alt: 'Social media apps on a phone',
    items: ['Social media management.', 'AI-driven analytics.', 'Friendly, ongoing support.'] },
];

export const services = [
  { title: 'Social media content.', text: 'Scroll-stopping posts in any design style.', image: pexels(3850263, 700) },
  { title: 'Short-form video.', text: 'Animation, raw edits and b-roll for Reels, TikTok and Shorts.', image: pexels(8360497, 700) },
  { title: 'Ad video editing.', text: 'Scripts and trend insights that make ads convert.', image: pexels(31718971, 700) },
  { title: 'AI content creation.', text: "AI video and graphics built on what's trending now.", image: pexels(8100065, 700) },
  { title: 'Websites.', text: 'WordPress business sites and personal brand websites, responsive and SEO-ready.', image: pexels(4974912, 700) },
  { title: 'Growth & analytics.', text: 'AI-driven data and marketing strategy.', image: pexels(6893890, 700) },
];

// variant: '' (white) | 'b2' (stone) | 'dark' (forest). Feature: string, or [text, note].
export const packages = {
  business: {
    label: 'Business',
    plans: [
      { name: 'Basic.', price: '£75', desc: 'For most businesses that want to start showing up online.',
        features: [['8 social media posts', '(any design style)'], '3 short-form videos', ['1 ad video edit', 'with script & trend insights'], '2 social platforms managed'] },
      { name: 'Standard.', price: '£120', variant: 'b2', desc: 'For growing businesses looking for more content.',
        features: ['15 social media posts', '6 short-form videos', ['2 ad video edits', 'with scripts'], '2 AI content creations', ['3 platforms', 'of your choice']] },
      { name: 'Premium.', price: '£220', variant: 'dark', badge: 'Most popular', desc: 'For businesses that need premium content creation.',
        features: ['25 social media posts', '12 short-form videos', ['4 ad video edits', 'with scripts'], '5 AI content creations', '4 social platforms managed'] },
      { name: 'Business Growth.', price: '£599', unit: '/60 days', desc: 'Advanced content management with AI-driven insights. Instalments available.',
        features: ['30 social media posts', '28 short-form videos', '8 ad video edits', '20 AI content creations', 'Any 5 social platforms', 'AI analytics & strategy'] },
    ],
  },
  web: {
    label: 'Personal brands & web',
    plans: [
      { name: 'Pay as you go.', prefix: 'from ', price: '£4.99', cta: 'Get started', desc: 'Flexible pricing depending on style, duration and complexity.',
        features: [['Social post design', 'from £4.99'], ['Short-form video edit', 'from £9.99'], ['Long-form video edit', 'from £6.99'], ['AI content creation', 'from £19.99']] },
      { name: 'Starter website.', price: '£199', unit: '/project', variant: 'b2', desc: 'A WordPress website for small businesses.',
        features: ['Up to 5 pages', 'Mobile-friendly design', 'Basic SEO setup', '1 email account setup', 'Domain & hosting guidance'] },
      { name: 'Premium custom.', price: '£499', unit: '/one-time', variant: 'dark', badge: 'Best value', desc: 'A fully tailored site with design, development and advanced features.',
        features: ['Up to 10 custom pages', 'Tailored UI/UX & CMS', 'SEO & Google Analytics', 'CRM, chatbot & payment integration', 'SSL + 6 months free maintenance'] },
      { name: 'Personal brand website.', price: '£299', unit: '/project', desc: 'A website built around you, for coaches, creators, consultants and founders.',
        features: [['Up to 6 pages', '(home, about, services, portfolio, blog, contact)'], 'Personal branding & custom design', 'Booking or enquiry form', 'Social feed & link-in-bio page', 'Mobile-friendly & basic SEO'] },
    ],
  },
};

export const academy = [
  { channel: 'YouTube', title: 'LeeHarvey Growth Academy.', line: 'Editing, AI content and growth tutorials, every week.', href: social.youtube, image: pexels(29505140, 1400), alt: 'Video editing timeline' },
  { channel: 'TikTok', title: 'Behind the edit.', line: 'Quick wins for short-form video.', href: social.tiktok, image: pexels(23225012, 900), alt: 'Creator filming content at home' },
  { channel: 'Behance', title: 'The portfolio.', line: 'Every project, in full.', href: social.behance, image: pexels(22678638, 900), alt: 'Creative studio desk' },
];

export const enquiryTopics = ['Social media content', 'Short-form & ad video', 'AI content creation', 'Website', 'Business Growth package'];

export const reelThumbs = [pexels(2766975, 500), pexels(7974839, 500), pexels(8360497, 500), pexels(27299954, 500)];

export const logoImage = 'https://leeharvey.co.uk/assets/images/Artboard_3.png';

/* ==========================================================
   ScaleX — Content data
   Edit this file to add/update creators, services, brands, etc.
   No fabricated stats — only supplied content + "Coming Soon".
   ========================================================== */

const SERVICES = [
  {
    num: "01",
    title: "Creator Marketing",
    body: "Find the right creators for your brand and campaign.",
    tags: ["Micro Creators", "Niche Creators", "Lifestyle Creators", "UGC Creators", "Regional Influencers"]
  },
  {
    num: "02",
    title: "UGC & Content Creation",
    body: "Content that feels native to the platform, not like an advertisement wearing a fake moustache.",
    tags: []
  },
  {
    num: "03",
    title: "Social Media Marketing",
    body: "Strategy → Content → Distribution → Community → Growth",
    tags: []
  },
  {
    num: "04",
    title: "Influencer Campaigns",
    body: "Creator discovery → Campaign planning → Briefing → Content coordination → Publishing → Performance tracking",
    tags: []
  },
  {
    num: "05",
    title: "Brand Advertising",
    body: "Meta Ads, digital campaigns, creator-led advertising, local market campaigns, product launches, brand awareness.",
    tags: ["Meta Ads", "Digital Campaigns", "Creator-Led Ads", "Local Market Campaigns", "Product Launches", "Brand Awareness"]
  },
  {
    num: "06",
    title: "Regional Marketing",
    body: "Want to enter Assam? Don't just advertise in Assam. Understand Assam.",
    tags: []
  }
];

const CREATORS = [
  {
    name: "Choyonika Paul",
    location: "Hailakandi, Assam",
    category: ["Beauty", "Skincare", "Fashion", "Lifestyle"],
    audienceTags: ["Female", "18–24"],
    campaignTags: ["UGC", "Reels", "Reviews"],
    stats: [
      ["Instagram", "3.7K Followers"],
      ["Audience", "88% Female"],
      ["Age", "18–26"],
      ["Avg. Reel Views", "8K–15K"],
      ["Reach", "21.8K"],
      ["Engagement", "18.5K"]
    ],
    services: "UGC • Reels • Reviews • Tutorials • Lifestyle Content",
    starting: "₹500",
    image: "/assets/creators/choyonika.jpg"
  },
  {
    name: "Priya Goala",
    location: "Hailakandi, Assam",
    category: ["Beauty", "Skincare", "Makeup", "Fashion", "Lifestyle"],
    audienceTags: ["Female", "18–24"],
    campaignTags: ["Reviews", "Unboxing", "Affiliate"],
    stats: [
      ["Instagram", "2.04K Followers"],
      ["Audience", "34% Female"],
      ["Age", "18–24"],
      ["Avg. Views", "5K"],
      ["Engagement Rate", "28.14%"],
      ["Reach & Impressions", "12,121"]
    ],
    services: "Product Reviews • Sponsored Posts • Unboxing • Affiliate Marketing",
    starting: "₹800",
    image: "/assets/creators/priya.jpg"
  },
  {
    name: "Rajrupa Sharma",
    location: "India",
    category: ["Beauty", "Skincare", "Fashion", "Lifestyle"],
    audienceTags: ["Female", "18–34"],
    campaignTags: ["Reviews", "Brand Ambassador"],
    stats: [
      ["Instagram", "2.64K+ Followers"],
      ["Audience", "80% Female"],
      ["Age", "18–34"],
      ["Video Subscribers", "439+"],
      ["Facebook", "8.4K Followers"]
    ],
    services: "Product Reviews • Tutorials • Styling • Lifestyle • Brand Content",
    starting: "₹800",
    image: "/assets/creators/rajrupa.jpg"
  },
  {
    name: "Nikita Dey",
    location: "Hailakandi, Assam",
    category: ["Lifestyle", "Fashion", "Beauty"],
    audienceTags: ["Female", "18–24"],
    campaignTags: ["Reviews", "Unboxing", "UGC"],
    stats: [
      ["Instagram", "790 Followers"],
      ["YouTube", "51 Subscribers"],
      ["Audience", "41.1% Female"],
      ["Age", "18–24"],
      ["Avg. Reel Views", "1K–70K"],
      ["Avg. Post Reach", "1K–10K"],
      ["Avg. Story Views", "500"]
    ],
    services: "Product Demonstration • Reviews • Unboxing • Voiceover • Aesthetic Content • Lifestyle Integration • Makeup & Hair Content",
    starting: "Coming Soon",
    image: "/assets/creators/nikita.jpg"
  }
];

const CITIES = [
  { name: "Guwahati", hub: true, x: 500, y: 260 },
  { name: "Hailakandi", x: 760, y: 400 },
  { name: "Silchar", x: 700, y: 440 },
  { name: "Sribhumi", x: 810, y: 340 },
  { name: "Dibrugarh", x: 830, y: 150 },
  { name: "Jorhat", x: 720, y: 190 },
  { name: "Tinsukia", x: 900, y: 120 },
  { name: "Tezpur", x: 560, y: 150 },
  { name: "Barpeta", x: 300, y: 190 },
  { name: "Dhubri", x: 130, y: 240 },
  { name: "Kokrajhar", x: 190, y: 160 }
];

const BRANDS = [
  "Dot & Key", "L'Oréal Paris", "Swiss Beauty", "Sugar Cosmetics", "Aqualogica",
  "Redken", "Wishcare", "BBlunt", "Mamaearth", "Fiama-ITC", "Olay", "Himalaya",
  "Nykaa", "Lotus", "LoveChild by Masaba", "Giva", "WOW Skincare"
];

const WORK = [
  { num: "01", title: "Beauty Campaign", desc: "Creator-led product campaign.", image: "/assets/work/project-01.jpg" },
  { num: "02", title: "Regional Launch", desc: "Assam-focused digital campaign.", image: "/assets/work/project-02.jpg" },
  { num: "03", title: "UGC Series", desc: "Short-form creator content.", image: "/assets/work/project-03.jpg" },
  { num: "04", title: "Lifestyle Campaign", desc: "Creator storytelling.", image: "/assets/work/project-04.jpg" }
];

const TEAM = [
  { name: "Somenath Paitya", role: "Founder & CEO", focus: "Marketing & Communications", image: "/assets/team/somenath.jpg" },
  { name: "Susmita Dutta", role: "Co-Founder", focus: "Finance • Media • Legal", image: "/assets/team/susmita.jpg" },
  { name: "Suham Dutta", role: "Co-Lead", focus: "", image: "/assets/team/suham.jpg" },
  { name: "CTO", role: "Coming Soon", focus: "", image: "" }
];

const OBJECTIVES = [
  { label: "Launch a product", panel: "Product launches get momentum from day one — creator seeding, UGC and a coordinated push across the right regional audiences." },
  { label: "Build awareness", panel: "Awareness campaigns pair creator reach with consistent brand storytelling across the platforms your audience actually uses." },
  { label: "Get creators", panel: "We match your brand with creators by niche, location and audience fit — not just follower count." },
  { label: "Generate UGC", panel: "Authentic, platform-native content produced by creators who understand what their audience responds to." },
  { label: "Grow social media", panel: "Strategy, content and distribution built around consistent community growth, not vanity metrics." },
  { label: "Enter Assam", panel: "Regional market entry starts with understanding the city, not just advertising in it." },
  { label: "Reach Gen Z", panel: "Gen Z audiences respond to creators and culture — we build campaigns around both." }
];

const FLOW_STEPS = [
  { num: "01", title: "Discover", desc: "We understand your brand, audience and objective." },
  { num: "02", title: "Strategise", desc: "We develop the campaign idea and creator strategy." },
  { num: "03", title: "Match", desc: "We identify creators based on audience, niche, location and campaign fit." },
  { num: "04", title: "Create", desc: "Creators produce authentic content designed for the platform." },
  { num: "05", title: "Launch", desc: "Content goes live across relevant channels." },
  { num: "06", title: "Measure", desc: "We track reach, engagement, views and campaign performance." }
];

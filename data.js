/**
 * CEBO PAKISTAN — Centralized Content & Configuration
 * Update contact links, official YouTube URLs, and partner logos directly here.
 */

window.CEBO_CONFIG = {
  brandName: "CEBO Pakistan",
  tagline: "Community of Entrepreneurs Business Organization · Pioneer Since 2017",
  whatsappNumber: "923000000000", // Replace with official WhatsApp number (international format, no +)
  whatsappDisplay: "+92 300 000 0000",
  whatsappDefaultMessage: "Assalam-o-Alaikum! I would like to learn more about CEBO Pakistan programs and upcoming events.",
  email: "info@cebopakistan.com",
  location: "Karachi, Pakistan",
  youtubeUrl: "https://www.youtube.com/@cebopakistan", // Replace with official YouTube channel URL
  facebookUrl: "https://www.facebook.com/", // Replace with official Facebook page URL
  instagramUrl: "https://www.instagram.com/", // Replace with official Instagram profile URL
  officeHours: "Monday – Saturday · 10:00 AM – 6:00 PM PKT",
};

window.CEBO_VIDEOS = [
  {
    id: "cebo-official",
    category: "Official Film",
    title: "CEBO Pakistan — Official Introduction",
    subtitle: "Inside The CEBO Group & CEBO Management Company",
    duration: "03:45",
    image: "assets/images/hero-cebo.jpg",
    description:
      "Discover how CEBO Pakistan unites skill development, knowledge sharing, and home-based entrepreneurship to help aspiring founders learn and earn with confidence.",
    youtubeEmbedUrl: "", // Paste YouTube embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID)
  },
  {
    id: "cebo-journey",
    category: "Journey Documentary",
    title: "The CEBO Journey Video",
    subtitle: "From community passion to national & international recognition",
    duration: "05:20",
    image: "assets/images/awards-gala.jpg",
    description:
      "Follow the inspiring milestones of CEBO Pakistan, its community of CEBOPRENEURs, flagship culinary and hospitality awards, and nationwide empowerment initiatives.",
    youtubeEmbedUrl: "",
  },
  {
    id: "leader-video",
    category: "Leadership Feature",
    title: "Our Leader — Chef Samia Lari",
    subtitle: "Culinary artistry, television mentorship & Hazel's Cakes",
    duration: "04:10",
    image: "assets/images/chef-artistry.jpg",
    description:
      "A closer look at Chef Samia's journey from celebrated TV chef and Karachi Chef Association member to empowering women entrepreneurs across Pakistan.",
    youtubeEmbedUrl: "",
  },
  {
    id: "lazzat-show",
    category: "Digital Show",
    title: "Lazzat with CEBO Digital Show",
    subtitle: "Signature recipes, Ramadan editions & live culinary sessions",
    duration: "06:15",
    image: "assets/images/ramadan-feast.jpg",
    description:
      "Highlights from CEBO Pakistan's digital culinary series celebrating authentic flavors, festive dastarkhwan traditions, and practical kitchen mastery.",
    youtubeEmbedUrl: "",
  },
];

window.CEBO_PROGRAMS = [
  {
    id: "ecca",
    code: "ECCA",
    label: "Entrepreneur Center for Culinary Arts",
    shortTitle: "Culinary Arts & Patisserie",
    tagline: "Master classical cooking, artisan baking, patisserie, fondant artistry, and specialty workshops.",
    image: "assets/images/ecca-patisserie.jpg",
    accent: "gold",
    summary:
      "Designed for aspiring chefs, home bakers, and culinary entrepreneurs seeking certified hands-on mastery from basic artistry to advanced cake decoration and chocolateria.",
    stats: "5 Tracks · 5 Specialty Workshops",
    courses: [
      {
        id: "ecca-culinary-skills",
        title: "Culinary Skills Program",
        category: "Core Diploma Track",
        level: "Foundational to Professional",
        format: "Hands-On Practical Training",
        summary:
          "Comprehensive culinary foundations preparing learners to cook professionally, launch home food ventures, and compete in domestic and international arenas.",
        modules: [
          "Kitchen Safety, Hygiene & Mise en Place",
          "Knife Skills, Stocks, Sauces & Essential Cuts",
          "Pakistani Heritage & Regional Cuisine Mastery",
          "Continental & Modern Fusion Entrees",
          "Plating, Presentation & Portion Costing",
          "Home Kitchen Entrepreneurship Readiness",
        ],
      },
      {
        id: "ecca-baking-patisserie",
        title: "Baking & Patisserie",
        category: "Patisserie Program",
        level: "Basic & Advance Tiers",
        format: "Studio Lab & Recipe Engineering",
        summary:
          "Two structured tiers guiding students from foundational baking artistry to advanced commercial patisserie craftsmanship.",
        tracks: [
          {
            name: "Professional Baking & Patisserie (Advance)",
            badge: "Advance Level",
            modules: [
              "Commercial-Grade Baking Science & Formulation",
              "Laminated Doughs, Pastries & European Entremets",
              "Artisan Desserts, Tarts & Fine Patisserie Finishing",
              "Menu Engineering, Shelf Life & Bakery Operations",
              "Costing, Packaging & Launch Preparation",
            ],
          },
          {
            name: "Basic Baking Artistry",
            badge: "Foundation Level",
            modules: [
              "Essential Ingredients, Tools & Oven Calibration",
              "Sponges, Cupcakes, Cookies & Tea Cakes",
              "Classic Frostings, Fillings & Finishing Basics",
              "Presentation & Home-Bakery Setup Essentials",
            ],
          },
        ],
      },
      {
        id: "ecca-fondant-skills",
        title: "Fondant Skills",
        category: "Cake Artistry",
        level: "Basic & Advance Tiers",
        format: "Guided Studio Artistry",
        summary:
          "Create bespoke celebration and couture cakes inspired by custom bakery craftsmanship, from clean foundational coverage to sculptural advanced designs.",
        tracks: [
          {
            name: "Advance Cake Decoration & Fondant Art",
            badge: "Advance Level",
            modules: [
              "Structured Multi-Tier Cake Engineering & Stacking",
              "Sharp Edges, Texture Effects & Sculpted Figures",
              "Hand-Painted Details, Wafer Paper & Metallic Accents",
              "Custom Client Briefs, Pricing & Safe Delivery",
            ],
          },
          {
            name: "Basic Fondant Art",
            badge: "Foundation Level",
            modules: [
              "Fondant Selection, Kneading & Color Blending",
              "Ganache Crumb Coating & Smooth Panelling",
              "Essential Cutters, Embossing & Ribbon Finishes",
              "Themed Celebration Cake Assembly",
            ],
          },
        ],
      },
      {
        id: "ecca-birthday-dessert",
        title: "Birthday Dessert Master Class",
        category: "Master Class",
        level: "All Levels Welcome",
        format: "Intensive Practical Session",
        summary:
          "A curated master class focused on crowd-pleasing birthday dessert tables, signature minis, modern styling, and profitable celebration bundles.",
        modules: [
          "Trending Birthday Dessert Menu Planning",
          "Bite-Sized Pastries, Shooters & Sweet Table Stars",
          "Color Coordination & Dessert Table Styling",
          "Bundle Pricing for Custom Celebration Orders",
        ],
      },
      {
        id: "ecca-workshops",
        title: "ECCA Specialty Workshops",
        category: "Focused Workshops",
        level: "Open Enrollment",
        format: "Intensive Single-Topic Sessions",
        summary:
          "Hands-on skill workshops designed to rapidly add high-demand specialty items to your bakery or food business catalog.",
        modules: [
          "Artisan Bread & Bows",
          "Vintage Flower Making",
          "Fast Food",
          "Chocolateria",
          "Cake Decorating Class",
        ],
        isWorkshopList: true,
      },
    ],
  },
  {
    id: "hunarmand",
    code: "HUNARMAND",
    label: "Project Hunarmand",
    shortTitle: "Event Management & Creative Skills",
    tagline: "Structured Event Planner & Management certification plus creative studio workshops in photography, makeup, and fashion.",
    image: "assets/images/ramadan-feast.jpg",
    accent: "terracotta",
    summary:
      "Project Hunarmand transforms creative passion into professional service businesses through comprehensive Event Planner & Management certification and hands-on studio workshops.",
    stats: "2 EPM Certifications · 4 Creative Workshops",
    courses: [
      {
        id: "hunarmand-epm-advance",
        title: "Advance EPM Program (Event Planner & Management)",
        category: "Certificate Course",
        level: "Advance Certification",
        format: "14-Module Structured Curriculum + Thesis",
        summary:
          "A complete end-to-end professional blueprint covering event fundamentals, company launch, vendor networks, site execution, costing, documentation, and long-term business scaling.",
        modules: [
          "Event Management Fundamentals",
          "How to Start Event Planning & Company?",
          "Brief Discussion of Event Planning",
          "Event Execution",
          "Event Controlling",
          "Venue Research & Booking",
          "Supplies & Vendors",
          "Crafting & Drawings",
          "Events Accessories Arrangements",
          "Documentation",
          "Preparation Fundamentals",
          "Costing",
          "Future Business Growth Planning",
          "Practical | Thesis | Exam",
        ],
      },
      {
        id: "hunarmand-epm-basic",
        title: "Basic EPM Program (Event Planner & Management)",
        category: "Certificate Course",
        level: "Foundation Certification",
        format: "9-Module Structured Curriculum + Thesis",
        summary:
          "An approachable, career-ready certificate introducing event fundamentals, arrangements, client communication, costing, and social media growth.",
        modules: [
          "Event Management Fundamentals",
          "How to Start Event Planning & Company?",
          "Brief Discussion of Event Planning",
          "Event Execution",
          "Basic Arrangements Method",
          "Event Presentation & Costing",
          "Communication & Feedback",
          "Social Media Growth",
          "Practical | Thesis | Exam",
        ],
      },
      {
        id: "hunarmand-workshops",
        title: "Hunarmand Workshop Sessions",
        category: "Creative Studio Workshops",
        level: "Open Enrollment",
        format: "Practical Studio Sessions",
        summary:
          "High-impact creative skill sessions enabling entrepreneurs to elevate visual branding, styling, photography, and fashion services.",
        modules: [
          "Product Photography",
          "Food Photography",
          "Makeup Session",
          "Fashion & Stitching",
        ],
        isWorkshopList: true,
      },
    ],
  },
  {
    id: "himmat",
    code: "HIMMAT",
    label: "Project Himmat",
    shortTitle: "Entrepreneurship & Business Incubation",
    tagline: "Step-by-step entrepreneurship levels empowering home-based startups with strategy, AI content, digital marketing, and sponsorship.",
    image: "assets/images/himmat-studio.jpg",
    accent: "emerald",
    summary:
      "Project Himmat equips aspiring and growing entrepreneurs with the mindset, financial clarity, social media mastery, AI content skills, and real-world case studies needed to build enduring brands.",
    stats: "BEP Level 1 · AEP Level 2 · 3 One-Day Workshops",
    courses: [
      {
        id: "himmat-bep-level1",
        title: "Basic Entrepreneur Program (BEP – Level 1)",
        category: "Entrepreneurship Track",
        level: "Level 1 Foundation",
        format: "10-Module Guided Cohort + Case Study",
        summary:
          "Launch your entrepreneurial journey from scratch—discover online opportunities, craft a viable business plan, master costing, and build confident communication skills.",
        modules: [
          "Introduction to Entrepreneurship Program",
          "Identifying Online Opportunities",
          "Developing a Business Plan",
          "Basic Marketing Skills",
          "Creative Group Activity",
          "Financial Management, Accounting & Costing",
          "Communication Skills, Self-Grooming & Networking",
          "Activities",
          "Submit Successful Case Study",
          "Practical | Thesis | Examination",
        ],
      },
      {
        id: "himmat-aep-level2",
        title: "Advance Entrepreneur Program (AEP – Level 2)",
        category: "Entrepreneurship Track",
        level: "Level 2 Advance",
        format: "17-Point Executive Curriculum + Thesis",
        summary:
          "Scale and future-proof your brand with platform-specific brand transformation, AI-assisted content workflows, webzone formation, scam awareness, sponsorship strategies, and executive grooming.",
        modules: [
          "Brand Plan",
          "Introduction Program",
          "Concept of Entrepreneurship",
          "Why Entrepreneurship Programs Succeed",
          "How to Start Our Own Business Brand",
          "How Brands Need to Modify Their Brand (Facebook · Instagram · WhatsApp · YouTube)",
          "Importance of New Brand & Business",
          "Involvement of AI Content",
          "Formation of Webzone",
          "Life Changes, Goals & Social Activity",
          "Scam Course (Fraud & Digital Safety Awareness)",
          "Grooming Skills | Communication | Networking",
          "Strategy of Success",
          "Program of Sponsorship",
          "Activities",
          "Submit Successful Case Study",
          "Practical | Thesis | Examination",
        ],
        platformChannels: ["Facebook", "Instagram", "WhatsApp", "YouTube"],
      },
      {
        id: "himmat-one-day",
        title: "One Day Workshop Sessions",
        category: "Express Business Sessions",
        level: "All Entrepreneurs",
        format: "One-Day Intensive Workshops",
        summary:
          "Focused, actionable intensives crafted to accelerate visibility, digital sales, and WhatsApp commerce in a single power-packed day.",
        modules: [
          "Business Boosting Session",
          "Digital Marketing Session",
          "E-Commerce on WhatsApp",
        ],
        isWorkshopList: true,
      },
    ],
  },
];

window.CEBO_EVENTS = [
  {
    id: "anniversary",
    number: "01",
    tag: "Milestone Gala",
    title: "CEBO Official Anniversary",
    description:
      "An annual celebration honoring the growth, resilience, and shared achievements of The CEBO Group, CEBO Management Company, mentors, partners, and CEBOPRENEURs nationwide.",
    image: "assets/images/awards-gala.jpg",
    highlight: "Annual Flagship Gathering",
  },
  {
    id: "youm-e-takreem",
    number: "02",
    tag: "Women's Honor",
    title: "Youm-e-Takreem-e-Zan",
    description:
      "A dignified tribute dedicated to honoring Pakistani women—their leadership, creativity, family strength, and entrepreneurial impact across every walk of society.",
    image: "assets/images/himmat-studio.jpg",
    highlight: "Celebrating Women Entrepreneurs",
  },
  {
    id: "zaiqa-e-pakistan",
    number: "03",
    tag: "Azaadi Meetup",
    title: "Zaiqa-e-Pakistan (Azaadi Meetup)",
    description:
      "A vibrant Independence Day culinary and community meetup uniting regional flavors, heritage pride, live tastings, and networking across Pakistan's creative food ecosystem.",
    image: "assets/images/ramadan-feast.jpg",
    highlight: "Cultural Culinary Meetup",
  },
  {
    id: "culinary-awards",
    number: "04",
    tag: "Prestige Recognition",
    title: "Culinary & Hospitality Awards",
    description:
      "CEBO's signature awards ceremony recognizing excellence, innovation, and dedication across chefs, bakers, hospitality leaders, educators, and home-based culinary brands.",
    image: "assets/images/hero-cebo.jpg",
    highlight: "National Recognition Stage",
  },
  {
    id: "winter-fest",
    number: "05",
    tag: "Seasonal Festival",
    title: "Winter Fest",
    description:
      "A lively seasonal showcase bringing together food stalls, artisan vendors, workshops, live demonstrations, families, and small business exhibitors in one unforgettable celebration.",
    image: "assets/images/ecca-patisserie.jpg",
    highlight: "Exhibitors & Live Showcases",
  },
];

window.CEBO_ACTIVITIES = [
  {
    id: "ramadan-pakistan",
    category: "seasonal",
    categoryLabel: "Seasonal & Cultural",
    featured: true,
    title: "CEBO Ramadan Pakistan",
    description:
      "A signature month-long community and culinary celebration uniting learning, digital storytelling, hospitality, and festive togetherness.",
    image: "assets/images/ramadan-feast.jpg",
    subItems: [
      "Ramadan Cooking Class",
      "Lazzat with CEBO Digital Show",
      "CEBO Ramadan Dastarkhwan",
      "CEBO Eid Trolley",
      "Eid Milan Party",
    ],
  },
  {
    id: "awareness-sessions",
    category: "awareness",
    categoryLabel: "Awareness Sessions",
    featured: true,
    title: "Community Awareness Sessions",
    description:
      "Purposeful educational sessions led with care and expert insight to support health, wellness, confidence, and personal dignity.",
    image: "assets/images/himmat-studio.jpg",
    subItems: [
      "Breast Cancer Awareness Session",
      "Diabetic Session",
      "Self Grooming Session",
    ],
  },
  {
    id: "super-warriors",
    category: "shows",
    categoryLabel: "Shows & Interviews",
    title: "Super Warriors Interview",
    description:
      "Candid, uplifting interview series spotlighting courageous entrepreneurs and changemakers who turned challenges into remarkable ventures.",
    image: "assets/images/chef-artistry.jpg",
  },
  {
    id: "bakra-eid-class",
    category: "seasonal",
    categoryLabel: "Seasonal & Cultural",
    title: "Bakra Eid Cooking Class",
    description:
      "Special festive culinary sessions teaching signature heritage recipes, spice balance, meat preparation, and crowd-pleasing Eid hosting techniques.",
    image: "assets/images/ecca-patisserie.jpg",
  },
  {
    id: "bakra-eid-milan",
    category: "seasonal",
    categoryLabel: "Seasonal & Cultural",
    title: "Bakra Eid Milan Party",
    description:
      "Warm community gatherings celebrating Eid-ul-Adha with fellowship, shared feasts, networking, and joyful moments across CEBO chapters.",
    image: "assets/images/ramadan-feast.jpg",
  },
  {
    id: "dawat-e-aam",
    category: "seasonal",
    categoryLabel: "Seasonal & Cultural",
    title: "Dawat-e-Aam",
    description:
      "An inclusive community hospitality initiative extending the spirit of generosity, warmth, and shared meals to the wider community.",
    image: "assets/images/hero-cebo.jpg",
  },
  {
    id: "milad-un-nabi",
    category: "seasonal",
    categoryLabel: "Seasonal & Cultural",
    title: "CEBO Eid Milad-un-Nabi",
    description:
      "A serene spiritual gathering observing Eid Milad-un-Nabi with reverence, unity, reflection, and community blessings.",
    image: "assets/images/ramadan-feast.jpg",
  },
  {
    id: "seminar-summit",
    category: "summits",
    categoryLabel: "Summits & Exhibitions",
    title: "Seminar | Summit | Conference | Exhibition",
    description:
      "High-impact B2B and B2C knowledge platforms connecting founders, industry leaders, corporate brands, universities, and emerging startups.",
    image: "assets/images/awards-gala.jpg",
  },
  {
    id: "digital-shows",
    category: "shows",
    categoryLabel: "Shows & Interviews",
    title: "Digital Shows",
    description:
      "Mass-media and social-first culinary and entrepreneurial productions designed to amplify member stories and create lasting brand recognition.",
    image: "assets/images/chef-artistry.jpg",
  },
];

window.CEBO_OPPORTUNITIES = [
  {
    id: "intl-comp",
    code: "01",
    title: "International Competitions",
    subtitle: "Global Culinary & Hospitality Arenas",
    description:
      "Represent Pakistani culinary artistry and talent on international stages—building credibility, cross-cultural exposure, and global recognition.",
  },
  {
    id: "domestic-comp",
    code: "02",
    title: "Domestic Competitions",
    subtitle: "Nationwide Skill Showcases",
    description:
      "Compete alongside talented chefs, bakers, and creative professionals across Pakistan in professionally judged domestic competitions.",
  },
  {
    id: "inter-city",
    code: "03",
    title: "Inter City Project",
    subtitle: "Connecting Regional Talent",
    description:
      "Collaborative initiatives linking entrepreneurs, coaches, and chapters across cities to share knowledge, host events, and unlock B2B networks.",
  },
  {
    id: "junior-chef",
    code: "04",
    title: "Junior Chef Competition",
    subtitle: "Nurturing the Next Generation",
    description:
      "An inspiring platform encouraging young aspiring cooks to build confidence, kitchen discipline, creativity, and early culinary passion.",
  },
];

window.CEBO_NEWS = [
  {
    id: "news-1",
    date: "Now Open",
    category: "Admissions & Cohorts",
    title: "New Enrollment Window for ECCA, Project Hunarmand & Project Himmat",
    excerpt:
      "Prospective students and home-based entrepreneurs can now submit inquiries for upcoming foundation and advance batches across culinary arts, event management, and entrepreneurship.",
    actionLabel: "Apply via Forms Hub",
    actionFormTab: "enrollment",
  },
  {
    id: "news-2",
    date: "Community Spotlight",
    category: "Digital Media",
    title: "Lazzat with CEBO & Super Warriors Interview Series",
    excerpt:
      "Explore inspiring founder journeys, festive recipes, and practical business insights featured across CEBO Pakistan's official digital shows and YouTube channel.",
    actionLabel: "Watch Official Videos",
    actionScroll: "#videos",
  },
  {
    id: "news-3",
    date: "Expansion",
    category: "Partnerships",
    title: "Calling Corporate Partners, CEBO Coaches & Course Franchisees",
    excerpt:
      "Join CEBO Management Company's growing national ecosystem to co-create impactful workshops, lead certified training programs, and expand entrepreneurial reach.",
    actionLabel: "Partner With Us",
    actionFormTab: "corporate",
  },
];

window.CEBO_TESTIMONIALS = [
  {
    quote:
      "CEBO gave me the structure, confidence, and community to transform my home baking hobby into a recognized brand without stepping away from my family responsibilities.",
    author: "Ayesha K.",
    role: "ECCA Baking & Fondant Graduate · Home Bakery Founder",
  },
  {
    quote:
      "The Advance Event Planner & Management curriculum covered everything from costing and vendor coordination to thesis presentation—I launched my first full-scale event right after graduating.",
    author: "Sana M.",
    role: "Project Hunarmand Alumna · Event Stylist",
  },
  {
    quote:
      "Project Himmat changed how I look at digital marketing, WhatsApp commerce, and AI content. The mentorship and CEBO network opened doors to brand collaborations I never thought possible.",
    author: "Hira T.",
    role: "CEBOPRENEUR · Project Himmat (AEP Level 2)",
  },
  {
    quote:
      "Being part of The CEBO Group means never walking the entrepreneurial path alone. From awareness sessions to Zaiqa-e-Pakistan, every gathering radiates warmth and genuine support.",
    author: "Nadia R.",
    role: "Community Member & Exhibition Participant",
  },
];

window.CEBO_PARTNERS = [
  { name: "Official Partner 01", category: "Corporate Partner" },
  { name: "Official Partner 02", category: "Hospitality Partner" },
  { name: "Official Partner 03", category: "Culinary Supplier" },
  { name: "Official Partner 04", category: "Academic Partner" },
  { name: "Official Partner 05", category: "Media Partner" },
  { name: "Official Partner 06", category: "Community Partner" },
];

window.CEBO_COLLABORATIONS = [
  { name: "Brand Collab 01", category: "Featured Collaboration" },
  { name: "Brand Collab 02", category: "Event Sponsor" },
  { name: "Brand Collab 03", category: "Digital Show Partner" },
  { name: "Brand Collab 04", category: "Festival Exhibitor" },
  { name: "Brand Collab 05", category: "Award Category Partner" },
  { name: "Brand Collab 06", category: "Product Showcase" },
];

window.CEBO_UNIVERSITIES = [
  "SZABIST University",
  "ZABTech University",
  "Bahria University",
  "IBA University",
  "Karachi Chef Association",
];

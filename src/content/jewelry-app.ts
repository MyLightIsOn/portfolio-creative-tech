import type { Block } from "@/lib/types";

const IMG = "/work/jewelry";

/** Inline markup: *italic* and [text](url). The intro lives in `projects.ts` as the summary. */
export const body: Block[] = [
  { type: "h2", text: "Background" },
  { type: "p", text: "This was contract work for an emerging jewelry consulting company. Their mission is to support small to midsize jewelry brands in Asia by promoting and selling their products in the U.S. on commission." },
  { type: "figure", src: `${IMG}/overview.webp`, width: 2754, height: 1554, alt: "Mobile screen designs for the storefront: a bracelet's product page, screens to email, share and download its photos, and a grid of other jewelry.", caption: "Jewelry retail application" },

  { type: "h2", text: "Problem" },
  { type: "p", text: "The team included about 20 experienced jewelry sales consultants, many with long-standing client relationships. Two administrators were responsible for sourcing jewelry and gemstones for them." },
  { type: "p", text: "As the company grew, communication via email, text, WhatsApp, and WeChat became difficult to manage." },
  { type: "p", text: "They needed an admin portal to manage inventory, share products with consultants, and streamline workflows." },
  { type: "quote", text: "\"Basically, we augment our jewelry partners' sales teams. To do that, we need to manage the products of many brands. We need to find things fast. We need to stay organized.\" — Sophia, Founding Partner" },
  { type: "p", text: "To support their global sales team, they required a product inventory system that made it easy for consultants to find jewelry based on client preferences. Ideally, the platform would also assist consultants in conducting personalized pitches." },

  { type: "h2", text: "Team building" },
  { type: "p", text: "My usual design collaborators were unavailable, so I needed to assemble a new team from scratch." },
  { type: "p", text: "A key consideration was the company's cross-cultural focus. It is based in Hong Kong, works with local jewelry brands, and sells primarily to a U.S. market of Chinese Americans and immigrants. I needed someone who deeply understood both Chinese luxury buying habits and broader U.S. consumer behavior." },
  { type: "p", text: "I chose a candidate with strong leadership skills and a solid background in user research, both essential for supporting the company's unique and disruptive approach to the jewelry industry." },
  { type: "p", text: "We planned to bring on three more designers after the discovery phase. For now, our focus was on developing a research strategy tailored to this specific use case." },
  { type: "figure", src: `${IMG}/hk-exhibition-center.webp`, width: 1200, height: 652, alt: "The Hong Kong Convention and Exhibition Centre, with its curved roof, seen from the harbor.", caption: "Hong Kong International Jewelry Show" },

  { type: "h2", text: "Discovery" },
  { type: "p", text: "The target designers were based in Hong Kong, one of the world's busiest jewelry trade hubs. We began our research on the ground, attending two major trade shows: the Jewelry and Gem World Exhibition and the Hong Kong International Jewelry Show." },
  { type: "p", text: "With over 500 exhibitors at each event, we spoke to numerous designers and held in-depth discussions with the company's founders about their goals, history, and motivations. This helped us develop detailed, representative personas for everyone involved." },
  { type: "p", text: "For this case study, I'll focus on two key personas: the Admin and the Jewelry Consultant. While the end consumer is also important, this project centered on the admin experience and how admins collaborate with consultants." },

  { type: "h2", text: "Persona 1: Consultant" },
  { type: "p", text: "The Consultant browses the inventory and shares select pieces with clients. As the face of the company, they work closely with high-touch clients who expect personalized service and quick access to unique, high-value pieces." },
  { type: "figure", src: `${IMG}/persona-consultant.webp`, width: 2539, height: 1976, alt: "Persona of Elaine, a 50-year-old private jewelry consultant in Los Angeles with over 15 years in the industry. She works mostly from her phone and wants to find pieces that match each client's taste. Her main frustration is how tedious it is to collect and share product ideas, videos and details.", caption: "Consultant persona" },

  { type: "h2", text: "Persona 2: Admin" },
  { type: "p", text: "The Admin is responsible for continuously adding new items to the inventory and supporting consultant requests. They rely on a wide network of jewelry and stone suppliers. Efficient product search and organization are critical to their role." },
  { type: "figure", src: `${IMG}/persona-admin.webp`, width: 2558, height: 2035, alt: "Persona of Gina, a 30-year-old admin and content curator in Hong Kong. She wants to list products quickly and accurately and create content for consultants to share. Her frustrations are slow product listing, sharing items one at a time and the risk of entering a wrong price.", caption: "Admin persona" },

  { type: "h2", text: "Competitive analysis" },
  { type: "p", text: "This company's model breaks from tradition. There is no retail storefront, and most client interactions happen online. To better understand the landscape, we reviewed major online-only jewelry retailers to assess their strengths and identify gaps." },
  { type: "p", text: "By this stage, we had a solid grasp of user goals, pain points, and the domain. We were ready to begin defining the product architecture." },
  { type: "figure", src: `${IMG}/research.webp`, width: 2368, height: 1421, alt: "Comparison board of Mytheresa, Chaumet and 1stDibs, with sticky notes on each company's unique value, advantages and disadvantages.", caption: "Competitive analysis research" },

  { type: "h2", text: "Information architecture" },
  { type: "p", text: "We started by creating a product requirements document to define core functionality, which informed the high-level information architecture. Throughout the process, we met regularly with stakeholders to ensure alignment." },
  { type: "p", text: "As the scope evolved, it became clear we were designing two distinct apps connected via an API: a utility-focused admin portal and a polished, client-facing storefront for consultants." },
  { type: "p", text: "With the company rapidly evolving, our agile process helped us stay adaptable. During this phase, we expanded the team by hiring three additional designers, one in Malaysia and two in India. One focused on the consultant-facing side, while the other two worked on the admin interface." },
  { type: "figure", src: `${IMG}/information-architecture.webp`, width: 4000, height: 2170, alt: "Two site maps. The consultant app has Dashboard, Explore, Earnings and Account sections. The admin portal has Dashboard, Explore, and management of products, content, partners, consultants, users and invoices.", caption: "Information architecture diagram" },

  { type: "h2", text: "Design" },
  { type: "p", text: "Over several weeks, we designed, tested, and iterated extensively. Prototyping played a central role, as the team prioritized perfecting the user experience before involving developers — a strategy I fully supported for its cost-effectiveness and clarity." },
  { type: "p", text: "By this stage, I had returned to the U.S. while the design team remained in Asia. To support them, I scheduled meetings around their time zones, often working late into the night. Clear, consistent communication was critical to keeping us aligned across continents." },
  { type: "figure", src: `${IMG}/prototype.webp`, width: 2582, height: 2032, alt: "Figma prototype of the admin portal, with screens for product, vendor, consultant and user management joined by many interaction links.", caption: "Figma prototype" },

  { type: "h2", text: "Technical architecture" },
  { type: "p", text: "With the company's business model still evolving, we needed a tech stack that was easy to set up, flexible, and scalable." },
  { type: "p", text: "We chose Next.js for the frontend (a React-based framework with server-side rendering) paired with Tailwind CSS for styling. The frontend communicates with a REST API. The backend is powered by Strapi and a PostgreSQL database. Strapi's CMS features allowed us to quickly iterate on product data and user flows without constant developer input." },
  { type: "p", text: "This approach reduced development costs by 20% compared to initial estimates." },

  { type: "h2", text: "Conclusion" },
  { type: "p", text: "Development on the admin side was completed in November 2024. A simplified version of the consultant-facing app went live first, allowing the company to conduct business while the full platform was being built." },
  { type: "p", text: "The project has proven successful, and today the company uses the app daily." },
  { type: "p", text: "Key outcomes:" },
  { type: "ul", items: ["Built a design team from scratch", "Saved the client 20% of the original development costs", "The client uses the application daily"] },
  { type: "p", text: "Screens from the finished admin portal:" },
  { type: "figure", src: `${IMG}/admin-1.webp`, width: 1918, height: 1468, alt: "Product page in the admin portal for a diamond bracelet, showing cost, price, vendor, availability and tags, followed by its photos, care details and suggested text for sharing.", caption: "Product management" },
  { type: "figure", src: `${IMG}/admin-2.webp`, width: 1904, height: 926, alt: "Sharing window over a consultant's preview of a bracelet, with a link to copy, an option to include the price, and a suggested title, description and hashtags.", caption: "Sharing a product, with suggested content" },
];

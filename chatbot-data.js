// What FYNDY knows. Course facts come from the four brochures in assets/brochures.
// Topics are tried from top to bottom, so keep specific ones above general ones.
(() => {
  const WHATSAPP = "https://wa.me/917510900094";
  const ask = (question) => ({ text: "Ask on WhatsApp", href: `${WHATSAPP}?text=${encodeURIComponent(question)}` });
  const call = { text: "Call 75109 00094", href: "tel:+917510900094" };
  const call2 = { text: "Call 75109 00096", href: "tel:+917510900096" };
  const pdf = (file) => ({ text: "Download brochure (PDF)", href: `assets/brochures/${file}.pdf` });
  const BOTH = "\n\nTaught in: Digital Marketing (4 months) and Creative Marketing Pro (6 months).";
  const AFTER_DM = ["digital", "creativepro", "fees"];

  // [id, chip label, pattern, answer, follow-up chips, links]
  const rows = [
    // ---- practical questions ----
    ["fees", "Fees & batch date", /fees?\b|price|cost|amount|installment|\bemi\b|batch|start(ing)? date|\bethra\b|\beppo/,
      "The academy will share the current fees and the next batch date with you directly.", ["courses", "location", "contact"], [ask("Hi, please share the fees and next batch date."), call]],
    ["location", "Location", /where|location|address|\bplace\b|\bmap\b|evid|reach you/,
      "1st Floor, Dharani Tower, near Moosakutty Bus Stand, Pattambi Road, Perinthalmanna, Malappuram, Kerala 679322.", ["courses", "fees", "contact"],
      [{ text: "Open in Google Maps", href: "https://www.google.com/maps/search/?api=1&query=Dharani+Tower+Pattambi+Road+Perinthalmanna" }, call]],
    ["certificate", "Certificate", /certificat/,
      "Please check the current certificate details with the academy.", ["courses", "contact"], [ask("Hi, do you give a certificate after the course?")]],
    ["mode", "Timings & online classes", /online|offline|timing|class time|weekend|evening|part.?time|hostel|language|malayalam/,
      "For class timings, online or offline options, language and accommodation, please check with the academy.", ["courses", "location"], [ask("Hi, I have a question about class timings and mode."), call]],
    ["career", "Jobs & careers", /\bjobs?\b|career|placement|salary|\bwork after|freelanc|scope|joli/,
      "With these skills learners can aim for roles such as:\n• Social Media Executive\n• SEO Executive\n• Digital Marketing Executive\n• Performance Marketer\n• Content Creator\n• Graphic Designer\n• Freelancer\nYou can also use them to grow your own business. For placement support, please ask the academy.", ["which", "courses", "fees"], [ask("Hi, do you offer placement support?")]],
    ["which", "Which course suits me?", /which course|suggest|recommend|suit|best course|confus|choose|difference/,
      "Pick by your goal:\n• Only design: Graphic Design (2 months)\n• Run ads and grow businesses online: Digital Marketing (4 months)\n• Design and marketing together: Creative Marketing Pro (6 months)\n• Grow your own name or become a creator: Influencer & Personal Branding (3 months)", ["design", "digital", "creativepro", "influencer"]],
    ["duration", "Course durations", /^(?!.*(design|digital|creative|influencer|brand)).*(duration|how long|how many months|ethra (month|masam))/,
      "• Graphic Design: 2 months\n• Influencer & Personal Branding: 3 months\n• Digital Marketing: 4 months\n• Creative Marketing Pro: 6 months", ["which", "fees"]],

    // ---- courses ----
    ["creativepro", "Creative Marketing Pro", /creative market|marketing pro|\bcmp\b|6.?month|design (and|\+|&) (digital )?marketing|combined/,
      "Creative Marketing Pro, 6 months, 12 modules.\n\nMonths 1–2, design: Photoshop, Illustrator, InDesign, file and print.\nMonths 3–6, marketing: funnels, websites, SEO/GEO/AEO, social and content, paid social ads, Google Ads, e-commerce, AI and automation.\n\nYou get 8 design assignments and a final portfolio.", ["roadmap", "tools", "fees"], [pdf("creative-marketing-pro-brochure")]],
    ["roadmap", "Month-by-month plan", /roadmap|month.?wise|month.by.month/,
      "Creative Marketing Pro roadmap:\n1. Photoshop & Illustrator\n2. InDesign & print\n3. Funnels & websites\n4. SEO & social media\n5. Paid ads\n6. E-commerce, AI and final project", ["creativepro", "fees"], [pdf("creative-marketing-pro-brochure")]],
    ["influencer", "Influencer & Branding", /influencer (and|&) personal|personal brand(ing)? course|influencer course|3.?month/,
      "Influencer & Personal Branding, 3 months, 6 modules:\n1. Personal branding\n2. Social media marketing\n3. Content and video creation\n4. Influencer marketing\n5. Monetisation and brand deals\n6. AI tools for creators\n\nSelf-learning videos and study material are included.", ["branding", "video", "monetise", "fees"], [pdf("influencer-personal-branding-brochure")]],
    ["design", "Graphic Design course", /graphic|design(ing)? course|poster design|2.?month|^design/,
      "Graphic Design, 2 months (8 weeks), beginner friendly.\n\n• Photoshop: photo editing and posters\n• Illustrator: logos and branding\n• InDesign: brochures and catalogues\n• File and print knowledge\n\n8 practical assignments and a final portfolio. Video editing, motion graphics and 3D are not part of this course.", ["photoshop", "illustrator", "indesign", "assignments", "fees"], [pdf("graphic-design-syllabus")]],
    ["assignments", "Assignments", /assignment|portfolio|practical|project|assessment/,
      "Graphic Design assignments:\n1. Social media post\n2. Instagram story\n3. Poster or ad\n4. Logo design\n5. Business card\n6. Flyer or brochure\n7. Catalogue or menu\n8. Final portfolio\nEach goes from brief to draft, feedback and final file.", ["design", "creativepro"]],

    // ---- marketing basics ----
    ["whatdm", "What is digital marketing?", /what('?s| is)? (a |the )?digital marketing|digital marketing (enth|entha|meaning)|enthanu digital/,
      "Digital marketing is promoting a business online: through search engines, social media, ads, websites, content, email and WhatsApp. The aim is to reach the right people, turn them into enquiries or buyers, and measure the results.", ["funnel", "seo", "metaads", "digital"]],
    ["digital", "Digital Marketing course", /digital market|\bdm\b|4.?month|marketing course|syllabus.*marketing/,
      "Digital Marketing, 4 months, 8 modules:\n1. Funnels and basics\n2. Website building\n3. SEO, GEO and AEO\n4. Social media and content\n5. Paid social ads\n6. Google Ads\n7. E-commerce\n8. AI tools and automation", ["website", "seo", "metaads", "googleads", "fees"], [pdf("digital-marketing-brochure")]],
    ["aeo", "What is AEO?", /\baeo\b|answer engine|featured snippet|voice search/,
      "AEO (Answer Engine Optimisation) helps your content become the direct answer: featured snippets, Google AI Overviews and voice search, using FAQs and schema markup." + BOTH, ["seo", "geo", ...AFTER_DM.slice(0, 1)]],
    ["geo", "What is GEO?", /\bgeo\b|generative engine|rank.*(chatgpt|gemini|perplexity)/,
      "GEO (Generative Engine Optimisation) helps a brand appear in AI answers from ChatGPT, Gemini and Perplexity, through authority, brand mentions and content AI can quote." + BOTH, ["seo", "aeo", "digital"]],
    ["seo", "What is SEO?", /\bseo\b|search engine|google ranking|rank (on|in) google|keyword research|semrush|business profile/,
      "SEO (Search Engine Optimisation) helps a website show up in Google without paying per click. You learn keyword research, on-page and technical SEO, link building, local SEO, Google Business Profile and tools like Semrush." + BOTH, ["geo", "aeo", ...AFTER_DM.slice(0, 1)]],
    ["googleads", "Google Ads", /google ads?|adwords|\bppc\b|search ads?|display ads?|youtube ads?|shopping ads?|performance max|demand gen/,
      "Google Ads puts your business in Search, YouTube, Display and Shopping. You learn account setup, keywords, every campaign type including Performance Max and Demand Gen, conversion tracking, bidding, remarketing and reports." + BOTH, ["metaads", "analytics", "digital"]],
    ["otherads", "Other ad platforms", /snapchat|linkedin|telegram|sharechat/,
      "Besides Meta and Google you learn:\n• Snapchat Ads for young audiences\n• LinkedIn Ads for business customers\n• Telegram Ads for channels and communities\n• ShareChat Ads for regional-language audiences" + BOTH, ["metaads", "googleads"]],
    ["metaads", "Meta Ads", /meta ads?|facebook ads?|instagram ads?|paid ads?|paid social|\bads?\b|advertis|pixel|lookalike|retarget/,
      "Meta Ads are paid campaigns on Facebook and Instagram. You learn Business Manager, Pixel and Conversions API, audiences, image, video and carousel creatives, budgets, lead and WhatsApp campaigns, retargeting and reporting, with Claude and Manus AI to help." + BOTH, ["googleads", "otherads", "funnel"]],
    ["ecommerce", "E-commerce", /e.?commerce|online store|online shop|shopify|woocommerce|amazon|flipkart|meesho|sell online/,
      "E-commerce covers store setup on Shopify and WooCommerce, product research and listings, payments and shipping, selling on Amazon, Flipkart and Meesho, catalogue ads, and keeping customers through email and WhatsApp." + BOTH, ["website", "metaads"]],
    ["automation", "Automation", /automat|n8n|zapier|\bmake\.com|\bcrm\b|workflow|ai agent/,
      "Automation means letting software do repeat work: n8n, Zapier and Make workflows, lead capture to CRM and WhatsApp follow-up, automatic reports, AI agents and post scheduling." + BOTH, ["aitools", "digital"]],
    ["aitools", "AI tools", /\bai\b|chatgpt|claude|gemini|perplexity|canva|manus|artificial/,
      "AI tools you'll meet:\n• Writing: Claude, ChatGPT, Gemini\n• Design and video: Canva AI, AI image and video tools\n• Research: Perplexity, Manus\n• Automation: n8n, Zapier, Make\n\nAI tools are part of the Digital Marketing, Creative Marketing Pro and Influencer courses.", ["automation", "website", "courses"]],
    ["website", "Website building", /web ?site|wordpress|web design|landing page|lovable|antigravity|domain|hosting/,
      "You learn to build business websites two ways: WordPress (domain, hosting, themes, plugins, speed and security) and AI tools such as Antigravity, Claude AI and Lovable AI." + BOTH, ["seo", "ecommerce"]],
    ["funnel", "Marketing funnel", /funnel|awareness|consideration|retention|target audience|\bpersonas?\b|\bkpi/,
      "A marketing funnel is the customer's journey: Awareness → Consideration → Conversion → Retention. You learn to map it for any business, with audience personas, positioning, goals and budgets." + BOTH, ["analytics", "metaads"]],
    ["analytics", "Analytics & tracking", /analytics|\bga4\b|tag manager|tracking|looker|report/,
      "Analytics shows what is working. You learn GA4, Google Tag Manager, conversion tracking and Looker Studio dashboards." + BOTH, ["funnel", "googleads"]],
    ["video", "Content & video", /video|reels?|shoot|edit(ing)?\b|script|thumbnail|caption/,
      "You learn phone-first content creation: scripting, shooting (light, sound, framing), editing reels and long videos, thumbnails, captions, hooks and speaking on camera.\n\nTaught in: Influencer & Personal Branding (3 months). The marketing courses also cover reels and short video.", ["influencer", "social"]],
    ["monetise", "Earning & brand deals", /monetis|monetiz|brand deals?|sponsor|affiliate|earn|media kit|collab/,
      "Creators can earn through sponsored posts and brand deals, affiliate marketing, platform monetisation and selling digital products or courses. You learn media kits, rate cards, pitching, negotiation and contracts.\n\nTaught in: Influencer & Personal Branding (3 months).", ["influencer", "fees"]],
    ["infmkt", "Influencer marketing", /influencer|influencing/,
      "Influencer marketing is promoting a brand through creators. You learn both sides: growing as an influencer (niche, media kit, pricing) and running campaigns for a brand (finding creators, briefs, micro and macro influencers, contracts, ROI).", ["influencer", "monetise"]],
    ["branding", "Personal branding", /personal brand|branding|niche/,
      "Personal branding is becoming known for something. The steps: discover your niche, position what you stand for, present your look and voice, then grow trust and authority.", ["influencer", "video"]],
    ["social", "Social media marketing", /social media|instagram|facebook|youtube|content market|content calendar|copywrit|blog|\bsmm\b|content/,
      "Social media and content marketing: platform strategy for Instagram, Facebook, YouTube and LinkedIn, content calendars, reels, community, copywriting, blogs and reporting.", ["metaads", "video", "digital"]],
    ["photoshop", "Photoshop", /photoshop|photo editing/,
      "Photoshop is for editing images: tools, layers and masks, colour correction and retouching, background removal, compositing and promotional posters.\n\nTaught in: Graphic Design and Creative Marketing Pro.", ["illustrator", "indesign", "design"]],
    ["illustrator", "Illustrator", /illustrator|vector|logo/,
      "Illustrator is for vector design: shapes and the Pen tool, typography and colour, logos, icons, illustrations and business cards.\n\nTaught in: Graphic Design and Creative Marketing Pro.", ["photoshop", "indesign", "design"]],
    ["indesign", "InDesign", /in ?design|brochure design|catalogue|layout/,
      "InDesign is for layouts: flyers, brochures, newsletters, catalogues and menus, with paragraph styles, master pages and print-ready PDFs.\n\nTaught in: Graphic Design and Creative Marketing Pro.", ["print", "design"]],
    ["print", "Print & file formats", /print|cmyk|\brgb\b|bleed|resolution|file format|\bpdf\b|\bpng\b/,
      "You learn RGB for screens and CMYK for print, resolution, bleed and safe margins, and when to use JPG, PNG, PDF, PSD, AI, INDD and SVG.", ["indesign", "design"]],
    ["tools", "Tools you'll learn", /tools?\b|software|apps?\b/,
      "Design: Photoshop, Illustrator, InDesign, Canva AI.\nMarketing: WordPress, Shopify, WooCommerce, Semrush, GA4, Tag Manager, Meta and Google Ads.\nAI and automation: Claude, ChatGPT, Gemini, Perplexity, n8n, Zapier, Make.", ["courses", "aitools"]],

    // ---- general ----
    ["experience", "Who can join?", /experience|beginner|join|eligib|qualification|plus two|degree|student|job seeker|business|age/,
      "No experience is needed. Students, graduates, job seekers, working professionals, business owners, freelancers and creators can all join.", ["which", "courses", "fees"]],
    ["contact", "Talk to a person", /contact|call|phone|number|whatsapp|talk|enquir|admission|demo/,
      "Call +91 75109 00094 or +91 75109 00096, or message us on WhatsApp.", ["courses", "location"], [ask("Hi, I have a question about your courses."), call, call2]],
    ["courses", "Courses", /course|class|syllabus|padik|what do you (teach|offer)/,
      "We have four courses:\n• Creative Marketing Pro (6 months)\n• Digital Marketing (4 months)\n• Graphic Design (2 months)\n• Influencer & Personal Branding (3 months)\nWhich one would you like to know about?", ["creativepro", "digital", "design", "influencer", "which"]],
    ["hello", "Hello", /^(hi+|hello|hey|hai|salam|good (morning|evening))\b/,
      "Hello! 👋 What would you like to know?", ["courses", "which", "fees", "whatdm"]]
  ];

  window.FYNDY_DATA = {
    topics: rows.map(([id, label, match, answer, next, links]) => ({ id, label, match, answer, next, links })),
    start: ["courses", "which", "whatdm", "fees", "location", "contact"]
  };
})();

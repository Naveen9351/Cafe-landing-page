const fs = require('fs');
const path = require('path');

const BUILD_DIR = path.join(__dirname, '..', 'build');
const BASE_URL = 'https://www.dineviq.com';

const ROUTE_SEO = [
  {
    route: '/pricing',
    title: 'Pricing Plans & Packages | DineviQ Restaurant & Cafe POS',
    description: 'Compare DineviQ restaurant and cafe POS software plans starting at ₹499/month (Starter ₹499, Growth ₹799, Pro ₹999, Custom Add-ons) with a 14-day free trial.',
    h1: 'DineviQ Pricing Plans & Packages (Starting ₹499/month)',
    body: 'Choose transparent Indian pricing for your cafe or restaurant: Starter (₹499/mo), Growth (₹799/mo), Pro (₹999/mo), or Custom Add-ons. Includes 14-day free trial, complimentary menu setup, and 24/7 WhatsApp support.'
  },
  {
    route: '/products',
    title: 'Products Suite — QR Ordering, KDS & Cloud POS | DineviQ',
    description: 'Explore DineviQ flagship restaurant software products: Contactless QR Table Dining, Multi-Station Kitchen Display System (KDS), Cloud POS Billing, Recipe Inventory, and WhatsApp CRM.',
    h1: 'DineviQ Products Suite — Cloud POS, QR Table Ordering & KDS',
    body: 'Unified restaurant platform combining table QR code self-ordering, sub-50ms kitchen KDS routing, fast counter POS billing, BOM recipe stock depletion, Khata ledger, and AI sales forecasting.'
  },
  {
    route: '/solutions',
    title: 'Solutions for Cafes, QSRs, Fine Dining & Cloud Kitchens | DineviQ',
    description: 'Discover how DineviQ adapts to coffee shops, bakeries, QSR counters, fine dining restaurants, and multi-outlet food franchises across India.',
    h1: 'Restaurant & Cafe Solutions for Every Food Business Model',
    body: 'Engineered for high-volume specialty cafes, fast-food QSRs, multi-course dine-in restaurants, cloud kitchens, and multi-branch franchise chains.'
  },
  {
    route: '/features/pos-billing',
    title: 'Cloud POS & Thermal Receipt Billing | DineviQ',
    description: 'High-speed cloud POS billing in Indian Rupees with 80mm/58mm thermal receipts, table floorplans, split payments, GST invoicing, and Khata credit ledger.',
    h1: 'DineviQ Cloud POS & Thermal Billing in Indian Rupees (₹)',
    body: 'Ring up walk-in and dine-in orders in seconds with split bills, GST calculation, UPI QR receipts, thermal ESC/POS printing, staff PIN roles, and Khata credit ledger.'
  },
  {
    route: '/features/kitchen-ops',
    title: 'Kitchen Display System (KDS) for Restaurants | DineviQ',
    description: 'Eliminate paper KOT chaos with DineviQ Multi-Station Kitchen Display System (KDS) featuring sub-50ms order dispatch and color-coded SLA timers.',
    h1: 'DineviQ Multi-Station Kitchen Display System (KDS)',
    body: 'Paperless kitchen coordination with automatic line routing across Grill, Bar, Fryer, Bakery, and Expo stations, live SLA countdown timers, and instant ready notifications.'
  },
  {
    route: '/features/inventory',
    title: 'Recipe-Level Inventory & Wastage Management | DineviQ',
    description: 'Automatic Bill of Materials (BOM) raw ingredient stock deduction, low-stock WhatsApp alerts, supplier Purchase Orders, and wastage audits.',
    h1: 'DineviQ Recipe-Level Inventory & Wastage Control',
    body: 'Track raw ingredients automatically with every dish billed, receive low-stock threshold alerts, generate vendor Purchase Orders, and eliminate unaccounted kitchen variance.'
  },
  {
    route: '/features/crm-loyalty',
    title: 'WhatsApp CRM & Customer Loyalty Engine | DineviQ',
    description: 'Automate WhatsApp digital bills, collect customer profiles, and reward repeat diners with cashback points and win-back campaigns.',
    h1: 'DineviQ Guest CRM & WhatsApp Loyalty Engine',
    body: 'Capture guest profiles seamlessly at checkout, send instant WhatsApp receipts, track repeat visits, and boost retention with cashback points.'
  },
  {
    route: '/features/ai-copilot',
    title: 'DineviQ AI Copilot — Menu Digitizer & Sales Forecasting',
    description: 'Digitize paper menus in minutes using AI OCR, forecast peak-hour kitchen demand, and optimize menu margins with DineviQ AI Copilot.',
    h1: 'DineviQ AI Copilot — Demand Forecasting & Paper Menu Digitizer',
    body: 'Convert paper menu photos into structured digital catalogs, forecast rush hours, identify top-margin dishes, and reduce deadstock waste.'
  },
  {
    route: '/demo',
    title: 'Book a 15-Min Live Demo | DineviQ Restaurant & Cafe OS',
    description: 'Schedule a personalized 1-on-1 walkthrough of DineviQ Cloud POS, QR Ordering, and KDS for your cafe or restaurant.',
    h1: 'Schedule a Personalized DineviQ Live Walkthrough',
    body: 'See how DineviQ speeds up table turns, streamlines kitchen KOTs, and simplifies restaurant billing in a free 15-minute live demo.'
  },
  {
    route: '/about',
    title: 'About DineviQ — Modern Restaurant & Cafe Technology',
    description: 'Learn about DineviQ Technologies, our mission to eliminate paper tickets and billing friction for Indian cafes and restaurants.',
    h1: 'About DineviQ — Built for Modern Restaurant Operators',
    body: 'DineviQ is built in India to deliver zero-latency QR ordering, Kitchen Display Systems, and Cloud POS on any device with zero hardware lock-in.'
  },
  {
    route: '/contact',
    title: 'Contact DineviQ Support & Sales | +91 96801 32562',
    description: 'Connect with DineviQ 24/7 support and sales via email (support@dineviq.com), phone, or WhatsApp (+91 96801 32562).',
    h1: 'Contact DineviQ Support & Enterprise Sales',
    body: 'Reach the DineviQ team anytime at support@dineviq.com or +91 96801 32562 on WhatsApp for onboarding, demos, and technical assistance.'
  },
  {
    route: '/careers',
    title: 'Careers at DineviQ | Join Our Team',
    description: 'Explore engineering, product, and growth career opportunities at DineviQ Technologies.',
    h1: 'Careers at DineviQ — Build the Future of Hospitality Tech',
    body: 'Join our team of engineers, designers, and hospitality specialists building autonomous restaurant software.'
  },
  {
    route: '/press-kit',
    title: 'DineviQ Press Kit & Official Brand Assets',
    description: 'Download official DineviQ brand logos, product descriptions, and media guidelines.',
    h1: 'DineviQ Official Brand & Press Kit',
    body: 'Official DineviQ logos, brand identity guidelines, and company overview for media and partners.'
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy | DineviQ',
    description: 'Read the DineviQ Privacy Policy covering data handling, security, and merchant/diner privacy practices.',
    h1: 'DineviQ Privacy Policy',
    body: 'Information on how DineviQ Technologies collects, protects, and manages restaurant and diner data.'
  },
  {
    route: '/terms-of-service',
    title: 'Terms of Service | DineviQ',
    description: 'Read the DineviQ Terms of Service governing platform subscriptions, POS usage, and merchant accounts.',
    h1: 'DineviQ Terms of Service',
    body: 'Terms and conditions for using DineviQ cloud restaurant management software, QR ordering, and POS services.'
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildNavHtml() {
  return [
    '<header style="padding:16px 24px;border-bottom:1px solid #e2e8f0;font-family:Inter,sans-serif;display:flex;justify-content:space-between;align-items:center;">',
    '<a href="/" style="font-weight:900;font-size:20px;color:#0f172a;text-decoration:none;">DineviQ</a>',
    '<nav aria-label="Primary Navigation" style="display:flex;gap:16px;font-size:14px;">',
    '<a href="/products">Products</a>',
    '<a href="/solutions">Solutions</a>',
    '<a href="/pricing">Pricing</a>',
    '<a href="/features/pos-billing">POS Billing</a>',
    '<a href="/features/kitchen-ops">Kitchen KDS</a>',
    '<a href="/about">About</a>',
    '<a href="/contact">Contact</a>',
    '<a href="/demo">Book Demo</a>',
    '</nav>',
    '</header>'
  ].join('');
}

function run() {
  const indexHtmlPath = path.join(BUILD_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.warn('⚠️ build/index.html not found; skipping route prerendering.');
    return;
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  let generatedCount = 0;

  for (const cfg of ROUTE_SEO) {
    const cleanRoute = cfg.route.replace(/^\/+|\/+$/g, '');
    if (!cleanRoute) continue;

    const canonicalUrl = `${BASE_URL}/${cleanRoute}`;
    const safeTitle = escapeHtml(cfg.title);
    const safeDesc = escapeHtml(cfg.description);

    let html = baseHtml;

    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
    html = html.replace(
      /(<meta\s+name=["']description["']\s+content=)["'][^"']*["']/i,
      `$1"${safeDesc}"`
    );
    html = html.replace(
      /(<link\s+rel=["']canonical["']\s+href=)["'][^"']*["']/i,
      `$1"${canonicalUrl}"`
    );
    html = html.replace(
      /(<meta\s+property=["']og:title["']\s+content=)["'][^"']*["']/i,
      `$1"${safeTitle}"`
    );
    html = html.replace(
      /(<meta\s+property=["']og:description["']\s+content=)["'][^"']*["']/i,
      `$1"${safeDesc}"`
    );
    html = html.replace(
      /(<meta\s+property=["']og:url["']\s+content=)["'][^"']*["']/i,
      `$1"${canonicalUrl}"`
    );
    html = html.replace(
      /(<meta\s+name=["']twitter:title["']\s+content=)["'][^"']*["']/i,
      `$1"${safeTitle}"`
    );
    html = html.replace(
      /(<meta\s+name=["']twitter:description["']\s+content=)["'][^"']*["']/i,
      `$1"${safeDesc}"`
    );
    html = html.replace(
      /(<meta\s+name=["']twitter:url["']\s+content=)["'][^"']*["']/i,
      `$1"${canonicalUrl}"`
    );

    const routeNoscriptInner = [
      buildNavHtml(),
      `<main style="max-width:960px;margin:40px auto;padding:0 20px;font-family:Inter,sans-serif;color:#0f172a;line-height:1.6;">`,
      `<h1>${escapeHtml(cfg.h1)}</h1>`,
      `<p>${escapeHtml(cfg.body)}</p>`,
      `<p><a href="/">Back to DineviQ Home</a> • <a href="/pricing">Pricing Plans</a> • <a href="/products">Products Suite</a> • <a href="/demo">Book Live Demo</a></p>`,
      `</main>`,
      `<footer style="max-width:960px;margin:40px auto;padding:20px;border-top:1px solid #e2e8f0;font-family:Inter,sans-serif;font-size:13px;color:#475569;">`,
      `<p>Follow DineviQ: <a href="https://www.linkedin.com/company/dineviq" rel="me">LinkedIn</a> | <a href="https://www.instagram.com/dineviq._" rel="me">Instagram</a></p>`,
      `</footer>`
    ].join('');

    html = html.replace(
      /(<div id=["']root["']><\/div>)\s*<noscript>[\s\S]*?<\/noscript>/i,
      `$1<noscript>${routeNoscriptInner}</noscript>`
    );

    const outDir = path.join(BUILD_DIR, cleanRoute);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    generatedCount++;
  }

  console.log(`✅ SEO Prerender: Generated ${generatedCount} static route HTML files in build/`);
}

run();

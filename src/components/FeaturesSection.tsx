"use client";

import RevealOnScroll from "./RevealOnScroll";

const features = [
  {
    icon: "📋",
    iconClass: "green",
    label: "Core",
    title: "Net Terms & AR Ledger",
    desc: "Net 15/30/60/90 at checkout for approved accounts. Real accounts receivable with aging buckets, partial payments, overdue alerts, online invoice payment, and QuickBooks/Xero sync.",
    hero: true,
  },
  {
    icon: "⚡",
    iconClass: "green",
    label: "Architecture",
    title: "Zero Theme Injection",
    desc: "Every competitor injects code into your theme and breaks it on updates. SupplyGrid runs entirely on Shopify Functions — native infrastructure, zero conflicts, works with any theme forever.",
  },
  {
    icon: "🏭",
    iconClass: "amber",
    label: "Unique",
    title: "Factory Order Tracking",
    desc: "Mark products as Factory Order with lead times, MOQs, and deposit requirements. Full status workflow from Pending to In Production to Shipped. Buyers track status in their portal.",
    badge: "Exclusive",
  },
  {
    icon: "📊",
    iconClass: "amber",
    label: "Tariffs",
    title: "Tariff Surcharge Manager",
    desc: "Apply surcharges by manufacturer, category, or country of origin. Stack multiple tariffs. Schedule effective dates. Notify all accounts in one click. Full audit log.",
    badge: "Hot in 2026",
    badgeHot: true,
  },
  {
    icon: "🔍",
    iconClass: "green",
    label: "Fitment",
    title: "Product Finder / Fitment",
    desc: "Customizable 2-5 dropdown compatibility search. Vehicle, printer cartridges, gun parts, HVAC filters — any finder you need. NHTSA + ACES/PIES XML import for auto parts dealers.",
    badge: "Exclusive",
  },
  {
    icon: "📄",
    iconClass: "green",
    label: "Documents",
    title: "Quote Builder",
    desc: "Buyer or rep builds a quote, merchant revises and approves, buyer converts to order in one click. Produces a branded PDF professional enough to attach to a bid package.",
  },
  {
    icon: "📖",
    iconClass: "amber",
    label: "PDFs",
    title: "Catalog & Cut Sheets",
    desc: "Generate full product catalogs or single-product cut sheets with or without pricing. Compatibility data inline. AI-enriched descriptions. Your contractors hand these to their customers.",
    badge: "Exclusive",
  },
  {
    icon: "👥",
    iconClass: "green",
    label: "Accounts",
    title: "Trade Account Management",
    desc: "Custom application with contractor license, resale cert upload, W-9 storage, credit limits, tax exemption, account expiry, multi-ship-to addresses, and an approval workflow.",
  },
  {
    icon: "🧑‍💼",
    iconClass: "amber",
    label: "Pro",
    title: "Sales Rep Portal",
    desc: "Standalone rep login. Reps see only their book of accounts, place orders on behalf of customers, follow up on quotes, and track commissions — without Shopify admin access.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="features-section" id="features">
      <div className="section-inner">
        <RevealOnScroll>
          <div className="eyebrow">14 feature modules</div>
        </RevealOnScroll>
        <RevealOnScroll>
          <h2>
            Everything a real distribution
            <br />
            operation <span className="serif">actually needs.</span>
          </h2>
        </RevealOnScroll>
        <div className="feat-grid">
          {features.map((f, i) => (
            <RevealOnScroll key={i}>
              <div className={`feat-card ${f.hero ? "hero-feat" : ""}`}>
                {f.badge && (
                  <div className={`feat-excl ${f.badgeHot ? "hot" : ""}`}>
                    {f.badge}
                  </div>
                )}
                <div className={`feat-icon ${f.iconClass}`}>{f.icon}</div>
                <div className="feat-label">{f.label}</div>
                <div className="feat-title">{f.title}</div>
                <div className="feat-desc">{f.desc}</div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <style jsx>{`
        .features-section {
          background: var(--bg);
          padding: 6rem 3rem;
          position: relative;
          z-index: 1;
        }
        .section-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .eyebrow {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--green);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .eyebrow::before {
          content: "";
          width: 20px;
          height: 2px;
          background: var(--green);
        }
        h2 {
          font-family: "Cabinet Grotesk", sans-serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin-bottom: 1rem;
          color: var(--ink);
        }
        h2 .serif {
          font-family: "Instrument Serif", serif;
          font-style: italic;
          font-weight: 400;
          color: var(--green);
        }
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .feat-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.75rem;
          position: relative;
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .feat-card:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }
        .feat-card.hero-feat {
          border-color: var(--green);
          border-width: 1.5px;
        }
        .feat-card.hero-feat::before {
          content: "";
          position: absolute;
          top: 0;
          left: 1.75rem;
          right: 1.75rem;
          height: 3px;
          background: var(--green);
          border-radius: 0 0 3px 3px;
        }
        .feat-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          margin-bottom: 1.25rem;
        }
        .feat-icon.green {
          background: var(--green-light);
        }
        .feat-icon.amber {
          background: var(--amber-light);
        }
        .feat-excl {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: var(--green);
          color: var(--white);
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 0.2rem 0.55rem;
          border-radius: 100px;
        }
        .feat-excl.hot {
          background: var(--amber);
        }
        .feat-label {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--green);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }
        .feat-title {
          font-family: "Cabinet Grotesk", sans-serif;
          font-size: 1.1rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 0.6rem;
          color: var(--ink);
        }
        .feat-desc {
          font-size: 0.875rem;
          color: var(--ink3);
          line-height: 1.65;
        }
        @media (max-width: 960px) {
          .features-section {
            padding: 4rem 1.5rem;
          }
          .feat-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 600px) {
          .feat-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

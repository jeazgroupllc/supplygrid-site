"use client";

import RevealOnScroll from "./RevealOnScroll";

const plans = [
  {
    name: "Starter",
    price: "$29",
    priceUnit: "/mo",
    desc: "Core B2B — get your wholesale channel running on solid architecture.",
    feats: [
      { text: "Shopify Functions pricing", on: true },
      { text: "Trade account applications", on: true },
      { text: "Customer tier pricing", on: true },
      { text: "Net terms at checkout", on: true },
      { text: "Quick order form", on: true },
      { text: "Buyer portal", on: true },
      { text: "Tax exemption per account", on: true },
      { text: "AR ledger", on: false },
      { text: "Tariff surcharges", on: false },
      { text: "Factory orders", on: false },
    ],
    btnLabel: "Get started",
    btnClass: "s",
    featured: false,
    delay: 0,
  },
  {
    name: "Growth",
    price: "$79",
    priceUnit: "/mo",
    desc: "Full distributor ops — AR, invoicing, tariffs, quotes, and QuickBooks sync.",
    feats: [
      { text: "Everything in Starter", on: true },
      { text: "Full AR ledger + aging", on: true },
      { text: "PDF invoice generation", on: true },
      { text: "QuickBooks + Xero sync", on: true },
      { text: "Tariff surcharge manager", on: true },
      { text: "Factory order tracking", on: true },
      { text: "Quote builder", on: true },
      { text: "Credit limits", on: true },
      { text: "Reorder reminders", on: true },
      { text: "Product finder", on: false },
      { text: "Catalog + cut sheet PDFs", on: false },
    ],
    btnLabel: "Start free trial →",
    btnClass: "p",
    featured: true,
    delay: 0.1,
  },
  {
    name: "Pro",
    price: "$149",
    priceUnit: "/mo",
    desc: "Full platform — fitment, PDFs, rep portal, white label, and API access.",
    feats: [
      { text: "Everything in Growth", on: true },
      { text: "Product finder / fitment", on: true },
      { text: "NHTSA + ACES/PIES import", on: true },
      { text: "Catalog PDF builder", on: true },
      { text: "Cut sheet generator", on: true },
      { text: "Sales rep portal", on: true },
      { text: "Commission tracking", on: true },
      { text: "Analytics dashboard", on: true },
      { text: "White label", on: true },
      { text: "REST API access", on: true },
    ],
    btnLabel: "Start free trial",
    btnClass: "s",
    featured: false,
    delay: 0.2,
  },
  {
    name: "Enterprise",
    price: "Custom",
    priceUnit: "",
    desc: "Custom onboarding, SLA support, bespoke integrations, annual pricing.",
    feats: [
      { text: "Everything in Pro", on: true },
      { text: "Dedicated onboarding", on: true },
      { text: "Custom integrations", on: true },
      { text: "SLA support", on: true },
      { text: "Annual plan discount", on: true },
      { text: "Priority feature requests", on: true },
    ],
    btnLabel: "Contact us",
    btnClass: "s",
    featured: false,
    delay: 0.3,
  },
];

export default function PricingSection() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="section-inner">
        <RevealOnScroll>
          <div className="pricing-head">
            <div className="eyebrow center">Pricing</div>
            <h2>
              Simple pricing.
              <br />
              <span className="serif">No surprises.</span>
            </h2>
            <p>
              Start free. Upgrade when your operation needs more. All plans
              include a 14-day free trial.
            </p>
          </div>
        </RevealOnScroll>

        <div className="plans-grid">
          {plans.map((plan, i) => (
            <RevealOnScroll key={i} delay={plan.delay}>
              <div className={`plan-card ${plan.featured ? "featured" : ""}`}>
                {plan.featured && (
                  <div className="popular-badge">Most popular</div>
                )}
                <div className="plan-name">{plan.name}</div>
                <div
                  className="plan-price"
                  style={
                    plan.name === "Enterprise"
                      ? { fontSize: "2.25rem" }
                      : undefined
                  }
                >
                  {plan.price}
                  {plan.priceUnit && <span>{plan.priceUnit}</span>}
                </div>
                <div className="plan-desc">{plan.desc}</div>
                <ul className="plan-feats">
                  {plan.feats.map((f, j) => (
                    <li key={j} className={f.on ? "" : "off"}>
                      {f.text}
                    </li>
                  ))}
                </ul>
                <a href="#" className={`plan-btn ${plan.btnClass}`}>
                  {plan.btnLabel}
                </a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <style jsx>{`
        .pricing-section {
          background: var(--white);
          border-top: 1px solid var(--border);
          padding: 6rem 3rem;
          position: relative;
          z-index: 1;
        }
        .section-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .pricing-head {
          text-align: center;
          margin-bottom: 3.5rem;
        }
        .pricing-head p {
          color: var(--ink3);
          margin-top: 0.5rem;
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
        .eyebrow.center {
          justify-content: center;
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
        .plans-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .plan-card {
          background: var(--bg);
          border: 1.5px solid var(--border);
          border-radius: 12px;
          padding: 1.75rem;
          position: relative;
        }
        .plan-card.featured {
          background: var(--white);
          border-color: var(--green);
          border-width: 2px;
        }
        .popular-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--green);
          color: var(--white);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 0.25rem 0.85rem;
          border-radius: 100px;
          white-space: nowrap;
        }
        .plan-name {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--ink3);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }
        .plan-price {
          font-family: "Cabinet Grotesk", sans-serif;
          font-size: 2.75rem;
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1;
          color: var(--ink);
          margin-bottom: 0.25rem;
        }
        .plan-price span {
          font-family: "Instrument Sans", sans-serif;
          font-size: 0.9rem;
          font-weight: 400;
          color: var(--ink3);
        }
        .plan-desc {
          font-size: 0.82rem;
          color: var(--ink3);
          line-height: 1.6;
          margin: 1rem 0 1.25rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border);
        }
        .plan-feats {
          list-style: none;
          margin-bottom: 1.75rem;
          padding: 0;
        }
        .plan-feats li {
          font-size: 0.82rem;
          color: var(--ink3);
          padding: 0.3rem 0;
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          line-height: 1.4;
        }
        .plan-feats li::before {
          content: "✓";
          color: var(--green);
          font-weight: 700;
          flex-shrink: 0;
        }
        .plan-feats li.off {
          color: var(--ink4);
        }
        .plan-feats li.off::before {
          content: "–";
          color: var(--ink4);
        }
        .plan-btn {
          width: 100%;
          padding: 0.7rem;
          border-radius: 8px;
          font-family: inherit;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          text-decoration: none;
          display: block;
          text-align: center;
          transition: all 0.15s;
        }
        .plan-btn.p {
          background: var(--green);
          color: var(--white);
        }
        .plan-btn.p:hover {
          background: var(--green-mid);
        }
        .plan-btn.s {
          background: transparent;
          color: var(--ink2);
          border: 1.5px solid var(--border2);
        }
        .plan-btn.s:hover {
          border-color: var(--ink3);
          color: var(--ink);
        }
        @media (max-width: 960px) {
          .pricing-section {
            padding: 4rem 1.5rem;
          }
          .plans-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 600px) {
          .plans-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

"use client";

import RevealOnScroll from "./RevealOnScroll";

const stats = [
  { num: "$0", label: "Required to start — free trial, no card needed" },
  { num: "14", label: "Feature modules built for distributor operations" },
  { num: "0", label: "Lines of code injected into your Shopify theme" },
  { num: "All", label: "Shopify plans — no Plus required" },
];

export default function ProofSection() {
  return (
    <section className="proof-section">
      <div className="section-inner">
        <div className="proof-grid">
          <RevealOnScroll>
            <div className="eyebrow">Built from the inside</div>
            <div className="proof-quote">
              &ldquo;We built this because <em>we needed it</em> — not because
              we thought it was a good market opportunity.&rdquo;
            </div>
            <p className="proof-body">
              SupplyGrid was built by an actual Shopify distributor who hit the
              same walls as every other trades business on the platform — net
              terms that broke on theme updates, no real AR, no tariff surcharge
              management, no quote PDF professional enough to hand to a building
              owner.
            </p>
            <p className="proof-body">
              Every feature solves a real problem, not a hypothetical one.
              That&apos;s why it works.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <div className="proof-stats">
              {stats.map((s, i) => (
                <div key={i} className="ps">
                  <div className="ps-num">{s.num}</div>
                  <div className="ps-label">{s.label}</div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>

      <style jsx>{`
        .proof-section {
          background: var(--bg);
          padding: 6rem 3rem;
          position: relative;
          z-index: 1;
        }
        .section-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .proof-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 5rem;
          align-items: center;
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
        .proof-quote {
          font-family: "Instrument Serif", serif;
          font-style: italic;
          font-size: 1.65rem;
          line-height: 1.4;
          color: var(--ink);
          margin-bottom: 1.5rem;
        }
        .proof-quote em {
          font-style: normal;
          color: var(--green);
        }
        .proof-body {
          color: var(--ink3);
          line-height: 1.8;
          margin-bottom: 1rem;
        }
        .proof-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border);
          border: 1.5px solid var(--border2);
          border-radius: 12px;
          overflow: hidden;
        }
        .ps {
          background: var(--white);
          padding: 1.5rem;
        }
        .ps-num {
          font-family: "Cabinet Grotesk", sans-serif;
          font-size: 2.5rem;
          font-weight: 900;
          letter-spacing: -0.04em;
          color: var(--green);
          line-height: 1;
        }
        .ps-label {
          font-size: 0.78rem;
          color: var(--ink3);
          margin-top: 0.35rem;
          line-height: 1.4;
        }

        @media (max-width: 960px) {
          .proof-section {
            padding: 4rem 1.5rem;
          }
          .proof-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        @media (max-width: 600px) {
          .proof-stats {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </section>
  );
}

"use client";

import RevealOnScroll from "./RevealOnScroll";

const features = [
  { feat: "Net terms at checkout", others: "~", sg: true },
  { feat: "Real AR ledger with aging", others: "no", sg: true },
  { feat: "Zero theme code injection", others: "no", sg: true },
  { feat: "Tariff surcharge management", others: "no", sg: true },
  { feat: "Factory order tracking", others: "no", sg: true },
  { feat: "Vehicle / fitment search", others: "no", sg: true },
  { feat: "Quote builder + trade PDFs", others: "~", sg: true },
  { feat: "Catalog & cut sheet PDFs", others: "no", sg: true },
  { feat: "Credit limits + hard stop", others: "no", sg: true },
  { feat: "Resale cert + W-9 storage", others: "no", sg: true },
  { feat: "Rep portal + commissions", others: "~", sg: true },
  { feat: "QuickBooks / Xero sync", others: "~", sg: true },
];

function Check({ type }: { type: "yes" | "no" | "partial" }) {
  if (type === "yes") return <span style={{ fontSize: ".9rem", color: "var(--green)" }}>✓</span>;
  if (type === "no") return <span style={{ fontSize: ".9rem", color: "var(--ink4)" }}>✗</span>;
  return <span style={{ fontSize: ".9rem", color: "var(--amber)" }}>~</span>;
}

export default function WhySection() {
  return (
    <section className="why" id="why">
      <div className="section-inner">
        <div className="why-grid">
          <RevealOnScroll>
            <div className="eyebrow">The difference</div>
            <h2>
              Built for distributors.
              <br />
              Not <span className="serif">brands.</span>
            </h2>
            <div className="why-pull">
              &ldquo;Every other wholesale app was built for a gift shop or
              clothing brand. SupplyGrid was built for people who actually run
              distribution operations.&rdquo;
            </div>
            <p className="why-p">
              You&apos;re not a DTC brand testing wholesale on the side. You have
              trade accounts with credit limits, net terms, resale certificates,
              and tax exemptions. You have factory orders with 8-week lead times.
              You have tariff surcharges changing every month. You have
              contractors who need a professional quote PDF to attach to a bid.
            </p>
            <p className="why-p">
              Every feature in SupplyGrid solves a problem we experienced
              firsthand running a real B2B distribution business on Shopify.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <div className="compare-table">
              <div className="ct-head">
                <div className="ct-h">Feature</div>
                <div className="ct-h">Others</div>
                <div className="ct-h hl">SupplyGrid</div>
              </div>
              {features.map((f, i) => (
                <div key={i} className={`ct-r ${i % 2 === 1 ? "even" : ""}`}>
                  <div className="ct-c feat">{f.feat}</div>
                  <div className="ct-c">
                    <Check
                      type={
                        f.others === "~"
                          ? "partial"
                          : f.others === "no"
                            ? "no"
                            : "yes"
                      }
                    />
                  </div>
                  <div className="ct-c">
                    <Check type="yes" />
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>

      <style jsx>{`
        .why {
          background: var(--white);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 6rem 3rem;
          position: relative;
          z-index: 1;
        }
        .section-inner {
          max-width: 1280px;
          margin: 0 auto;
        }
        .why-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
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
        .why-pull {
          font-family: "Instrument Serif", serif;
          font-style: italic;
          font-size: 1.5rem;
          line-height: 1.4;
          color: var(--ink);
          border-left: 3px solid var(--green);
          padding: 1rem 1.5rem;
          margin: 2rem 0;
          background: var(--green-light);
          border-radius: 0 8px 8px 0;
        }
        .why-p {
          color: var(--ink3);
          line-height: 1.8;
          margin-bottom: 1rem;
        }

        /* Compare table */
        .compare-table {
          border: 1.5px solid var(--border2);
          border-radius: 10px;
          overflow: hidden;
        }
        .ct-head {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          background: var(--ink);
        }
        .ct-h {
          padding: 0.75rem 1rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.6);
        }
        .ct-h.hl {
          color: var(--white);
        }
        .ct-r {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          border-bottom: 1px solid var(--border);
        }
        .ct-r:last-child {
          border-bottom: none;
        }
        .ct-r.even {
          background: var(--bg);
        }
        .ct-c {
          padding: 0.65rem 1rem;
          font-size: 0.85rem;
          color: var(--ink3);
          display: flex;
          align-items: center;
        }
        .ct-c.feat {
          color: var(--ink);
          font-weight: 500;
        }

        @media (max-width: 960px) {
          .why {
            padding: 4rem 1.5rem;
          }
          .why-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
}

"use client";

import RevealOnScroll from "./RevealOnScroll";

const surcharges = [
  { name: "China Tariff", applies: "All Chinese-origin products", rate: "25%", badge: "Active", active: true },
  { name: "Steel Section 232", applies: "Steel products + hardware", rate: "10%", badge: "Active", active: true },
  { name: "Aluminum Tariff", applies: "Aluminum products", rate: "15%", badge: "Active", active: true },
  { name: "Canadian Lumber", applies: "Lumber + wood products", rate: "8%", badge: "Apr 1", active: false },
];

export default function TariffSection() {
  return (
    <section className="tariff-section">
      <div className="section-inner">
        <div className="tariff-grid">
          <RevealOnScroll>
            <div className="eyebrow">Built for 2026</div>
            <h2>
              Tariffs changed overnight.
              <br />
              Your system <span className="serif">didn&apos;t.</span>
            </h2>
            <p className="lead">
              Every distributor in America is managing tariff surcharges manually
              right now — baking them quietly into prices and losing margin when
              rates change, or sending email blasts nobody reads.
            </p>
            <p className="body-text">
              SupplyGrid gives you a real system. Create named surcharges by
              manufacturer or country of origin, schedule effective dates, notify
              all wholesale accounts in one click, and track exactly how much
              you&apos;re collecting by period. When the rate changes overnight,
              one field update cascades across every affected product instantly.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <div className="tariff-panel">
              <div className="tp-head">
                <div className="ph-dot" />
                <div className="ph-dot" />
                <div className="ph-dot" />
                <div className="tp-title">Tariff Surcharge Manager</div>
              </div>
              <div className="tp-body">
                {surcharges.map((s, i) => (
                  <div
                    key={i}
                    className={`surcharge-item ${!s.active ? "inactive" : ""}`}
                  >
                    <div>
                      <div className="si-name">{s.name}</div>
                      <div className="si-applies">{s.applies}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
                      <div className="si-rate">{s.rate}</div>
                      <span className={`si-badge ${s.active ? "si-active" : "si-sched"}`}>
                        {s.badge}
                      </span>
                    </div>
                  </div>
                ))}
                <div className="impact-block">
                  <div className="ib-title">Monthly Impact</div>
                  <div className="ib-row">
                    <span>Surcharge revenue collected</span>
                    <span className="ib-val">$6,840</span>
                  </div>
                  <div className="ib-row">
                    <span>Products affected</span>
                    <span className="ib-val">847</span>
                  </div>
                  <div className="ib-row">
                    <span>Accounts notified</span>
                    <span className="ib-val">142</span>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>

      <style jsx>{`
        .tariff-section {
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
        .tariff-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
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
        .lead {
          font-size: 1.05rem;
          color: var(--ink3);
          line-height: 1.75;
          max-width: 560px;
          margin-bottom: 1.25rem;
        }
        .body-text {
          color: var(--ink3);
          line-height: 1.8;
        }

        /* Panel */
        .tariff-panel {
          background: var(--bg);
          border: 1.5px solid var(--border2);
          border-radius: 12px;
          overflow: hidden;
        }
        .tp-head {
          background: var(--white);
          border-bottom: 1px solid var(--border);
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .ph-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--border2);
        }
        .tp-title {
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--ink3);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-left: 0.4rem;
        }
        .tp-body {
          padding: 1.25rem;
        }
        .surcharge-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          margin-bottom: 0.5rem;
        }
        .surcharge-item.inactive {
          opacity: 0.45;
        }
        .si-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--ink);
        }
        .si-applies {
          font-size: 0.72rem;
          color: var(--ink4);
          margin-top: 0.1rem;
        }
        .si-rate {
          font-family: "Cabinet Grotesk", sans-serif;
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--amber);
          letter-spacing: -0.02em;
        }
        .si-badge {
          font-size: 0.65rem;
          font-weight: 600;
          padding: 0.2rem 0.6rem;
          border-radius: 100px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .si-active {
          background: var(--green-light);
          color: var(--green);
          border: 1px solid rgba(26, 107, 69, 0.2);
        }
        .si-sched {
          background: var(--amber-light);
          color: var(--amber);
          border: 1px solid rgba(196, 135, 42, 0.2);
        }
        .impact-block {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 1rem;
          margin-top: 0.75rem;
        }
        .ib-title {
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--ink4);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 0.6rem;
        }
        .ib-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.2rem 0;
          font-size: 0.82rem;
          color: var(--ink3);
        }
        .ib-val {
          font-family: "Cabinet Grotesk", sans-serif;
          font-weight: 700;
          color: var(--amber);
        }

        @media (max-width: 960px) {
          .tariff-section {
            padding: 4rem 1.5rem;
          }
          .tariff-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
}

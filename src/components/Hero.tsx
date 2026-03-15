"use client";

import RevealOnScroll from "./RevealOnScroll";

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <div className="hero-badge">Shopify App · Built for distributors</div>
        <h1>
          The B2B operating system for{" "}
          <span className="serif">trade distributors.</span>
        </h1>
        <p className="hero-sub">
          Net terms, AR ledger, tariff surcharges, factory orders, fitment
          search, quote builder, and catalog PDFs — all in one Shopify app built
          from the ground up for the distributor-to-trades workflow.
        </p>
        <div className="hero-actions">
          <a href="#pricing" className="btn-primary">
            Start free trial →
          </a>
          <a href="#features" className="btn-ghost">
            See all features
          </a>
        </div>
        <div className="hero-trust">
          <span>Works on all Shopify plans</span>
          <div className="trust-dot" />
          <span>No credit card required</span>
          <div className="trust-dot" />
          <span>Zero theme code injection</span>
        </div>
      </div>

      <RevealOnScroll className="hero-panel">
        {/* Floating tariff card */}
        <div className="float-card tariff-float">
          <div className="fc-label">Active surcharges</div>
          <div className="fc-row">
            <span className="fc-name">China Tariff</span>
            <span className="fc-val">25%</span>
          </div>
          <div className="fc-row">
            <span className="fc-name">Steel 232</span>
            <span className="fc-val">10%</span>
          </div>
          <div className="fc-status">
            <div className="fc-dot green" />
            <div className="fc-status-text">
              847 products affected · $6,840/mo collected
            </div>
          </div>
        </div>

        {/* Main panel */}
        <div className="panel-card">
          <div className="panel-header">
            <div className="ph-dot" />
            <div className="ph-dot" />
            <div className="ph-dot" />
            <div className="ph-title">SupplyGrid — AR Ledger</div>
          </div>
          <div className="panel-body">
            <div className="stat-row">
              <div className="stat-card">
                <div className="sc-label">Total AR</div>
                <div className="sc-val amber">$84,220</div>
              </div>
              <div className="stat-card">
                <div className="sc-label">Overdue</div>
                <div className="sc-val red">$12,840</div>
              </div>
              <div className="stat-card">
                <div className="sc-label">Paid MTD</div>
                <div className="sc-val green">$31,500</div>
              </div>
            </div>

            <AccountRow
              name="Apex Lock & Key"
              type="Locksmith · Net 30"
              bal="$4,200"
              balClass="current"
              pill="Current"
              pillClass="pill-green"
            />
            <AccountRow
              name="Peak HVAC Supply"
              type="HVAC Contractor · Net 60"
              bal="$8,450"
              balClass="overdue"
              pill="31 Days"
              pillClass="pill-red"
            />
            <AccountRow
              name="Metro Security Co."
              type="GC · VIP Account"
              bal="$14,900"
              balClass="due-soon"
              pill="Due Soon"
              pillClass="pill-amber"
            />
            <AccountRow
              name="ProTech Services"
              type="Electrician · Net 15"
              bal="$1,875"
              balClass="current"
              pill="Current"
              pillClass="pill-green"
            />
            <AccountRow
              name="Ridgeline Contractors"
              type="GC · Pending approval"
              bal="—"
              balClass="pending"
              pill="Pending"
              pillClass="pill-gray"
            />
          </div>
        </div>

        {/* Floating factory card */}
        <div className="float-card factory-float">
          <div className="fc-label">Factory orders</div>
          <div className="fc-row">
            <span className="fc-name">Kwikset 980 (×48)</span>
            <span className="pill pill-amber">In Production</span>
          </div>
          <div className="fc-status">
            <div className="fc-dot amber" />
            <div className="fc-status-text">
              Ships est. April 28 · 4 wk lead time
            </div>
          </div>
        </div>
      </RevealOnScroll>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 4rem;
          padding: 8rem 3rem 5rem;
          max-width: 1280px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--green-light);
          border: 1px solid rgba(26, 107, 69, 0.2);
          border-radius: 100px;
          padding: 0.35rem 0.85rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--green);
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }
        .hero-badge::before {
          content: "";
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green-mid);
        }
        h1 {
          font-family: "Cabinet Grotesk", sans-serif;
          font-size: clamp(3rem, 5vw, 4.75rem);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
          color: var(--ink);
        }
        h1 .serif {
          font-family: "Instrument Serif", serif;
          font-style: italic;
          font-weight: 400;
          color: var(--green);
        }
        .hero-sub {
          font-size: 1.1rem;
          color: var(--ink3);
          line-height: 1.75;
          max-width: 500px;
          margin-bottom: 2.5rem;
        }
        .hero-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }
        .btn-primary {
          background: var(--green);
          color: var(--white);
          font-size: 0.95rem;
          font-weight: 600;
          padding: 0.75rem 2rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.15s, transform 0.1s;
          display: inline-block;
        }
        .btn-primary:hover {
          background: var(--green-mid);
          transform: translateY(-1px);
        }
        .btn-ghost {
          background: transparent;
          color: var(--ink2);
          font-size: 0.95rem;
          font-weight: 500;
          padding: 0.75rem 1.5rem;
          border: 1.5px solid var(--border2);
          border-radius: 8px;
          cursor: pointer;
          text-decoration: none;
          transition: border-color 0.15s, color 0.15s;
          display: inline-block;
        }
        .btn-ghost:hover {
          border-color: var(--ink3);
          color: var(--ink);
        }
        .hero-trust {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.8rem;
          color: var(--ink4);
        }
        .trust-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--ink4);
        }

        /* Panel */
        .panel-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05),
            0 8px 32px rgba(0, 0, 0, 0.08);
        }
        .panel-header {
          background: var(--bg2);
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
        .ph-title {
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--ink3);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-left: 0.4rem;
        }
        .panel-body {
          padding: 1.25rem;
        }
        .stat-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }
        .stat-card {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.75rem;
        }
        .sc-label {
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--ink4);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 0.25rem;
        }
        .sc-val {
          font-family: "Cabinet Grotesk", sans-serif;
          font-weight: 800;
          font-size: 1.25rem;
          letter-spacing: -0.02em;
        }
        .sc-val.green {
          color: var(--green);
        }
        .sc-val.amber {
          color: var(--amber);
        }
        .sc-val.red {
          color: var(--red);
        }

        /* Float cards */
        .float-card {
          position: absolute;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 0.75rem 1rem;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
          font-size: 0.8rem;
          z-index: 2;
        }
        .tariff-float {
          top: -24px;
          right: -20px;
          min-width: 180px;
        }
        .factory-float {
          bottom: -20px;
          left: -20px;
          min-width: 190px;
        }
        .fc-label {
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--ink4);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 0.35rem;
        }
        .fc-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
        }
        .fc-name {
          font-weight: 600;
          color: var(--ink);
        }
        .fc-val {
          font-family: "Cabinet Grotesk", sans-serif;
          font-weight: 700;
          color: var(--amber);
        }
        .fc-status {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin-top: 0.4rem;
        }
        .fc-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }
        .fc-dot.green {
          background: var(--green-mid);
        }
        .fc-dot.amber {
          background: var(--amber);
        }
        .fc-status-text {
          font-size: 0.72rem;
          color: var(--ink3);
        }
        .pill {
          font-size: 0.65rem;
          font-weight: 600;
          padding: 0.2rem 0.6rem;
          border-radius: 100px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .pill-green {
          background: var(--green-light);
          color: var(--green);
          border: 1px solid rgba(26, 107, 69, 0.15);
        }
        .pill-red {
          background: var(--red-light);
          color: var(--red);
          border: 1px solid rgba(192, 57, 43, 0.15);
        }
        .pill-amber {
          background: var(--amber-light);
          color: var(--amber);
          border: 1px solid rgba(196, 135, 42, 0.15);
        }
        .pill-gray {
          background: var(--bg2);
          color: var(--ink3);
          border: 1px solid var(--border);
        }

        @media (max-width: 960px) {
          .hero {
            grid-template-columns: 1fr;
            padding: 7rem 1.5rem 4rem;
            gap: 3rem;
          }
        }
      `}</style>
    </div>
  );
}

function AccountRow({
  name,
  type,
  bal,
  balClass,
  pill,
  pillClass,
}: {
  name: string;
  type: string;
  bal: string;
  balClass: string;
  pill: string;
  pillClass: string;
}) {
  const balColor =
    balClass === "current"
      ? "var(--green)"
      : balClass === "overdue"
        ? "var(--red)"
        : balClass === "due-soon"
          ? "var(--amber)"
          : "var(--ink4)";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: ".6rem .5rem",
        borderRadius: "6px",
        marginBottom: ".25rem",
      }}
    >
      <div>
        <div
          style={{ fontSize: ".85rem", fontWeight: 600, color: "var(--ink)" }}
        >
          {name}
        </div>
        <div
          style={{ fontSize: ".72rem", color: "var(--ink4)", marginTop: ".05rem" }}
        >
          {type}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
        <div
          style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: ".9rem",
            letterSpacing: "-.01em",
            color: balColor,
          }}
        >
          {bal}
        </div>
        <span className={`pill ${pillClass}`}>{pill}</span>
      </div>
    </div>
  );
}

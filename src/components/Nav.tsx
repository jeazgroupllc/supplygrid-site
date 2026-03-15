"use client";

export default function Nav() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 3rem",
        background: "rgba(247,245,240,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          fontFamily: "'Cabinet Grotesk', sans-serif",
          fontWeight: 900,
          fontSize: "1.4rem",
          letterSpacing: "-.03em",
          color: "var(--ink)",
          display: "flex",
          alignItems: "center",
          gap: ".4rem",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2px",
            width: "18px",
            height: "18px",
          }}
        >
          <div style={{ background: "var(--green)", borderRadius: "1px" }} />
          <div
            style={{
              background: "var(--green-mid)",
              borderRadius: "1px",
              opacity: 0.6,
            }}
          />
          <div
            style={{
              background: "var(--green-mid)",
              borderRadius: "1px",
              opacity: 0.6,
            }}
          />
          <div style={{ background: "var(--green)", borderRadius: "1px" }} />
        </div>
        SupplyGrid
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <a href="#why" className="nav-link">
          Why SupplyGrid
        </a>
        <a href="#features" className="nav-link">
          Features
        </a>
        <a href="#pricing" className="nav-link">
          Pricing
        </a>
        <a href="#pricing" className="btn-nav">
          Start free trial →
        </a>
      </div>

      <style jsx>{`
        .nav-link {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--ink3);
          text-decoration: none;
          transition: color 0.15s;
        }
        .nav-link:hover {
          color: var(--ink);
        }
        .btn-nav {
          background: var(--ink);
          color: var(--bg);
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.55rem 1.25rem;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.15s;
          display: inline-block;
        }
        .btn-nav:hover {
          background: var(--green);
        }
        @media (max-width: 960px) {
          nav {
            padding: 1rem 1.5rem !important;
          }
        }
        @media (max-width: 600px) {
          .nav-link {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}

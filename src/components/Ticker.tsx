"use client";

const items = [
  "Shopify Functions — zero theme injection",
  "Real AR ledger with aging",
  "Tariff surcharge management",
  "Factory & special order tracking",
  "ACES/NHTSA fitment search",
  "Quote builder + trade PDFs",
  "Catalog & cut sheet generator",
  "Net terms at checkout",
  "Sales rep portal + commissions",
  "QuickBooks & Xero sync",
];

export default function Ticker() {
  const doubled = [...items, ...items];

  return (
    <div className="ticker">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="tick-item">
            <div className="tick-dot" />
            {item}
          </span>
        ))}
      </div>

      <style jsx>{`
        .ticker {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 0.7rem 0;
          overflow: hidden;
          white-space: nowrap;
          background: var(--white);
          position: relative;
          z-index: 1;
        }
        .ticker-track {
          display: inline-flex;
          gap: 2.5rem;
          animation: tick 40s linear infinite;
        }
        .tick-item {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--ink3);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .tick-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--green-mid);
        }
      `}</style>
    </div>
  );
}

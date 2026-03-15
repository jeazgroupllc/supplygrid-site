"use client";

import { useState } from "react";
import RevealOnScroll from "./RevealOnScroll";

type FinderType = "vehicle" | "printer" | "gun" | "hvac";

const finderData: Record<
  FinderType,
  {
    title: string;
    drops: { options: string[] }[];
    results: string;
    resultHighlight: string;
    products: { icon: string; name: string; sku: string; price: string }[];
  }
> = {
  vehicle: {
    title: "Vehicle Compatibility Finder",
    drops: [
      { options: ["2019", "2020", "2021"] },
      { options: ["Ford", "Chevy", "RAM"] },
      { options: ["F-150", "F-250"] },
      { options: ["5.0L V8", "3.5L EcoBoost"] },
    ],
    resultHighlight: "127 products",
    results: "compatible with 2019 Ford F-150 5.0L",
    products: [
      { icon: "🔒", name: "Medeco Deadbolt Kit", sku: "MED-11TR503", price: "$84.50" },
      { icon: "🔑", name: "Slim Jim Tool Pro", sku: "SJP-2019-F", price: "$42.00" },
      { icon: "⚙️", name: "Door Bracket Set", sku: "DBR-F150-19", price: "$28.75" },
    ],
  },
  printer: {
    title: "Printer Cartridge Finder",
    drops: [
      { options: ["HP", "Canon", "Epson"] },
      { options: ["LaserJet Pro", "OfficeJet"] },
      { options: ["M404n", "M454dw"] },
    ],
    resultHighlight: "43 cartridges",
    results: "compatible with HP LaserJet Pro M404n",
    products: [
      { icon: "🖨️", name: "HP 58A Toner OEM", sku: "CF258A", price: "$74.99" },
      { icon: "💾", name: "Compatible 58A", sku: "CF258A-C", price: "$28.50" },
      { icon: "🔋", name: "HP 58X High-Yield", sku: "CF258X", price: "$119.00" },
    ],
  },
  gun: {
    title: "Firearms Parts Finder",
    drops: [
      { options: ["AR-15", "AK Platform", "Glock"] },
      { options: ["5.56 NATO", "300 BLK"] },
      { options: ["Triggers", "Handguards", "BCG"] },
    ],
    resultHighlight: "89 parts",
    results: "for AR-15 / 5.56 NATO / Triggers",
    products: [
      { icon: "🔧", name: "Geissele SSA-E Trigger", sku: "GEI-05-160S", price: "$240.00" },
      { icon: "⚙️", name: "BCM PNT Trigger", sku: "BCM-GFH-PNT", price: "$59.95" },
      { icon: "🔩", name: "Timney AR Competition", sku: "TIMNEY-665", price: "$180.00" },
    ],
  },
  hvac: {
    title: "HVAC Filter Finder",
    drops: [
      { options: ["Carrier", "Trane", "Lennox"] },
      { options: ["XR14", "XR15"] },
      { options: ["16x25x4", "20x25x5"] },
    ],
    resultHighlight: "12 filters",
    results: "for Carrier XR14 / 16x25x4",
    products: [
      { icon: "❄️", name: "Honeywell FC100A1029", sku: "FC100A1029", price: "$38.50" },
      { icon: "💨", name: "Carrier KGAFM0101", sku: "KGAFM0101", price: "$29.00" },
      { icon: "🌬️", name: "Aprilaire 413 Filter", sku: "APR-413", price: "$42.00" },
    ],
  },
};

const tabs: { label: string; type: FinderType }[] = [
  { label: "🚗 Make / Model / Year", type: "vehicle" },
  { label: "🖨 Printer / Cartridge", type: "printer" },
  { label: "🔧 Platform / Caliber / Part", type: "gun" },
  { label: "❄️ Brand / Model / Filter", type: "hvac" },
];

export default function FinderSection() {
  const [active, setActive] = useState<FinderType>("vehicle");
  const data = finderData[active];

  return (
    <section className="finder-section">
      <div className="section-inner">
        <RevealOnScroll>
          <div className="eyebrow">Product Finder</div>
        </RevealOnScroll>
        <RevealOnScroll>
          <h2>
            Fitment search for <span className="serif">any industry.</span>
          </h2>
        </RevealOnScroll>
        <RevealOnScroll>
          <p className="lead">
            Auto parts. Motorcycle parts. Printer cartridges. Gun parts. HVAC
            filters. Configure 2–5 custom dropdowns for any compatibility-based
            catalog. NHTSA vehicle database built in. ACES/PIES XML import for
            serious auto parts distributors.
          </p>
        </RevealOnScroll>

        <div className="finder-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.type}
              className={`finder-tab ${active === tab.type ? "active" : ""}`}
              onClick={() => setActive(tab.type)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <RevealOnScroll>
          <div className="finder-demo-panel">
            <div className="fdp-head">
              <div className="ph-dot" />
              <div className="ph-dot" />
              <div className="ph-dot" />
              <div className="fdp-title">{data.title}</div>
            </div>
            <div className="fdp-body">
              <div className="finder-dropdowns">
                {data.drops.map((d, i) => (
                  <select key={i} className="f-select">
                    {d.options.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                ))}
              </div>
              <div className="finder-result-label">
                <strong>{data.resultHighlight}</strong> {data.results}
              </div>
              <div className="product-grid">
                {data.products.map((p, i) => (
                  <div key={i} className="p-card">
                    <div className="compat-tag">✓ Fits</div>
                    <div className="p-img">{p.icon}</div>
                    <div className="p-name">{p.name}</div>
                    <div className="p-sku">SKU: {p.sku}</div>
                    <div className="p-price">{p.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <style jsx>{`
        .finder-section {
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
        .lead {
          font-size: 1.05rem;
          color: var(--ink3);
          line-height: 1.75;
          max-width: 560px;
        }
        .finder-tabs {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 2rem;
          margin-bottom: 1.5rem;
        }
        .finder-tab {
          background: var(--white);
          border: 1.5px solid var(--border);
          border-radius: 8px;
          padding: 0.5rem 1rem;
          font-size: 0.82rem;
          font-weight: 500;
          color: var(--ink3);
          cursor: pointer;
          transition: all 0.15s;
          font-family: inherit;
        }
        .finder-tab.active,
        .finder-tab:hover {
          border-color: var(--green);
          color: var(--green);
          background: var(--green-light);
        }
        .finder-demo-panel {
          background: var(--white);
          border: 1.5px solid var(--border2);
          border-radius: 12px;
          overflow: hidden;
        }
        .fdp-head {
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
        .fdp-title {
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--ink3);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-left: 0.4rem;
        }
        .fdp-body {
          padding: 1.5rem;
        }
        .finder-dropdowns {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
          flex-wrap: wrap;
        }
        .f-select {
          flex: 1;
          min-width: 130px;
          background: var(--bg);
          border: 1.5px solid var(--border);
          border-radius: 8px;
          padding: 0.6rem 0.85rem;
          font-family: inherit;
          font-size: 0.875rem;
          color: var(--ink);
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%237A7570'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
          background-size: 10px;
        }
        .f-select:focus {
          outline: none;
          border-color: var(--green);
        }
        .finder-result-label {
          font-size: 0.82rem;
          color: var(--ink3);
          margin-bottom: 1rem;
        }
        .finder-result-label strong {
          color: var(--green);
          font-weight: 700;
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }
        .p-card {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 0.9rem;
          position: relative;
        }
        .compat-tag {
          position: absolute;
          top: 0.6rem;
          right: 0.6rem;
          background: var(--green-light);
          color: var(--green);
          font-size: 0.6rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: 100px;
          border: 1px solid rgba(26, 107, 69, 0.2);
        }
        .p-img {
          width: 100%;
          height: 56px;
          background: var(--bg2);
          border-radius: 6px;
          margin-bottom: 0.6rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
        }
        .p-name {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--ink);
          margin-bottom: 0.15rem;
        }
        .p-sku {
          font-size: 0.68rem;
          color: var(--ink4);
        }
        .p-price {
          font-family: "Cabinet Grotesk", sans-serif;
          font-weight: 800;
          font-size: 0.95rem;
          color: var(--green);
          margin-top: 0.4rem;
        }

        @media (max-width: 960px) {
          .finder-section {
            padding: 4rem 1.5rem;
          }
          .product-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </section>
  );
}

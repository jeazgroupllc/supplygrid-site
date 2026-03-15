"use client";

export default function CtaSection() {
  return (
    <section className="cta-section">
      <div className="eyebrow">Get started today</div>
      <h2>
        Your distribution business
        <br />
        runs on Shopify.
        <br />
        <span className="serif">Make it run right.</span>
      </h2>
      <p>
        14-day free trial. No credit card. Full Growth plan access from day one.
      </p>
      <div className="cta-actions">
        <a href="#" className="btn-cta-white">
          Install on Shopify →
        </a>
        <a href="#" className="btn-cta-outline">
          Schedule a demo
        </a>
      </div>
      <div className="cta-note">
        Available on the Shopify App Store · Works on all Shopify plans · No
        theme code modified
      </div>

      <style jsx>{`
        .cta-section {
          background: var(--ink);
          padding: 7rem 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }
        .cta-section::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: linear-gradient(
              rgba(255, 255, 255, 0.04) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.04) 1px,
              transparent 1px
            );
          background-size: 48px 48px;
        }
        .eyebrow {
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(46, 155, 101, 0.8);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .eyebrow::before {
          content: "";
          width: 20px;
          height: 2px;
          background: rgba(46, 155, 101, 0.8);
        }
        h2 {
          font-family: "Cabinet Grotesk", sans-serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin-bottom: 1rem;
          color: var(--white);
          position: relative;
          z-index: 1;
        }
        h2 .serif {
          font-family: "Instrument Serif", serif;
          font-style: italic;
          font-weight: 400;
          color: rgba(46, 155, 101, 0.9);
        }
        p {
          color: rgba(255, 255, 255, 0.5);
          font-size: 1rem;
          max-width: 440px;
          margin: 0 auto 2.5rem;
          position: relative;
          z-index: 1;
        }
        .cta-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
          position: relative;
          z-index: 1;
        }
        .btn-cta-white {
          background: var(--white);
          color: var(--ink);
          font-size: 0.95rem;
          font-weight: 700;
          padding: 0.8rem 2rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.15s;
          display: inline-block;
        }
        .btn-cta-white:hover {
          background: var(--green-light);
          color: var(--green);
        }
        .btn-cta-outline {
          background: transparent;
          color: rgba(255, 255, 255, 0.65);
          font-size: 0.95rem;
          font-weight: 500;
          padding: 0.8rem 1.75rem;
          border-radius: 8px;
          border: 1.5px solid rgba(255, 255, 255, 0.2);
          cursor: pointer;
          text-decoration: none;
          transition: all 0.15s;
          display: inline-block;
        }
        .btn-cta-outline:hover {
          border-color: rgba(255, 255, 255, 0.4);
          color: var(--white);
        }
        .cta-note {
          font-size: 0.78rem;
          color: rgba(255, 255, 255, 0.3);
          margin-top: 1.25rem;
          position: relative;
          z-index: 1;
        }
        @media (max-width: 960px) {
          .cta-section {
            padding: 5rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}

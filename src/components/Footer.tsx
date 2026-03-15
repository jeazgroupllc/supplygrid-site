"use client";

export default function Footer() {
  return (
    <footer>
      <div className="footer-logo">SupplyGrid</div>
      <div className="footer-links">
        <a href="#" className="footer-link">Privacy</a>
        <a href="#" className="footer-link">Terms</a>
        <a href="#" className="footer-link">Docs</a>
        <a href="#" className="footer-link">Support</a>
      </div>

      <style jsx>{`
        footer {
          background: var(--ink);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 2rem 3rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .footer-logo {
          font-family: "Cabinet Grotesk", sans-serif;
          font-weight: 900;
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: -0.02em;
        }
        .footer-links {
          display: flex;
          gap: 2rem;
        }
        .footer-link {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.3);
          text-decoration: none;
          transition: color 0.15s;
        }
        .footer-link:hover {
          color: rgba(255, 255, 255, 0.6);
        }
        @media (max-width: 960px) {
          footer {
            flex-direction: column;
            gap: 1.5rem;
            text-align: center;
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </footer>
  );
}

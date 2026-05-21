import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer style={{ background: "#130c06", borderTop: "1px solid rgba(240,236,230,0.08)" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,96px) clamp(28px,6vw,80px)" }}>

        {/* Top grid */}
        <div style={{ display: "grid", gap: "clamp(40px,6vw,80px)", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>

          {/* Brand + tagline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            style={{ display: "grid", gap: "16px" }}
          >
            <p
              className="font-display"
              style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "rgba(240,236,230,0.9)", fontWeight: 800, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 1 }}
            >
              Roy Papazian
            </p>
            <p style={{ fontSize: "14px", color: "rgba(240,236,230,0.38)", lineHeight: 1.75, maxWidth: "40ch", letterSpacing: "0.01em" }}>
              A Lebanese house of hair &amp; spa since 2010. One address in Achrafieh. One standard of service.
            </p>
          </motion.div>

          {/* Contact + Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.08 }}
            style={{ display: "grid", gap: "40px", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}
          >
            {/* Contact */}
            <div style={{ display: "grid", gap: "10px", alignContent: "start" }}>
              <p style={{ fontSize: "10px", color: "rgba(240,236,230,0.3)", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "4px" }}>
                Contact
              </p>
              <a
                href="mailto:reservations@roypapazian.com"
                style={{ fontSize: "12px", color: "rgba(240,236,230,0.65)", letterSpacing: "0.06em", textDecoration: "none", transition: "opacity 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.4")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                reservations@roypapazian.com
              </a>
              <a
                href="tel:+96101780710"
                style={{ fontSize: "12px", color: "rgba(240,236,230,0.65)", letterSpacing: "0.06em", textDecoration: "none", transition: "opacity 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.4")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                +961 1 780 710
              </a>
              <a
                href="https://www.instagram.com/roypapazian/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "rgba(240,236,230,0.65)", letterSpacing: "0.06em", textDecoration: "none", transition: "opacity 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.4")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4.5"/>
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
                </svg>
                @roypapazian
              </a>
            </div>

            {/* Location */}
            <div style={{ display: "grid", gap: "10px", alignContent: "start" }}>
              <p style={{ fontSize: "10px", color: "rgba(240,236,230,0.3)", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "4px" }}>
                Salon
              </p>
              <p style={{ fontSize: "12px", color: "rgba(240,236,230,0.65)", letterSpacing: "0.06em", lineHeight: 1.6 }}>
                Achrafieh
              </p>
              <p style={{ fontSize: "11px", color: "rgba(240,236,230,0.3)", letterSpacing: "0.04em", lineHeight: 1.6 }}>
                Beydoun Street<br />Al Saadeh Building<br />Beirut
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div style={{ marginTop: "clamp(40px,5vw,64px)", paddingTop: "24px", borderTop: "1px solid rgba(240,236,230,0.08)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <p style={{ fontSize: "10px", color: "rgba(240,236,230,0.25)", letterSpacing: "0.18em", textTransform: "uppercase" }}>
            © {new Date().getFullYear()} Roy Papazian Hair &amp; Spa. All rights reserved.
          </p>
          <a
            href="#reserve"
            style={{ fontSize: "10px", color: "rgba(240,236,230,0.5)", letterSpacing: "0.18em", textTransform: "uppercase", textDecoration: "none", transition: "opacity 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.25")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            Reserve →
          </a>
        </div>

      </div>
    </footer>
  );
}

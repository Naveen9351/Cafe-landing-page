import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  ShieldCheck,
  Linkedin,
  Instagram
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServiqLogo from "../brand/ServiqLogo";
import styles from "../../styles/Footer.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function Footer({ onOpenDemoModal, onOpenDemo }) {
  const triggerDemo = onOpenDemo || onOpenDemoModal;
  const footerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (gridRef.current?.children) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0.9, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 92%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className="container">
        
        {/* Main Content Grid */}
        <div ref={gridRef} className={styles.footerGrid}>
          
          {/* Brand & Direct Contact */}
          <div className={styles.brandCol}>
            <Link to="/" style={{ textDecoration: "none", display: "inline-block" }}>
              <ServiqLogo size="md" theme="dark" />
            </Link>

            <p className={styles.brandText}>
              Autonomous AI-powered restaurant operating system — QR table ordering, kitchen displays, and POS billing engineered for modern food outlets.
            </p>

            {/* Desktop Contact Info */}
            <div className={styles.desktopContactList}>
              <a href="mailto:support@dineviq.com" className={styles.contactItem}>
                <Mail style={{ width: 14, height: 14, color: "var(--color-primary)", flexShrink: 0 }} />
                <span>support@dineviq.com</span>
              </a>
              <a
                href="https://wa.me/919680132562?text=Hi%20DineviQ%2C%20I%20would%20like%20to%20know%20more."
                target="_blank"
                rel="noreferrer"
                className={styles.contactItem}
              >
                <Phone style={{ width: 14, height: 14, color: "var(--color-emerald)", flexShrink: 0 }} />
                <span>+91 96801 32562 <span className={styles.supportTag}>(WhatsApp Support)</span></span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
                <a
                  href="https://www.linkedin.com/company/dineviq"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="DineviQ on LinkedIn"
                  className={styles.contactItem}
                >
                  <Linkedin style={{ width: 15, height: 15, color: "#38bdf8", flexShrink: 0 }} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/dineviq._"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="DineviQ on Instagram"
                  className={styles.contactItem}
                >
                  <Instagram style={{ width: 15, height: 15, color: "#f472b6", flexShrink: 0 }} />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Clean Column 1: Navigation */}
          <div>
            <h4 className={styles.colTitle}>Company</h4>
            <div className={styles.linkList}>
              <Link to="/pricing" className={styles.footerLink}>
                Pricing Plans
              </Link>
              <Link to="/products" className={styles.footerLink}>
                Products Suite
              </Link>
              <Link to="/solutions" className={styles.footerLink}>
                Solutions
              </Link>
              <Link to="/about" className={styles.footerLink}>
                About Us
              </Link>
              <Link to="/contact" className={styles.footerLink}>
                Contact
              </Link>
              {triggerDemo ? (
                <button
                  type="button"
                  onClick={triggerDemo}
                  className={styles.footerLinkBtn}
                >
                  Book a Demo
                </button>
              ) : (
                <Link to="/demo" className={styles.footerLink}>
                  Book a Demo
                </Link>
              )}
            </div>
          </div>

          {/* Clean Column 2: Platform Features (Internal Sitelinks) */}
          <div>
            <h4 className={styles.colTitle}>Platform</h4>
            <div className={styles.linkList}>
              <Link to="/features/pos-billing" className={styles.footerLink}>
                Cloud POS &amp; Billing
              </Link>
              <Link to="/features/kitchen-ops" className={styles.footerLink}>
                Kitchen Display (KDS)
              </Link>
              <Link to="/features/inventory" className={styles.footerLink}>
                Recipe Inventory
              </Link>
              <Link to="/features/crm-loyalty" className={styles.footerLink}>
                WhatsApp CRM &amp; Loyalty
              </Link>
              <Link to="/features/ai-copilot" className={styles.footerLink}>
                AI Copilot
              </Link>
            </div>
          </div>

          {/* Mobile Direct Contact (Moved Below Navigation as Requested) */}
          <div className={styles.mobileContactList}>
            <a href="mailto:support@dineviq.com" className={styles.contactItem}>
              <Mail style={{ width: 14, height: 14, color: "var(--color-primary)", flexShrink: 0 }} />
              <span>support@dineviq.com</span>
            </a>
            <a
              href="https://wa.me/919680132562?text=Hi%20DineviQ%2C%20I%20would%20like%20to%20know%20more."
              target="_blank"
              rel="noreferrer"
              className={styles.contactItem}
            >
              <Phone style={{ width: 14, height: 14, color: "var(--color-emerald)", flexShrink: 0 }} />
              <span>+91 96801 32562</span>
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
              <a
                href="https://www.linkedin.com/company/dineviq"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="DineviQ on LinkedIn"
                className={styles.contactItem}
              >
                <Linkedin style={{ width: 14, height: 14, color: "#38bdf8", flexShrink: 0 }} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://www.instagram.com/dineviq._"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label="DineviQ on Instagram"
                className={styles.contactItem}
              >
                <Instagram style={{ width: 14, height: 14, color: "#f472b6", flexShrink: 0 }} />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Clean Column 2: Trust & SLA Card (Hidden on Mobile) */}
          <div className={styles.slaCol}>
            <div className={styles.slaCard}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#34d399', fontSize: 12, fontWeight: 700 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
                <span>Operational Cloud Infrastructure</span>
              </div>
              <p style={{ fontSize: 11.5, color: '#94a3b8', margin: '6px 0 0', lineHeight: 1.4 }}>
                Real-time sub-50ms WebSocket telemetry for POS, kitchen lines & billing.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#64748b', marginTop: 8 }}>
                <ShieldCheck style={{ width: 13, height: 13, color: 'var(--color-primary)' }} />
                <span>99.98% Guaranteed Uptime SLA</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className={styles.footerBottom}>
          <div style={{ fontSize: 12 }}>
            © {new Date().getFullYear()} DINEVIQ. All rights reserved.
          </div>

          <div className={styles.bottomLinks}>
            <Link to="/privacy-policy" className={styles.bottomLink}>Privacy Policy</Link>
            <span style={{ color: '#334155' }}>•</span>
            <Link to="/terms-of-service" className={styles.bottomLink}>Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

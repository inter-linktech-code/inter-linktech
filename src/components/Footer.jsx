"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faLinkedin,
  faFacebook,
  faInstagram,
  faXTwitter,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* COMPANY INFO */}
        <div className={styles.brand}>
          <h2>Inter-Link Tech</h2>

          <p>
            Inter-Link Tech is a technology company in Uganda specializing in
            website design, software development, mobile applications, SEO,
            AI automation and digital solutions for businesses across Uganda
            and East Africa.
          </p>

          <div className={styles.socials}>

            <a
              href="https://www.linkedin.com/company/inter-linktech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>

            <a
              href="https://facebook.com/inter-linktech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>

            <a
              href="https://www.instagram.com/inter_linktech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>

            <a
              href="https://x.com/inter_linktech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>

            <a
              href="https://wa.me/256752932498"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
            </a>

          </div>
        </div>

        {/* COMPANY LINKS */}
        <div className={styles.column}>
          <h3>Company</h3>

          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>

            <li>
              <Link href="/about">About</Link>
            </li>

            <li>
              <Link href="/services">Services</Link>
            </li>

            <li>
              <Link href="/portfolio">Portfolio</Link>
            </li>

            <li>
              <Link href="/blog">Blog</Link>
            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className={styles.column}>
          <h3>Services</h3>

          <ul>
            <li>
              <Link href="/services/website-design">
                Website Design &amp; Development
              </Link>
            </li>

            <li>
              <Link href="/services/software-development">
                Custom Software Development
              </Link>
            </li>

            <li>
              <Link href="/services/seo">
                SEO &amp; Google Optimization
              </Link>
            </li>

            <li>
              <Link href="/services/mobile-app-development">
                Mobile App Development
              </Link>
            </li>

            <li>
              <Link href="/services/ai-automation">
                AI Automation
              </Link>
            </li>

            <li>
              <Link href="/services/cyber-security">
                Cyber Security
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className={styles.column}>
          <h3>Contact</h3>

          <ul className={styles.contact}>

            <li>
              <FontAwesomeIcon icon={faLocationDot} />

              <span>
                Fair House (Onsitu Building),
                <br />
                Nasser Road,
                <br />
                Kampala, Uganda
              </span>
            </li>

            <li>
              <FontAwesomeIcon icon={faWhatsapp} />

              <a href="https://wa.me/256752932498">
                +256 752 932498
              </a>
            </li>

            <li>
              <FontAwesomeIcon icon={faPhone} />

              <a href="tel:+256200910373">
                +256 200 910373
              </a>
            </li>

            <li>
              <FontAwesomeIcon icon={faEnvelope} />

              <a href="mailto:info@inter-linktech.com">
                info@inter-linktech.com
              </a>
            </li>

          </ul>
        </div>

      </div>

      {/* SEO FOOTER */}
      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} Inter-Link Tech. All Rights Reserved.
        </p>

        <p>
          Website Design Company Kampala | Software Development Uganda |
          Digital Solutions East Africa
        </p>
      </div>
    </footer>
  );
}
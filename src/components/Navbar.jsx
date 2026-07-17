"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Automatically close the mobile menu whenever the page changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const closeMenu = () => {
    setOpen(false);
  };

  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        {/* ================= LOGO ================= */}

        <Link
          href="/"
          className={styles.logo}
          onClick={closeMenu}
        >
          <Image
            src="/images/logo.png"
            alt="Inter-Link Tech Logo"
            width={170}
            height={50}
            priority
          />
        </Link>

        {/* ================= NAVIGATION ================= */}

        <ul
          className={`${styles.navLinks} ${
            open ? styles.active : ""
          }`}
        >
          <li>
            <Link href="/" onClick={closeMenu}>
              Home
            </Link>
          </li>

          <li>
            <Link href="/about" onClick={closeMenu}>
              About
            </Link>
          </li>

          <li>
            <Link href="/services" onClick={closeMenu}>
              Services
            </Link>
          </li>

          <li>
            <Link href="/portfolio" onClick={closeMenu}>
              Portfolio
            </Link>
          </li>

          <li>
            <Link href="/pricing" onClick={closeMenu}>
              Pricing
            </Link>
          </li>

          <li>
            <Link href="/blog" onClick={closeMenu}>
              Blog
            </Link>
          </li>

          <li>
            <Link href="/contact" onClick={closeMenu}>
              Contact
            </Link>
          </li>

          {/* Mobile Button */}

          <li className={styles.mobileButton}>
            <Link
              href="/contact"
              className={styles.getStarted}
              onClick={closeMenu}
            >
              Get Started
            </Link>
          </li>
        </ul>

        {/* ================= DESKTOP BUTTON ================= */}

        <Link
          href="/contact"
          className={styles.desktopButton}
        >
          Get Started
        </Link>

        {/* ================= MOBILE MENU ================= */}

        <button
          className={styles.menu}
          onClick={toggleMenu}
          aria-label="Toggle Navigation"
          aria-expanded={open}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </header>
  );
}
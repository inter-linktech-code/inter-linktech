import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
faLocationDot,
faPhone,
faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

import {
faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

import ContactForm from "./ContactForm";

export const metadata = {
title:
"Contact Inter-Link Tech | Website Design Company Kampala Uganda",

description:
"Contact Inter-Link Tech in Kampala Uganda for website design, software development, mobile applications, SEO, AI automation and digital transformation solutions across East Africa.",
};

export default function ContactPage() {
return ( <main className={styles.contactPage}>

  {/* =========================================================
      HERO
  ========================================================= */}

  <section className={styles.hero}>

    <p className={styles.badge}>
      📩 Contact Inter-Link Tech
    </p>

    <h1>
      Let's Build
      <br />
      Something Exceptional
    </h1>

    <p>
      Ready to transform your ideas into powerful digital
      solutions? Our team helps businesses across Uganda
      and East Africa build modern websites, software
      systems and technology platforms.
    </p>

    <div className={styles.buttons}>

      <a
        href="https://wa.me/256752932498"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FontAwesomeIcon icon={faWhatsapp} />
        WhatsApp Us
      </a>

      <a href="tel:+256200910373">
        <FontAwesomeIcon icon={faPhone} />
        Call Us
      </a>

    </div>

  </section>


  {/* =========================================================
      CONTACT AREA
  ========================================================= */}

  <section className={styles.wrapper}>

    <div className={styles.info}>

      {/* OFFICE */}

      <div className={styles.card}>

        <FontAwesomeIcon icon={faLocationDot} />

        <h3>
          Office Location
        </h3>

        <p>
          Fair House (Onsitu Building)
          <br />
          Nasser Road
          <br />
          Kampala, Uganda
        </p>

      </div>


      {/* WHATSAPP */}

      <div className={styles.card}>

        <FontAwesomeIcon icon={faWhatsapp} />

        <h3>
          WhatsApp
        </h3>

        <p>
          +256 752 932498
        </p>

      </div>


      {/* EMAIL */}

      <div className={styles.card}>

        <FontAwesomeIcon icon={faEnvelope} />

        <h3>
          Email
        </h3>

        <p>
          info@inter-linktech.com
        </p>

      </div>

    </div>


    {/* =====================================================
        WHATSAPP FORM
    ===================================================== */}

    <ContactForm />

  </section>


  {/* =========================================================
      SEO SECTION
  ========================================================= */}

  <section className={styles.bottomText}>

    <h2>
      Technology Partner For Uganda & East Africa
    </h2>

    <p>
      Whether you need a business website, custom software
      system, mobile application or digital transformation
      solution, Inter-Link Tech provides reliable technology
      services designed for growth.
    </p>

  </section>

</main>

);
}

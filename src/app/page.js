import styles from "./page.module.css";
import Link from "next/link";
import TechGlobe from "@/components/3D/TechGlobe";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faGlobe,
  faShoppingCart,
  faPalette,
  faLaptopCode,
  faBuilding,
  faGraduationCap,
  faStore,
  faHospital,
  faMobileScreenButton,
  faDatabase,
  faRobot,
  faArrowTrendUp,
} from "@fortawesome/free-solid-svg-icons";

export const metadata = {
  title:
    "Website Design & Software Development Company Uganda | Inter-Link Tech",

  description:
    "Inter-Link Tech is a technology company in Kampala, Uganda providing website design, software development, AI automation, cybersecurity, ERP and management systems, mobile apps, SEO, digital marketing, cloud solutions and IT services across Uganda and East Africa.",

  keywords: [
    "website design company Uganda",
    "website design company Kampala",
    "web development Uganda",
    "software development company Uganda",
    "software development Kampala",
    "AI automation Uganda",
    "AI engineering Uganda",
    "cyber security company Uganda",
    "cybersecurity Kampala",
    "ERP systems Uganda",
    "management systems Uganda",
    "mobile app development Uganda",
    "SEO company Uganda",
    "SEO services Kampala",
    "digital marketing Uganda",
    "ecommerce development Uganda",
    "graphic design Uganda",
    "IT consulting Uganda",
    "cloud solutions Uganda",
    "API development Uganda",
    "UI UX design Uganda",
    "technology company Uganda",
    "IT services Kampala",
  ],

  alternates: {
    canonical: "https://inter-linktech.com/",
  },

  openGraph: {
    title:
      "Website Design & Software Development Company Uganda | Inter-Link Tech",

    description:
      "Website design, software development, AI automation, cybersecurity, ERP systems, mobile apps, SEO, digital marketing and IT solutions in Uganda.",

    url: "https://inter-linktech.com/",

    siteName: "Inter-Link Tech",

    type: "website",

    locale: "en_UG",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Inter-Link Tech - Technology Solutions Uganda",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Website Design & Software Development Company Uganda | Inter-Link Tech",

    description:
      "Professional website design, software development, AI, cybersecurity, ERP, SEO and IT solutions in Uganda.",

    images: ["/images/og-image.jpg"],
  },
};

export default function Home() {
  return (
    <main className={styles.home}>

      {/* HERO */}

      <section className={styles.hero}>
        <div className={styles.globeBackground}>
          <TechGlobe />
        </div>

        <div className={styles.glow}></div>

        <div className={styles.content}>

          <p className={styles.badge}>
            Technology Solutions For Businesses
          </p>

          <h1 className={styles.title}>
            Website Design, Software Development
            <br />
            <span>
              & AI Solutions in Uganda
            </span>
          </h1>

          <p className={styles.description}>
            Inter-Link Tech is a technology company in Kampala, Uganda
            delivering professional website design, custom software
            development, AI automation, cybersecurity, ERP and management
            systems, mobile applications, SEO and digital transformation
            solutions for businesses across Uganda and East Africa.
          </p>

          <div className={styles.buttons}>

            <Link
              href="/contact"
              className={styles.primary}
            >
              Start Your Project
            </Link>

            <Link
              href="/services"
              className={styles.secondary}
            >
              Explore Our Services
            </Link>

          </div>

        </div>
      </section>


      {/* WHAT WE DO */}

      <section className={styles.section}>

        <p className={styles.badge}>
          What We Do
        </p>

        <h2>
          Technology Solutions Built For Growth
        </h2>

        <p className={styles.centerText}>
          We design, develop and deploy modern digital products that
          help businesses improve efficiency, increase revenue,
          automate operations and accelerate growth.
        </p>


        <div className={styles.cards}>

          {/* WEBSITE DESIGN */}

          <Link
            href="/services/website-design"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faGlobe} />
            </div>

            <h3>
              Website Design & Development
            </h3>

            <p>
              Modern, responsive and SEO-friendly websites built to
              attract customers, generate leads and establish a strong
              online presence.
            </p>

            <span className={styles.learnMore}>
              Explore Website Design →
            </span>
          </Link>


          {/* ECOMMERCE */}

          <Link
            href="/services/ecommerce"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faShoppingCart} />
            </div>

            <h3>
              E-Commerce Solutions
            </h3>

            <p>
              Professional online stores with secure payments,
              inventory management and exceptional customer
              shopping experiences.
            </p>

            <span className={styles.learnMore}>
              Explore E-Commerce →
            </span>
          </Link>


          {/* GRAPHICS DESIGN */}

          <Link
            href="/services/graphics-design"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faPalette} />
            </div>

            <h3>
              Branding & Graphic Design
            </h3>

            <p>
              Creative branding, logos, company profiles, marketing
              materials and visual identities that build customer trust.
            </p>

            <span className={styles.learnMore}>
              Explore Graphic Design →
            </span>
          </Link>


          {/* SOFTWARE DEVELOPMENT */}

          <Link
            href="/services/software-development"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faLaptopCode} />
            </div>

            <h3>
              Custom Software Development
            </h3>

            <p>
              Business management systems, enterprise software,
              automation platforms and custom applications built
              around your organization.
            </p>

            <span className={styles.learnMore}>
              Explore Software Development →
            </span>
          </Link>

        </div>


        <div className={styles.portfolioButton}>
          <Link
            href="/services"
            className={styles.primary}
          >
            View All Services
          </Link>
        </div>

      </section>


      {/* ADDITIONAL SERVICES */}

      <section className={styles.section}>

        <p className={styles.badge}>
          Our Expertise
        </p>

        <h2>
          Complete Digital & IT Services
        </h2>

        <p className={styles.centerText}>
          From artificial intelligence and cybersecurity to cloud
          infrastructure, mobile applications and search engine
          optimization, we provide the technology your organization
          needs to compete and grow.
        </p>


        <div className={styles.cards}>

          {/* AI AUTOMATION */}

          <Link
            href="/services/ai-automation"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faRobot} />
            </div>

            <h3>
              AI Automation
            </h3>

            <p>
              AI-powered automation, intelligent systems, business
              process automation and data-driven solutions.
            </p>

            <span className={styles.learnMore}>
              Explore AI Automation →
            </span>
          </Link>


          {/* CYBER SECURITY */}

          <Link
            href="/services/cyber-security"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faDatabase} />
            </div>

            <h3>
              Cyber Security
            </h3>

            <p>
              Security-focused technology solutions designed to
              protect systems, applications, data and organizations.
            </p>

            <span className={styles.learnMore}>
              Explore Cyber Security →
            </span>
          </Link>


          {/* MOBILE */}

          <Link
            href="/services/mobile-app-development"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faMobileScreenButton} />
            </div>

            <h3>
              Mobile App Development
            </h3>

            <p>
              Modern mobile applications that connect businesses
              with customers and employees across devices.
            </p>

            <span className={styles.learnMore}>
              Explore Mobile Apps →
            </span>
          </Link>


          {/* SEO */}

          <Link
            href="/services/seo"
            className={styles.card}
          >
            <div className={styles.cardIcon}>
              <FontAwesomeIcon icon={faArrowTrendUp} />
            </div>

            <h3>
              SEO & Search Optimization
            </h3>

            <p>
              Search engine optimization strategies designed to
              improve visibility, organic traffic and business leads.
            </p>

            <span className={styles.learnMore}>
              Explore SEO Services →
            </span>
          </Link>

        </div>


        <div className={styles.portfolioButton}>
          <Link
            href="/services"
            className={styles.primary}
          >
            Explore All IT Services
          </Link>
        </div>

      </section>


      {/* SELECTED WORK */}

      <section className={styles.section}>

        <p className={styles.badge}>
          Selected Work
        </p>

        <h2>
          Solutions That Deliver Results
        </h2>

        <p className={styles.centerText}>
          Every project we build focuses on improving performance,
          productivity, security and business growth.
        </p>


        <div className={styles.cards}>

          {/* CORPORATE WEBSITE */}

          <div className={styles.card}>

            <div className={styles.projectIcon}>
              <FontAwesomeIcon icon={faBuilding} />
            </div>

            <span className={styles.projectCategory}>
              Corporate Website
            </span>

            <h3>
              Business & Corporate Website
            </h3>

            <p>
              Premium corporate websites designed to generate leads,
              increase credibility and improve online visibility.
            </p>

            <div className={styles.metrics}>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                SEO
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Leads
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Growth
              </span>

            </div>

            <Link
              href="/portfolio/corporate-websites"
              className={styles.learnMore}
            >
              View Details →
            </Link>

          </div>


          {/* ECOMMERCE */}

          <div className={styles.card}>

            <div className={styles.projectIcon}>
              <FontAwesomeIcon icon={faStore} />
            </div>

            <span className={styles.projectCategory}>
              E-Commerce
            </span>

            <h3>
              Online Store Platform
            </h3>

            <p>
              Mobile-first e-commerce platforms built for product
              sales, payments and customer engagement.
            </p>

            <div className={styles.metrics}>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Sales
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Growth
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                ROI
              </span>

            </div>

            <Link
              href="/portfolio/ecommerce-platform"
              className={styles.learnMore}
            >
              View Details →
            </Link>

          </div>


          {/* SCHOOL */}

          <div className={styles.card}>

            <div className={styles.projectIcon}>
              <FontAwesomeIcon icon={faGraduationCap} />
            </div>

            <span className={styles.projectCategory}>
              Education Systems
            </span>

            <h3>
              School Management System
            </h3>

            <p>
              Complete digital platform managing students, fees,
              admissions, examinations and communication.
            </p>

            <div className={styles.metrics}>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Efficiency
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Automation
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Accuracy
              </span>

            </div>

            <Link
              href="/portfolio/school-management-system"
              className={styles.learnMore}
            >
              View Details →
            </Link>

          </div>


          {/* HOSPITAL */}

          <div className={styles.card}>

            <div className={styles.projectIcon}>
              <FontAwesomeIcon icon={faHospital} />
            </div>

            <span className={styles.projectCategory}>
              Healthcare Systems
            </span>

            <h3>
              Hospital Management System
            </h3>

            <p>
              Secure healthcare solutions managing patients,
              appointments, billing and hospital operations.
            </p>

            <div className={styles.metrics}>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Speed
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Security
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Care
              </span>

            </div>

            <Link
              href="/portfolio/hospital-management-system"
              className={styles.learnMore}
            >
              View Details →
            </Link>

          </div>


          {/* MOBILE APPLICATION */}

          <div className={styles.card}>

            <div className={styles.projectIcon}>
              <FontAwesomeIcon icon={faMobileScreenButton} />
            </div>

            <span className={styles.projectCategory}>
              Mobile Development
            </span>

            <h3>
              Business Mobile Applications
            </h3>

            <p>
              Android and mobile applications connecting businesses
              with customers anytime and anywhere.
            </p>

            <div className={styles.metrics}>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Engagement
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Access
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Retention
              </span>

            </div>

            <Link
              href="/portfolio/mobile-application"
              className={styles.learnMore}
            >
              View Details →
            </Link>

          </div>


          {/* ERP */}

          <div className={styles.card}>

            <div className={styles.projectIcon}>
              <FontAwesomeIcon icon={faDatabase} />
            </div>

            <span className={styles.projectCategory}>
              Enterprise Systems
            </span>

            <h3>
              ERP Management Systems
            </h3>

            <p>
              Enterprise software for finance, inventory, HR and
              complete business management.
            </p>

            <div className={styles.metrics}>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Productivity
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Control
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Insights
              </span>

            </div>

            <Link
              href="/portfolio/erp-management-systems"
              className={styles.learnMore}
            >
              View Details →
            </Link>

          </div>


          {/* FRAUD DETECTION */}

          <div className={styles.card}>

            <div className={styles.projectIcon}>
              <FontAwesomeIcon icon={faRobot} />
            </div>

            <span className={styles.projectCategory}>
              AI & Cyber Security
            </span>

            <h3>
              Fraud Detection System
            </h3>

            <p>
              Artificial intelligence powered fraud detection and
              cybersecurity monitoring for organizations.
            </p>

            <div className={styles.metrics}>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Security
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Risk Reduction
              </span>

              <span>
                <FontAwesomeIcon icon={faArrowTrendUp} />
                Monitoring
              </span>

            </div>

            <Link
              href="/portfolio/fraud-detection-systems"
              className={styles.learnMore}
            >
              View Details →
            </Link>

          </div>

        </div>


        <div className={styles.portfolioButton}>

          <Link
            href="/portfolio"
            className={styles.primary}
          >
            View Full Portfolio
          </Link>

        </div>

      </section>


      {/* FINAL CTA */}

      <section className={styles.cta}>

        <p className={styles.badge}>
          Ready To Start?
        </p>

        <h2>
          Let's Build Something Exceptional Together
        </h2>

        <p>
          Whether you need a modern website, custom software,
          mobile application, AI automation, cybersecurity,
          ERP system or complete digital transformation,
          Inter-Link Tech is ready to help your business grow.
        </p>

        <div className={styles.buttons}>

          <Link
            href="/contact"
            className={styles.primary}
          >
            Start Your Project
          </Link>

          <Link
            href="/services"
            className={styles.secondary}
          >
            Explore Our Services
          </Link>

        </div>

      </section>

    </main>
  );
}
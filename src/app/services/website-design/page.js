import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faGlobe,
  faLaptopCode,
  faMobileScreen,
  faSearch,
  faShieldHalved,
  faArrowRight,
  faCircleCheck,
  faServer,
  faRocket,
  faCode,
  faDatabase,
  faPaintBrush,
  faCartShopping,
  faUsers,
  faBullseye,
  faClock,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";

export const metadata = {
  title:
    "Professional Website Design & Development Services | Inter-Link Tech Uganda",

  description:
    "Inter-Link Tech designs modern, responsive, SEO-optimized business websites, corporate websites, eCommerce platforms, school portals, NGO websites and custom web applications for businesses across Uganda and East Africa.",

  keywords: [
    "Website Design Uganda",
    "Website Development Kampala",
    "Professional Web Designers Uganda",
    "Corporate Website Development",
    "Responsive Website Design",
    "SEO Website Uganda",
    "Business Website Uganda",
    "Website Developers Kampala",
    "Custom Website Development",
    "Inter-Link Tech",
  ],

  openGraph: {
    title:
      "Professional Website Design & Development | Inter-Link Tech",

    description:
      "Helping businesses grow through modern websites that generate leads, improve credibility and increase sales.",

    url: "https://inter-linktech.com/services/website-development",

    siteName: "Inter-Link Tech",

    type: "website",
  },
};

const services = [
  {
    icon: faGlobe,
    title: "Corporate Website Development",
    description:
      "Professional business websites designed to build trust, showcase your services and convert visitors into customers.",
  },

  {
    icon: faCartShopping,
    title: "E-Commerce Websites",
    description:
      "Sell products online with secure payment gateways, inventory management and seamless shopping experiences.",
  },

  {
    icon: faLaptopCode,
    title: "Custom Web Applications",
    description:
      "Powerful web systems built specifically around your business processes and operational requirements.",
  },

  {
    icon: faDatabase,
    title: "Business Management Portals",
    description:
      "Automate workflows, employee management, reporting, finance and customer interactions.",
  },

  {
    icon: faMobileScreen,
    title: "Responsive Web Design",
    description:
      "Your website will look perfect on desktops, tablets and smartphones of every screen size.",
  },

  {
    icon: faSearch,
    title: "SEO Optimized Websites",
    description:
      "Built using Google's latest SEO best practices to improve search visibility and rankings.",
  },
];

const benefits = [
  "Professional online presence",
  "Generate quality business leads",
  "Improve customer trust",
  "Increase online sales",
  "Fast loading performance",
  "Google SEO ready",
  "Secure architecture",
  "Mobile-first design",
  "Scalable technology",
  "Easy content management",
];

export default function WebsiteDevelopmentPage() {
  return (
    <main className={styles.page}>
      {/* ================= HERO ================= */}

      <section className={styles.hero}>
        <div className={styles.overlay}></div>

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <p className={styles.badge}>
              Website Design & Development
            </p>

            <h1>
              Build a Website That
              <span> Grows Your Business</span>
            </h1>

            <p className={styles.heroText}>
              Your website is more than an online brochure—it's your
              digital storefront, sales representative, customer support
              center and marketing engine working 24/7.
            </p>

            <p className={styles.heroText}>
              At <strong>Inter-Link Tech</strong>, we design and develop
              world-class websites that are visually stunning, lightning
              fast, secure and optimized for search engines. Whether you
              are a startup, school, NGO, government institution or
              multinational company, we create digital experiences that
              inspire confidence and drive measurable business growth.
            </p>

            <div className={styles.heroButtons}>
              <Link
                href="/contact"
                className={styles.primaryBtn}
              >
                Start Your Project
              </Link>

              <Link
                href="/portfolio"
                className={styles.secondaryBtn}
              >
                View Portfolio
              </Link>
            </div>
          </div>

          <div className={styles.heroCard}>
            <h3>Why Businesses Choose Us</h3>

            <ul>
              <li>
                <FontAwesomeIcon icon={faCircleCheck} />
                Modern UI/UX Design
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} />
                SEO Optimized Structure
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} />
                Mobile Responsive
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} />
                Ultra Fast Performance
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} />
                Secure Development
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} />
                Ongoing Support
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}

      <section className={styles.introduction}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>Professional Web Development</span>

            <h2>
              Transforming Ideas Into Powerful Digital Experiences
            </h2>

            <p>
              Every successful business today needs a powerful digital
              presence. Your website is often the very first interaction
              customers have with your brand, making first impressions
              more important than ever.
            </p>

            <p>
              At Inter-Link Tech, we combine strategy, creativity and
              modern technology to build websites that not only look
              exceptional but also deliver outstanding business results.
              Every project is developed with performance, scalability,
              accessibility and long-term growth in mind.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES GRID ================= */}

      <section className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>Our Expertise</span>

            <h2>Website Development Services</h2>

            <p>
              We provide complete website design and development services
              tailored to organizations of every size and industry.
            </p>
          </div>

          <div className={styles.grid}>
            {services.map((service, index) => (
              <div
                key={index}
                className={styles.card}
              >
                <div className={styles.icon}>
                  <FontAwesomeIcon icon={service.icon} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* ================= WHY A PROFESSIONAL WEBSITE ================= */}

      <section className={styles.whyWebsite}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>Why Your Business Needs One</span>

            <h2>
              A Professional Website Is One of Your Best Business Investments
            </h2>

            <p>
              Today's customers search online before making purchasing
              decisions. Without a professional website, your business risks
              losing credibility and valuable opportunities to competitors.
            </p>
          </div>

          <div className={styles.benefitsGrid}>
            {benefits.map((item, index) => (
              <div
                key={index}
                className={styles.benefitCard}
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className={styles.check}
                />

                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className={styles.infoGrid}>
            <article className={styles.infoCard}>
              <FontAwesomeIcon icon={faRocket} />

              <h3>Grow Faster</h3>

              <p>
                Reach customers beyond your physical location and generate
                enquiries 24 hours a day through an engaging online presence.
              </p>
            </article>

            <article className={styles.infoCard}>
              <FontAwesomeIcon icon={faShieldHalved} />

              <h3>Build Trust</h3>

              <p>
                A professionally designed website increases customer confidence
                and positions your company as a reliable, modern business.
              </p>
            </article>

            <article className={styles.infoCard}>
              <FontAwesomeIcon icon={faBullseye} />

              <h3>Generate Leads</h3>

              <p>
                Convert visitors into customers using clear messaging,
                conversion-focused layouts, enquiry forms and strategic calls
                to action.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}

      <section className={styles.industries}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>Industries We Serve</span>

            <h2>
              Website Solutions Built for Every Industry
            </h2>

            <p>
              We develop websites that are customised for the unique goals,
              audiences and operational needs of different organisations.
            </p>
          </div>

          <div className={styles.industryGrid}>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faUsers} />
              <h3>Corporate Businesses</h3>
              <p>
                Professional websites that strengthen your brand and support
                business growth.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faLaptopCode} />
              <h3>Technology Companies</h3>
              <p>
                Modern, high-performance websites that showcase innovation and
                technical expertise.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faDatabase} />
              <h3>Financial Institutions</h3>
              <p>
                Secure banking, SACCO and financial service platforms built with
                reliability and customer confidence in mind.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faServer} />
              <h3>Government</h3>
              <p>
                Accessible digital platforms that improve service delivery and
                public communication.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faUsers} />
              <h3>Schools & Universities</h3>
              <p>
                School websites, portals, admissions systems and digital
                learning platforms.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faGlobe} />
              <h3>NGOs & Development Organisations</h3>
              <p>
                Tell your story, attract donors and communicate your impact with
                professionally designed websites.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faCartShopping} />
              <h3>E-Commerce</h3>
              <p>
                Sell products online using secure payment gateways, inventory
                management and user-friendly shopping experiences.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faMobileScreen} />
              <h3>Healthcare</h3>
              <p>
                Websites for hospitals, clinics and medical centres with online
                appointments and patient information.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= DEVELOPMENT PROCESS ================= */}

      <section className={styles.process}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span>Our Process</span>

            <h2>
              How We Build Exceptional Websites
            </h2>

            <p>
              Every project follows a structured development process to ensure
              quality, performance and long-term success.
            </p>
          </div>

          <div className={styles.timeline}>

            <div className={styles.step}>
              <span>01</span>
              <h3>Discovery</h3>
              <p>
                Understanding your business, audience, competitors and project
                objectives.
              </p>
            </div>

            <div className={styles.step}>
              <span>02</span>
              <h3>Planning</h3>
              <p>
                Information architecture, wireframes, content strategy and user
                experience planning.
              </p>
            </div>

            <div className={styles.step}>
              <span>03</span>
              <h3>Design</h3>
              <p>
                Modern interfaces designed to reflect your brand and maximise
                conversions.
              </p>
            </div>

            <div className={styles.step}>
              <span>04</span>
              <h3>Development</h3>
              <p>
                Building fast, secure and scalable websites using modern
                technologies and best coding practices.
              </p>
            </div>

            <div className={styles.step}>
              <span>05</span>
              <h3>Testing</h3>
              <p>
                Performance, security, browser compatibility and mobile
                responsiveness are thoroughly tested.
              </p>
            </div>

            <div className={styles.step}>
              <span>06</span>
              <h3>Launch & Support</h3>
              <p>
                Deployment, monitoring, maintenance and continuous improvement
                after your website goes live.
              </p>
            </div>

          </div>
        </div>
      </section>

            {/* ================= TECHNOLOGIES ================= */}

      <section className={styles.technologies}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span>Modern Technology Stack</span>

            <h2>Technologies We Use</h2>

            <p>
              At Inter-Link Tech, we use modern, scalable and secure
              technologies to build websites that deliver exceptional
              performance, security and long-term reliability.
            </p>
          </div>

          <div className={styles.techGrid}>

            <div className={styles.techCard}>
              <FontAwesomeIcon icon={faCode} />
              <h3>Frontend Development</h3>
              <p>
                HTML5, CSS3, JavaScript, React, Next.js and responsive
                design principles to deliver engaging user experiences.
              </p>
            </div>

            <div className={styles.techCard}>
              <FontAwesomeIcon icon={faServer} />
              <h3>Backend Development</h3>
              <p>
                Secure server-side development with scalable APIs,
                authentication systems and business logic tailored to
                your organization.
              </p>
            </div>

            <div className={styles.techCard}>
              <FontAwesomeIcon icon={faDatabase} />
              <h3>Database Design</h3>
              <p>
                Efficient database architecture that keeps your
                information secure, organized and optimized for
                performance.
              </p>
            </div>

            <div className={styles.techCard}>
              <FontAwesomeIcon icon={faShieldHalved} />
              <h3>Security</h3>
              <p>
                SSL integration, secure authentication, regular updates
                and security best practices to protect your website and
                customer data.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className={styles.whyChoose}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span>Why Inter-Link Tech</span>

            <h2>
              Why Businesses Choose Inter-Link Tech
            </h2>

            <p>
              We don't simply build websites—we create digital solutions
              that help organizations attract customers, improve
              operations and grow confidently in today's competitive
              digital world.
            </p>
          </div>

          <div className={styles.chooseGrid}>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faRocket} />
              <h3>Fast Performance</h3>
              <p>
                Optimized websites designed for exceptional speed,
                excellent Core Web Vitals and improved user experience.
              </p>
            </div>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faSearch} />
              <h3>SEO Ready</h3>
              <p>
                Every website is structured according to modern SEO best
                practices, helping improve visibility on search engines.
              </p>
            </div>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faClock} />
              <h3>Reliable Delivery</h3>
              <p>
                We follow structured project timelines and maintain clear
                communication from planning through launch.
              </p>
            </div>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faHeadset} />
              <h3>Ongoing Support</h3>
              <p>
                Our relationship continues after launch with maintenance,
                updates and technical support whenever you need it.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= PORTFOLIO ================= */}

      <section className={styles.portfolio}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span>Our Work</span>

            <h2>Websites Built for Growth</h2>

            <p>
              Every project is designed with your goals in mind—whether
              that's generating leads, increasing online sales,
              streamlining operations or strengthening your brand.
            </p>
          </div>

          <div className={styles.portfolioBox}>

            <h3>Industries We've Worked With</h3>

            <div className={styles.portfolioTags}>

              <span>Schools</span>
              <span>Universities</span>
              <span>Hospitals</span>
              <span>NGOs</span>
              <span>Churches</span>
              <span>Government</span>
              <span>Hotels</span>
              <span>Law Firms</span>
              <span>Construction</span>
              <span>Manufacturing</span>
              <span>E-Commerce</span>
              <span>Startups</span>

            </div>

          </div>

        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}

      <section className={styles.cta}>

        <div className={styles.container}>

          <h2>
            Ready to Build a Professional Website?
          </h2>

          <p>
            Whether you're launching a new business, redesigning an
            existing website or building a custom web platform,
            Inter-Link Tech is ready to help you create a solution that
            supports your long-term success.
          </p>

          <div className={styles.ctaButtons}>

            <Link
              href="/contact"
              className={styles.primaryBtn}
            >
              Request a Free Consultation
            </Link>

            <Link
              href="/portfolio"
              className={styles.secondaryBtn}
            >
              Explore Our Portfolio
            </Link>

          </div>

        </div>

      </section>

            {/* ================= FAQ ================= */}

      <section className={styles.faq}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span>Frequently Asked Questions</span>

            <h2>Common Questions About Website Development</h2>

            <p>
              Here are answers to some of the questions our clients ask
              before starting a website development project.
            </p>
          </div>

          <div className={styles.faqGrid}>

            <div className={styles.faqCard}>
              <h3>How long does a website take to build?</h3>
              <p>
                The timeline depends on the project's complexity.
                Standard business websites typically take between
                2–6 weeks, while larger custom platforms may require
                additional development time.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Will my website work on mobile devices?</h3>
              <p>
                Absolutely. Every website we develop is fully responsive
                and optimized for desktops, tablets and smartphones.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Can you redesign my existing website?</h3>
              <p>
                Yes. We modernize outdated websites, improve user
                experience, optimize performance and implement current
                web technologies without losing your existing brand
                identity.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Do you provide website maintenance?</h3>
              <p>
                Yes. We offer ongoing maintenance, security updates,
                backups, performance optimization and technical support
                after launch.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Will my website be SEO optimized?</h3>
              <p>
                Yes. Every website includes SEO-friendly structure,
                semantic HTML, optimized metadata, fast loading speeds
                and Google indexing best practices.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Can my website grow as my business grows?</h3>
              <p>
                Definitely. We build scalable websites that can easily
                expand with additional features, integrations and new
                business requirements.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= RELATED SERVICES ================= */}

      <section className={styles.relatedServices}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span>Explore More</span>

            <h2>Related Services</h2>
          </div>

          <div className={styles.relatedGrid}>

            <Link
              href="/services/software-development"
              className={styles.relatedCard}
            >
              <h3>Custom Software Development</h3>
              <p>
                Streamline business operations with tailored software
                solutions built specifically for your organisation.
              </p>
            </Link>

            <Link
              href="/services/mobile-app-development"
              className={styles.relatedCard}
            >
              <h3>Mobile App Development</h3>
              <p>
                Create Android and iOS applications that engage users
                and enhance customer experiences.
              </p>
            </Link>

            <Link
              href="/services/seo-google-optimization"
              className={styles.relatedCard}
            >
              <h3>SEO & Google Optimization</h3>
              <p>
                Improve your search engine rankings and attract more
                qualified visitors to your website.
              </p>
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}
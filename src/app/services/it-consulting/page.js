import styles from "./page.module.css";
import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faLightbulb,
  faChartLine,
  faCloud,
  faGear,
  faDatabase,
  faUsers,
  faCircleCheck,
  faRocket,
  faBuilding,
  faGraduationCap,
  faHospital,
  faHeadset,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export const metadata = {
  title:
    "IT Consulting & Digital Transformation Services Uganda | Inter-Link Tech",

  description:
    "Inter-Link Tech provides IT consulting, digital transformation, cloud migration, technology strategy, business process optimization and digital innovation services for organizations across Uganda and East Africa.",
};

const consultingServices = [
  {
    icon: faLightbulb,
    title: "Technology Strategy",
    description:
      "Strategic IT planning that aligns technology investments with your business goals to improve efficiency and long-term growth.",
  },

  {
    icon: faGear,
    title: "Business Process Optimization",
    description:
      "Analyze and redesign business processes using digital technologies to increase productivity and reduce operational costs.",
  },

  {
    icon: faCloud,
    title: "Cloud Transformation",
    description:
      "Move your applications, data and infrastructure securely to modern cloud platforms for better scalability and performance.",
  },

  {
    icon: faDatabase,
    title: "Legacy System Modernization",
    description:
      "Upgrade outdated software and infrastructure with modern digital solutions that improve security, speed and reliability.",
  },

  {
    icon: faChartLine,
    title: "Digital Growth Strategy",
    description:
      "Create sustainable digital roadmaps that help your organization innovate, compete and expand confidently.",
  },

  {
    icon: faUsers,
    title: "Change Management",
    description:
      "Support your team through digital transformation with user adoption strategies, staff training and technology implementation guidance.",
  },
];

const benefits = [
  "Business process automation",
  "Improved operational efficiency",
  "Reduced IT costs",
  "Cloud migration planning",
  "Digital transformation roadmap",
  "Technology investment guidance",
  "Future-ready IT infrastructure",
  "Improved customer experience",
  "Higher business productivity",
  "Scalable digital solutions",
];

export default function ITConsultingPage() {
  return (
    <main className={styles.page}>
      {/* ================= HERO ================= */}

      <section className={styles.hero}>
        <div className={styles.overlay}></div>

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <p className={styles.badge}>
              IT Consulting & Digital Transformation
            </p>

            <h1>
              Transform Your
              <span> Business With Technology</span>
            </h1>

            <p className={styles.heroText}>
              Inter-Link Tech helps businesses, schools, hospitals,
              NGOs and government institutions embrace digital
              transformation through expert IT consulting,
              technology strategy, cloud adoption, business process
              optimization and innovative digital solutions that
              improve efficiency and accelerate growth.
            </p>

            <div className={styles.heroButtons}>
              <Link
                href="/contact"
                className={styles.primaryBtn}
              >
                Start Your Transformation
              </Link>

              <Link
                href="/portfolio"
                className={styles.secondaryBtn}
              >
                View Our Projects
              </Link>
            </div>
          </div>

          <div className={styles.heroCard}>
            <h3>Why Businesses Choose Us</h3>

            <ul>
              {[
                "Digital transformation strategy",
                "Business process automation",
                "Technology modernization",
                "Cloud migration consulting",
                "Scalable IT solutions",
                "Long-term business growth",
              ].map((item, index) => (
                <li key={index}>
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className={styles.check}
                  />

                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}

      <section className={styles.introduction}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>Digital Transformation</span>

            <h2>
              Modern Technology For Modern Businesses
            </h2>

            <p>
              Technology is changing the way organizations operate.
              Businesses that embrace digital transformation improve
              productivity, reduce operational costs, strengthen
              customer relationships and remain competitive in an
              increasingly digital economy.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section className={styles.services}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {consultingServices.map((service, index) => (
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

      {/* ================= BENEFITS ================= */}

      <section className={styles.whyBusiness}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>Business Transformation</span>

            <h2>
              Why Digital Transformation Matters
            </h2>

            <p>
              Organizations that invest in digital transformation
              improve productivity, increase profitability and
              deliver better customer experiences while preparing
              for future business challenges.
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
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}

      <section className={styles.industries}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span>Industries We Serve</span>

            <h2>
              Helping Every Organization Go Digital
            </h2>
          </div>

          <div className={styles.industryGrid}>
            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faBuilding} />

              <h3>Businesses</h3>

              <p>
                Modernize operations, improve productivity and
                increase efficiency through digital technologies.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon
                icon={faGraduationCap}
              />

              <h3>Schools</h3>

              <p>
                Digital learning platforms, school management
                systems and technology consulting.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faHospital} />

              <h3>Healthcare</h3>

              <p>
                Healthcare technology solutions, hospital systems
                and secure digital infrastructure.
              </p>
            </div>

            <div className={styles.industryCard}>
              <FontAwesomeIcon icon={faUsers} />

              <h3>NGOs & Government</h3>

              <p>
                Digital transformation initiatives that improve
                service delivery, reporting and collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* ================= DIGITAL TRANSFORMATION PROCESS ================= */}

      <section className={styles.process}>
        <div className={styles.container}>

          <div className={styles.sectionHeading}>
            <span>Our Process</span>

            <h2>How We Transform Your Business</h2>

            <p>
              We follow a proven consulting methodology that ensures
              every technology investment delivers measurable value
              and supports your long-term business goals.
            </p>
          </div>

          <div className={styles.timeline}>

            <div className={styles.step}>
              <span>01</span>

              <h3>Business Assessment</h3>

              <p>
                We evaluate your existing technology, business
                processes and operational challenges to identify
                improvement opportunities.
              </p>
            </div>

            <div className={styles.step}>
              <span>02</span>

              <h3>Strategy Development</h3>

              <p>
                A customized digital transformation roadmap is
                created based on your objectives, budget and future
                growth plans.
              </p>
            </div>

            <div className={styles.step}>
              <span>03</span>

              <h3>Implementation</h3>

              <p>
                We deploy modern solutions, migrate systems and
                integrate technologies with minimal disruption to
                your daily operations.
              </p>
            </div>

            <div className={styles.step}>
              <span>04</span>

              <h3>Continuous Support</h3>

              <p>
                After implementation, we provide monitoring,
                optimization, maintenance and strategic guidance to
                ensure long-term success.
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

            <h2>Your Trusted Technology Partner</h2>

          </div>

          <div className={styles.chooseGrid}>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faRocket} />

              <h3>Business-Focused Solutions</h3>

              <p>
                Every recommendation is aligned with your business
                objectives, not just technology trends.
              </p>
            </div>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faUsers} />

              <h3>Experienced Consultants</h3>

              <p>
                Our specialists help organizations make informed
                technology decisions with confidence.
              </p>
            </div>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faChartLine} />

              <h3>Growth-Oriented Strategy</h3>

              <p>
                We build scalable digital solutions that support
                future expansion and innovation.
              </p>
            </div>

            <div className={styles.chooseCard}>
              <FontAwesomeIcon icon={faHeadset} />

              <h3>Ongoing Partnership</h3>

              <p>
                We continue supporting your organization long after
                implementation with maintenance and expert advice.
              </p>
            </div>

          </div>

        </div>

      </section>



      {/* ================= FAQ ================= */}

      <section className={styles.faq}>

        <div className={styles.container}>

          <div className={styles.sectionHeading}>

            <span>Frequently Asked Questions</span>

            <h2>Common Questions</h2>

          </div>

          <div className={styles.faqGrid}>

            <div className={styles.faqCard}>
              <h3>What is Digital Transformation?</h3>

              <p>
                It is the process of using modern technology to
                improve business operations, customer experience and
                organizational efficiency.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Can small businesses benefit?</h3>

              <p>
                Yes. Digital transformation helps businesses of all
                sizes improve productivity, reduce costs and compete
                effectively.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Do you help with cloud migration?</h3>

              <p>
                Yes. We assist organizations in securely moving
                applications, systems and data to cloud
                infrastructure.
              </p>
            </div>

            <div className={styles.faqCard}>
              <h3>Do you provide ongoing support?</h3>

              <p>
                Absolutely. We offer continuous monitoring,
                maintenance, upgrades and consulting after project
                completion.
              </p>
            </div>

          </div>

        </div>

      </section>



      {/* ================= RELATED SERVICES ================= */}

      <section className={styles.relatedServices}>

        <div className={styles.container}>

          <div className={styles.sectionHeading}>

            <span>Related Services</span>

            <h2>Explore More Solutions</h2>

          </div>

          <div className={styles.relatedGrid}>

            <Link
              href="/services/custom-software-development"
              className={styles.relatedCard}
            >
              <h3>Custom Software Development</h3>

              <p>
                Tailor-made software solutions designed for your
                organization.
              </p>

              <FontAwesomeIcon icon={faArrowRight} />
            </Link>

            <Link
              href="/services/cloud-solutions"
              className={styles.relatedCard}
            >
              <h3>Cloud Infrastructure & Hosting</h3>

              <p>
                Secure cloud infrastructure, hosting and migration
                services.
              </p>

              <FontAwesomeIcon icon={faArrowRight} />
            </Link>

            <Link
              href="/services/ai-automation"
              className={styles.relatedCard}
            >
              <h3>AI Automation Solutions</h3>

              <p>
                Improve efficiency through intelligent automation
                and AI-powered business processes.
              </p>

              <FontAwesomeIcon icon={faArrowRight} />
            </Link>

          </div>

        </div>

      </section>



      {/* ================= CTA ================= */}

      <section className={styles.cta}>

        <div className={styles.container}>

          <h2>
            Ready to Digitally Transform Your Business?
          </h2>

          <p>
            Partner with Inter-Link Tech to modernize your
            organization, improve efficiency and unlock sustainable
            growth through innovative technology solutions.
          </p>

          <div className={styles.ctaButtons}>

            <Link
              href="/contact"
              className={styles.primaryBtn}
            >
              Request Consultation
            </Link>

            <Link
              href="/services"
              className={styles.secondaryBtn}
            >
              Explore More Services
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
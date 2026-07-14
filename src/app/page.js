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
  faArrowTrendUp
} from "@fortawesome/free-solid-svg-icons";

export const metadata = {

  title:
    "Inter-Link Tech | Website Design Company Uganda | Software Development",
  description:
    "Inter-Link Tech builds modern websites, custom software systems, mobile applications, SEO solutions and digital experiences for businesses across Uganda and East Africa."

};

export default function Home() {
return (
<main className={styles.home}>

{/* ================= HERO ================= */}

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
Building Digital Experiences
<br/>

<span>
That Power The Future
</span>
</h1>

<p className={styles.description}>

Inter-Link Tech is a leading technology company
in Kampala, Uganda providing professional
website design, software development,
mobile applications, AI automation,
SEO services and digital transformation
solutions for businesses across East Africa.
</p>

<div className={styles.buttons}>
<Link
href="/contact"
className={styles.primary}
>
Start Your Project
</Link>

<Link
href="/portfolio"
className={styles.secondary}
>
View Our Work
</Link>
</div>
</div>
</section>

{/* ================= WHAT WE DO ================= */}

<section className={styles.section}>
<p className={styles.badge}>
What We Do
</p>

<h2>
Technology Solutions Built For Growth
</h2>

<p className={styles.centerText}>
We design and build modern digital products that
help businesses improve efficiency,
increase revenue and accelerate growth.
</p>

<div className={styles.cards}>
{/* WEBSITE */}
<div className={styles.card}>
<div className={styles.cardIcon}>
<FontAwesomeIcon icon={faGlobe}/>
</div>
<h3>
Website Design & Development
</h3>

<p>
Modern, responsive and SEO-friendly websites
built to attract customers, generate leads
and establish a strong online presence.
</p>
</div>

{/* ECOMMERCE */}

<div className={styles.card}>
<div className={styles.cardIcon}>
<FontAwesomeIcon icon={faShoppingCart}/>
</div>

<h3>
E-Commerce Solutions
</h3>

<p>
Professional online stores with secure
payments, inventory management and
excellent customer experiences.
</p>
</div>

{/* BRANDING */}

<div className={styles.card}>
<div className={styles.cardIcon}>
<FontAwesomeIcon icon={faPalette}/>
</div>

<h3>
Branding & Graphics Design
</h3>

<p>
Creative branding, logos, company profiles,
marketing materials and visual identities
that build customer trust.
</p>
</div>

{/* SOFTWARE */}

<div className={styles.card}>
<div className={styles.cardIcon}>
<FontAwesomeIcon icon={faLaptopCode}/>
</div>

<h3>
Custom Software Systems
</h3>

<p>
Business management systems,
ERP platforms, school systems,
hospital software and automation solutions.
</p>

</div>
</div>
</section>

{/* ================= SELECTED WORK ================= */}

<section className={styles.section}>
<p className={styles.badge}>
Selected Work
</p>

<h2>
Solutions That Deliver Results
</h2>

<p className={styles.centerText}>
Every project we build focuses on improving
performance, productivity and business growth.
</p>

<div className={styles.cards}>

{/* CORPORATE WEBSITE */}

<div className={styles.card}>
<div className={styles.projectIcon}>
<FontAwesomeIcon icon={faBuilding}/>
</div>

<span className={styles.projectCategory}>
Corporate Website
</span>

<h3>
Business & Corporate Website
</h3>

<p>
Premium corporate websites designed
to generate leads, increase credibility
and improve online visibility.
</p>

<div className={styles.metrics}>
<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
SEO
</span>

<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
Leads
</span>

<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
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
<FontAwesomeIcon icon={faStore}/>
</div>

<span className={styles.projectCategory}>
E-Commerce
</span>

<h3>
Online Store Platform
</h3>

<p>
Mobile-first e-commerce platforms
built for product sales, payments
and customer engagement.
</p>

<div className={styles.metrics}>
<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
Sales
</span>

<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
Growth
</span>

<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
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

{/* SCHOOL SYSTEM */}

<div className={styles.card}>
<div className={styles.projectIcon}>
<FontAwesomeIcon icon={faGraduationCap}/>
</div>

<span className={styles.projectCategory}>
Education Systems
</span>

<h3>
School Management System
</h3>

<p>

Complete digital platform managing
students, fees, admissions,
examinations and communication.
</p>

<div className={styles.metrics}>
<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
Efficiency

</span>

<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
Automation
</span>

<span>
<FontAwesomeIcon icon={faArrowTrendUp}/>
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

<FontAwesomeIcon icon={faHospital}/>

</div>





<span className={styles.projectCategory}>

Healthcare Systems

</span>





<h3>

Hospital Management System

</h3>






<p>

Secure healthcare solutions managing
patients, appointments, billing
and hospital operations.

</p>






<div className={styles.metrics}>


<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Speed

</span>




<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Security

</span>




<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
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









{/* MOBILE APPLICATIONS */}




<div className={styles.card}>


<div className={styles.projectIcon}>

<FontAwesomeIcon icon={faMobileScreenButton}/>

</div>





<span className={styles.projectCategory}>

Mobile Development

</span>





<h3>

Business Mobile Applications

</h3>






<p>

Android and mobile applications
connecting businesses with customers
anytime and anywhere.

</p>







<div className={styles.metrics}>


<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Engagement

</span>
<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Access

</span>
<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Retention

</span>
</div>

<Link
href="/portfolio/mobile-applications"
className={styles.learnMore}
>

View Details →

</Link>

</div>

{/* ERP */}

<div className={styles.card}>


<div className={styles.projectIcon}>

<FontAwesomeIcon icon={faDatabase}/>

</div>
<span className={styles.projectCategory}>

Enterprise Systems

</span>
<h3>

ERP Management Systems

</h3>
<p>

Enterprise software for finance,
inventory, HR and complete business
management.

</p>
<div className={styles.metrics}>


<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Productivity

</span>
<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Control

</span>

<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Insights

</span>

</div>
<Link
href="/portfolio/erp-management-system"
className={styles.learnMore}
>

View Details →

</Link>

</div>


{/* AI FRAUD DETECTION */}

<div className={styles.card}>
<div className={styles.projectIcon}>
<FontAwesomeIcon icon={faRobot}/>

</div>

<span className={styles.projectCategory}>

AI & Cyber Security

</span>

<h3>

Fraud Detection System

</h3>

<p>

Artificial intelligence powered fraud
detection and cybersecurity monitoring
for organizations.

</p>

<div className={styles.metrics}>


<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Security
</span>
<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Risk Reduction

</span>
<span>

<FontAwesomeIcon icon={faArrowTrendUp}/>
Monitoring

</span>
</div>

<Link
href="/portfolio/fraud-detection-system"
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
{/* ================= FINAL CTA ================= */}

<section className={styles.cta}>

<p className={styles.badge}>
Ready To Start?
</p>


<h2>
Let's Build Something Exceptional Together
</h2>


<p>
Whether you need a modern website,
custom software, mobile application,
AI automation or enterprise solution,
Inter-Link Tech is ready to help your
business grow.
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
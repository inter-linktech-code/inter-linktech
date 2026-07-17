import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCode,
  faLaptopCode,
  faDatabase,
  faCloud,
  faShieldHalved,
  faGear,
  faChartLine,
  faUsers,
  faBuilding,
  faHospital,
  faGraduationCap,
  faCartShopping,
  faCircleCheck,
  faRocket,
  faClock,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";


export const metadata = {

  title:
    "Custom Software Development Company Uganda | Inter-Link Tech",

  description:
    "Inter-Link Tech develops custom software solutions, enterprise systems, business management platforms, CRM systems and automation software for companies across Uganda and East Africa.",

  keywords: [
    "Custom Software Development Uganda",
    "Software Development Company Kampala",
    "Business Software Solutions Uganda",
    "Enterprise Software Development",
    "CRM Development Uganda",
    "Software Developers Kampala",
    "Inter-Link Tech",
  ],

  openGraph: {

    title:
      "Custom Software Development Services | Inter-Link Tech",

    description:
      "Build powerful software systems designed around your business processes and growth goals.",

    url:
      "https://inter-linktech.com/services/software-development",

    siteName:
      "Inter-Link Tech",

    type:
      "website",

  },

};



const softwareSolutions = [

  {
    icon: faLaptopCode,

    title:
      "Enterprise Software Development",

    description:
      "Custom enterprise applications designed to improve efficiency, automate processes and support business growth.",
  },


  {
    icon: faDatabase,

    title:
      "Database Management Systems",

    description:
      "Secure and scalable database solutions that organize, protect and manage your business information.",
  },


  {
    icon: faGear,

    title:
      "Business Automation Systems",

    description:
      "Automate repetitive tasks, reduce operational costs and improve productivity using intelligent software.",
  },


  {
    icon: faChartLine,

    title:
      "Business Intelligence Solutions",

    description:
      "Transform business data into meaningful insights through dashboards, reporting and analytics systems.",
  },


  {
    icon: faCloud,

    title:
      "Cloud-Based Applications",

    description:
      "Modern cloud software solutions that allow your teams to work securely from anywhere.",
  },


  {
    icon: faShieldHalved,

    title:
      "Secure Software Solutions",

    description:
      "Software built with security, privacy and reliability as core development priorities.",
  },

];



const benefits = [

  "Software designed around your business",

  "Improved operational efficiency",

  "Reduced manual processes",

  "Better data management",

  "Real-time reporting",

  "Increased productivity",

  "Scalable technology",

  "Secure business operations",

  "Integration with existing systems",

  "Long-term technical support",

];



export default function SoftwareDevelopmentPage(){


return (

<main className={styles.page}>


{/* ================= HERO ================= */}


<section className={styles.hero}>


<div className={styles.overlay}></div>


<div className={styles.container}>


<div className={styles.heroContent}>


<p className={styles.badge}>

Custom Software Development

</p>



<h1>

Software Solutions

<span>

Built Around Your Business

</span>

</h1>



<p className={styles.heroText}>

Every business has unique challenges.
Off-the-shelf software cannot always provide
the flexibility and efficiency modern companies
need.

</p>



<p className={styles.heroText}>

Inter-Link Tech develops custom software
solutions that automate workflows, improve
decision-making, increase productivity and
help organizations operate smarter.

</p>



<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>

Start Your Software Project

</Link>



<Link

href="/portfolio"

className={styles.secondaryBtn}

>

View Our Solutions

</Link>


</div>


</div>




<div className={styles.heroCard}>


<h3>

Why Custom Software?

</h3>


<ul>


<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Designed For Your Business

</li>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Improved Efficiency

</li>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Secure & Scalable

</li>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Future Ready Technology

</li>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Integration Support

</li>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Continuous Improvement

</li>


</ul>


</div>


</div>


</section>





{/* ================= INTRODUCTION ================= */}


<section className={styles.introduction}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Software Development Experts

</span>



<h2>

Transform Your Business Operations With Custom Software

</h2>



<p>

Successful businesses require technology that
matches their processes, goals and customers.
Our software development team creates powerful
digital systems that solve real business problems.

</p>



<p>

From internal management platforms to customer
applications and enterprise solutions, we design,
develop and deploy software that delivers measurable
results.

</p>


</div>


</div>


</section>




{/* ================= SOFTWARE SERVICES ================= */}


<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Software Expertise

</span>



<h2>

Custom Software Development Services

</h2>



<p>

We build reliable software solutions for startups,
businesses, institutions and organizations across
different industries.

</p>


</div>



<div className={styles.grid}>


{softwareSolutions.map((item,index)=>(


<div

key={index}

className={styles.card}

>


<div className={styles.icon}>

<FontAwesomeIcon icon={item.icon}/>

</div>



<h3>

{item.title}

</h3>



<p>

{item.description}

</p>


</div>


))}



</div>


</div>


</section>


{/* ================= WHY CUSTOM SOFTWARE ================= */}


<section className={styles.whyWebsite}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Business Transformation

</span>



<h2>

Why Your Business Needs Custom Software

</h2>



<p>

Custom software gives your organization complete
control over your digital systems. Instead of adapting
your business to existing software, we create
technology that adapts to your business.

</p>


</div>




<div className={styles.benefitsGrid}>


{benefits.map((item,index)=>(


<div

key={index}

className={styles.benefitCard}

>


<FontAwesomeIcon

icon={faCircleCheck}

className={styles.check}

/>



<span>

{item}

</span>


</div>


))}


</div>




<div className={styles.infoGrid}>


<div className={styles.infoCard}>


<FontAwesomeIcon icon={faRocket}/>


<h3>

Increase Productivity

</h3>


<p>

Automate manual tasks, simplify workflows and
allow your team to focus on activities that create
real business value.

</p>


</div>




<div className={styles.infoCard}>


<FontAwesomeIcon icon={faChartLine}/>


<h3>

Better Decisions

</h3>


<p>

Access accurate reports, dashboards and insights
that help management make faster and smarter
decisions.

</p>


</div>




<div className={styles.infoCard}>


<FontAwesomeIcon icon={faShieldHalved}/>


<h3>

Improved Security

</h3>


<p>

Protect your business information with secure
software architecture, authentication and modern
security practices.

</p>


</div>


</div>


</div>


</section>






{/* ================= INDUSTRIES ================= */}


<section className={styles.industries}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Industries We Support

</span>



<h2>

Software Solutions For Different Sectors

</h2>



<p>

Our custom software systems help organizations
automate processes and improve service delivery
across multiple industries.

</p>


</div>




<div className={styles.industryGrid}>



<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>


<h3>

Businesses & Enterprises

</h3>


<p>

Management systems, CRM platforms, inventory
solutions and operational software.

</p>


</div>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>


<h3>

Schools & Universities

</h3>


<p>

Student management systems, portals, learning
platforms and administration software.

</p>


</div>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>


<h3>

Healthcare Organizations

</h3>


<p>

Hospital systems, patient management platforms
and healthcare information solutions.

</p>


</div>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faCartShopping}/>


<h3>

Retail & E-Commerce

</h3>


<p>

Inventory management, online selling systems and
customer management solutions.

</p>


</div>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faUsers}/>


<h3>

NGOs & Organizations

</h3>


<p>

Project management systems, reporting platforms
and digital collaboration tools.

</p>


</div>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faDatabase}/>


<h3>

Financial Services

</h3>


<p>

Secure financial platforms, reporting systems and
business automation tools.

</p>


</div>



</div>


</div>


</section>






{/* ================= DEVELOPMENT PROCESS ================= */}



<section className={styles.process}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Development Approach

</span>



<h2>

How We Build Custom Software

</h2>



<p>

We follow a structured software development process
to deliver reliable, scalable and user-friendly systems.

</p>


</div>




<div className={styles.timeline}>


<div className={styles.step}>


<span>

01

</span>


<h3>

Requirement Analysis

</h3>


<p>

We study your business processes, challenges and
goals before designing the right solution.

</p>


</div>




<div className={styles.step}>


<span>

02

</span>


<h3>

System Design

</h3>


<p>

Our team creates architecture, workflows and
technical plans for your software.

</p>


</div>




<div className={styles.step}>


<span>

03

</span>


<h3>

Development

</h3>


<p>

We build your software using modern technologies,
clean code and industry standards.

</p>


</div>




<div className={styles.step}>


<span>

04

</span>


<h3>

Testing

</h3>


<p>

Every system is tested for performance, security,
usability and reliability.

</p>


</div>




<div className={styles.step}>


<span>

05

</span>


<h3>

Deployment

</h3>


<p>

We launch your software and ensure everything
works correctly in the real environment.

</p>


</div>




<div className={styles.step}>


<span>

06

</span>


<h3>

Support & Updates

</h3>


<p>

We provide maintenance, improvements and
technical assistance as your business grows.

</p>
</div>

</div>


</div>


</section>





<section className={styles.technologies}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Modern Software Technologies

</span>



<h2>

Technologies We Use

</h2>



<p>

We combine modern programming languages,
frameworks and cloud technologies to create
secure, scalable and high-performance software
solutions.

</p>


</div>




<div className={styles.techGrid}>


<div className={styles.techCard}>


<FontAwesomeIcon icon={faCode}/>


<h3>

Modern Programming

</h3>


<p>

JavaScript, React, Next.js, Node.js, Python and
other modern technologies for powerful software
development.

</p>


</div>




<div className={styles.techCard}>


<FontAwesomeIcon icon={faDatabase}/>


<h3>

Database Systems

</h3>


<p>

Reliable database solutions using modern database
architecture for secure data storage and management.

</p>


</div>




<div className={styles.techCard}>


<FontAwesomeIcon icon={faCloud}/>


<h3>

Cloud Technology

</h3>


<p>

Cloud-based applications designed for flexibility,
availability and remote access.

</p>


</div>




<div className={styles.techCard}>


<FontAwesomeIcon icon={faShieldHalved}/>


<h3>

Software Security

</h3>


<p>

Security-focused development practices to protect
your systems and valuable business information.

</p>


</div>



</div>


</div>


</section>






{/* ================= WHY CHOOSE US ================= */}



<section className={styles.whyChoose}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Why Inter-Link Tech

</span>



<h2>

Your Trusted Software Development Partner

</h2>



<p>

We create technology solutions that are aligned
with your business objectives, helping you improve
operations and achieve sustainable growth.

</p>


</div>




<div className={styles.chooseGrid}>


<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>


<h3>

Innovative Solutions

</h3>


<p>

We design software that solves real problems and
creates opportunities for business improvement.

</p>


</div>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faClock}/>


<h3>

Reliable Delivery

</h3>


<p>

Our structured development approach ensures
projects are delivered professionally and efficiently.

</p>


</div>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faUsers}/>


<h3>

Expert Team

</h3>


<p>

Our developers combine technical knowledge,
creativity and business understanding.

</p>


</div>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>


<h3>

Long-Term Support

</h3>


<p>

We continue supporting your software after launch
with maintenance and improvements.

</p>


</div>


</div>


</div>


</section>






{/* ================= CTA ================= */}



<section className={styles.cta}>


<div className={styles.container}>


<h2>

Ready To Build Custom Software For Your Business?

</h2>



<p>

Whether you need a business management system,
customer platform, automation solution or enterprise
application, Inter-Link Tech can transform your idea
into a powerful digital product.

</p>



<div className={styles.ctaButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>

Discuss Your Project

</Link>



<Link

href="/services"

className={styles.secondaryBtn}

>

View All Services

</Link>


</div>


</div>


</section>







{/* ================= FAQ ================= */}



<section className={styles.faq}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Frequently Asked Questions

</span>



<h2>

Custom Software Development FAQs

</h2>


</div>




<div className={styles.faqGrid}>


<div className={styles.faqCard}>


<h3>

Why choose custom software?

</h3>


<p>

Custom software is built around your exact
business needs, allowing better efficiency,
automation and scalability.

</p>


</div>




<div className={styles.faqCard}>


<h3>

How long does software development take?

</h3>


<p>

Project timelines depend on complexity,
features and requirements. We provide a clear
development roadmap before starting.

</p>


</div>




<div className={styles.faqCard}>


<h3>

Can you upgrade existing software?

</h3>


<p>

Yes. We improve, redesign and modernize
existing software systems to meet current
business requirements.

</p>


</div>




<div className={styles.faqCard}>


<h3>

Do you provide ongoing support?

</h3>


<p>

Yes. We provide maintenance, updates,
security improvements and technical support.

</p>


</div>



</div>


</div>


</section>







{/* ================= RELATED SERVICES ================= */}



<section className={styles.relatedServices}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

More Solutions

</span>



<h2>

Related Services

</h2>


</div>




<div className={styles.relatedGrid}>


<Link

href="/services/website-development"

className={styles.relatedCard}

>


<h3>

Website Development

</h3>


<p>

Professional websites designed to attract
customers and grow your brand online.

</p>


</Link>




<Link

href="/services/mobile-app-development"

className={styles.relatedCard}

>


<h3>

Mobile App Development

</h3>


<p>

Build powerful Android and iOS applications
for your customers.

</p>


</Link>




<Link

href="/services/ai-automation"

className={styles.relatedCard}

>


<h3>

AI Automation

</h3>


<p>

Automate business processes with intelligent
technology solutions.

</p>


</Link>


</div>


</div>


</section>



</main>


);

}
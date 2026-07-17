import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

faChartLine,

faUsersGear,

faBoxesStacked,

faFileInvoiceDollar,

faCalendarCheck,

faDatabase,

faShieldHalved,

faGears,

faBuilding,

faGraduationCap,

faHospital,

faStore,

faChurch,

faTruck,

faCircleCheck,

faRocket,

faHeadset

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"Business Management Software Uganda | Custom Business Systems | Inter-Link Tech",





description:

"Inter-Link Tech develops business management software in Uganda including ERP systems, inventory management, CRM solutions, school management systems and custom business applications.",





keywords:[

"Business Management Software Uganda",

"ERP Software Kampala",

"Custom Business Systems",

"Inventory Management Software",

"CRM Software Uganda",

"Business Automation Solutions"

]



};









const solutions=[



{


icon:faUsersGear,


title:

"Customer Management Systems",


description:

"Manage customer information, communication and relationships with powerful CRM solutions."

},





{


icon:faBoxesStacked,


title:

"Inventory Management",


description:

"Track stock levels, products and supplies with accurate inventory management systems."

},





{


icon:faFileInvoiceDollar,


title:

"Financial Management Systems",


description:

"Monitor payments, invoices, expenses and financial operations efficiently."

},





{


icon:faCalendarCheck,


title:

"Business Scheduling",


description:

"Organize appointments, tasks and daily operations using smart management tools."

},





{


icon:faDatabase,


title:

"Data Management Solutions",


description:

"Store, organize and analyze important business information securely."

},





{


icon:faGears,


title:

"Custom Business Software",


description:

"Build software solutions designed around your unique business processes."

}



];









const benefits=[


"Improved business efficiency",

"Automated daily operations",

"Better decision making",

"Centralized business information",

"Reduced operational costs",

"Real-time reporting",

"Improved customer management",

"Secure business data",

"Better team collaboration",

"Scalable business systems"



];









export default function BusinessManagementPage(){



return(



<main className={styles.page}>



{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>





<div className={styles.heroContent}>




<p className={styles.badge}>

Business Management Software

</p>







<h1>


Smart Software Solutions For Growing Businesses


<span>

Automate, Manage And Scale Your Operations

</span>


</h1>







<p className={styles.heroText}>


Inter-Link Tech creates custom business
management software that helps organizations
automate processes, manage resources and improve
productivity.


</p>







<p className={styles.heroText}>


From small businesses to large organizations,
we develop systems that simplify operations and
support business growth.


</p>







<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Build Your Software

</Link>







<Link

href="/services"

className={styles.secondaryBtn}

>


Explore Services

</Link>



</div>



</div>









<div className={styles.heroCard}>


<h3>

Business Software Benefits

</h3>







<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Process Automation

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Real-Time Reports

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Secure Data Management

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Better Productivity

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Business Growth Support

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

Business Automation

</span>







<h2>

Transform Your Business With Smart Software

</h2>







<p>


Modern businesses need efficient systems to
manage operations, customers, employees and
important data.


</p>







<p>


Our business management software solutions help
organizations reduce manual work, improve
accuracy and make better decisions.


</p>



</div>


</div>


</section>









{/* ================= SOFTWARE SOLUTIONS ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Software Solutions

</span>







<h2>

Complete Business Management Systems

</h2>







<p>


We develop customized software solutions that
match your business workflow and objectives.


</p>



</div>









<div className={styles.grid}>


{solutions.map((item,index)=>(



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









{/* ================= WHY SOFTWARE ================= */}





<section className={styles.whySoftware}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Why Business Software

</span>







<h2>

Build Better Systems For Your Business

</h2>







<p>


The right software helps businesses save time,
reduce errors and improve productivity.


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









<div className={styles.featureGrid}>





<div className={styles.featureCard}>


<FontAwesomeIcon icon={faChartLine}/>







<h3>

Business Analytics

</h3>







<p>


Get useful insights through reports and data
analysis.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Secure Systems

</h3>







<p>


Protect business information with reliable
security solutions.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faGears}/>







<h3>

Process Automation

</h3>







<p>


Automate repetitive tasks and improve workflow
efficiency.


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

Industries We Serve

</span>







<h2>

Software Solutions For Every Organization

</h2>







<p>


We build management systems for different
industries and business requirements.


</p>



</div>









<div className={styles.industryGrid}>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>







<h3>

Companies

</h3>







<p>


Manage employees, customers, finance and daily
business operations.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>







<h3>

Schools

</h3>







<p>


School management systems for students, fees and
administration.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>







<h3>

Healthcare

</h3>







<p>


Manage patient records, appointments and
healthcare operations.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faStore}/>







<h3>

Retail Businesses

</h3>







<p>


Control inventory, sales and customer
management.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faTruck}/>







<h3>

Transport & Logistics

</h3>







<p>


Manage fleets, deliveries and business processes.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faChurch}/>







<h3>

Churches & NGOs

</h3>







<p>


Organize members, donations and organizational
activities.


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

Our Development Process

</span>







<h2>

How We Build Business Software

</h2>







<p>


We create customized software through a structured
development process that ensures quality and
business value.


</p>



</div>









<div className={styles.timeline}>





<div className={styles.step}>


<span>

01

</span>







<h3>

Business Analysis

</h3>







<p>


We study your operations and identify areas where
software can improve efficiency.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>







<h3>

System Planning

</h3>







<p>


We design the software structure, features and
user experience.


</p>



</div>








<div className={styles.step}>


<span>

03

</span>







<h3>

Software Development

</h3>







<p>


Our developers build secure and scalable software
solutions.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>







<h3>

Testing & Quality Check

</h3>







<p>


We test the system to ensure reliability,
performance and security.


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


We launch your software and configure everything
for your team.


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


We provide ongoing maintenance and improvements
as your business grows.


</p>



</div>





</div>


</div>


</section>









{/* ================= TECHNOLOGY ================= */}





<section className={styles.technologies}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Software Technology

</span>







<h2>

Modern Technology For Business Growth

</h2>







<p>


We use modern development technologies to create
fast, secure and scalable business systems.


</p>



</div>









<div className={styles.techGrid}>





<div className={styles.techCard}>


<FontAwesomeIcon icon={faDatabase}/>







<h3>

Database Systems

</h3>







<p>


Secure and organized data storage for business
information.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faUsersGear}/>







<h3>

User Management

</h3>







<p>


Control employee access and manage different
system users.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faChartLine}/>







<h3>

Reporting Tools

</h3>







<p>


Generate reports that help businesses make
smarter decisions.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Data Security

</h3>







<p>


Protect your business information with secure
software architecture.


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

Your Partner For Business Software Solutions

</h2>







<p>


We create software that helps organizations
operate smarter and grow faster.


</p>



</div>









<div className={styles.chooseGrid}>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faGears}/>







<h3>

Custom Solutions

</h3>







<p>


Every system is designed according to your
specific business needs.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Secure Development

</h3>







<p>


We build reliable systems with security as a
priority.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Scalable Software

</h3>







<p>


Our solutions grow together with your business.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>







<h3>

Continuous Support

</h3>







<p>


We provide updates, maintenance and technical
assistance.


</p>



</div>





</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Ready To Automate Your Business?

</h2>







<p>


Get a custom business management system designed
to improve efficiency and productivity.


</p>







<div className={styles.ctaButtons}>




<Link

href="/contact"

className={styles.primaryBtn}

>


Build Your Software

</Link>







<Link

href="/services"

className={styles.secondaryBtn}

>


View Services

</Link>




</div>



</div>


</section>









{/* ================= FAQ ================= */}





<section className={styles.faq}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

FAQs

</span>







<h2>

Business Software Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

What is business management software?

</h3>







<p>


It is software that helps organizations manage
operations, customers, employees and data.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can you build custom software?

</h3>







<p>


Yes. We create software based on your unique
business requirements.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Which businesses need management software?

</h3>







<p>


Companies, schools, hospitals, NGOs and many
organizations can benefit from custom systems.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you provide software support?

</h3>







<p>


Yes. We provide maintenance, updates and
technical support.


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

Related Services

</span>







<h2>

Explore More Solutions

</h2>



</div>









<div className={styles.relatedGrid}>





<Link

href="/services/custom-software-development"

className={styles.relatedCard}

>


<h3>

Custom Software Development

</h3>







<p>


Build powerful software solutions for your
organization.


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


Automate business processes using intelligent
technology.


</p>



</Link>








<Link

href="/services/cloud-hosting"

className={styles.relatedCard}

>


<h3>

Cloud Hosting

</h3>







<p>


Host your systems on secure cloud infrastructure.


</p>



</Link>





</div>


</div>


</section>


</main>


);


}

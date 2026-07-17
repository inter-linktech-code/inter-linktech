import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

faCloud,

faServer,

faDatabase,

faShieldHalved,

faGaugeHigh,

faArrowsSpin,

faGlobe,

faLock,

faBuilding,

faGraduationCap,

faHospital,

faChurch,

faStore,

faCircleCheck,

faRocket,

faHeadset,

faChartLine

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"Cloud Hosting Services Uganda | Secure Business Hosting Solutions | Inter-Link Tech",





description:

"Inter-Link Tech provides secure cloud hosting services in Uganda including business hosting, website hosting, cloud infrastructure, data protection and scalable digital solutions.",





keywords:[

"Cloud Hosting Uganda",

"Website Hosting Kampala",

"Business Cloud Solutions",

"Secure Hosting Services",

"Cloud Infrastructure Uganda"

]



};









const hostingServices=[



{


icon:faCloud,


title:

"Cloud Hosting Solutions",


description:

"We provide reliable cloud hosting services that keep your websites and applications available anytime."

},





{


icon:faServer,


title:

"Business Hosting",


description:

"Powerful hosting solutions designed for companies, organizations and growing businesses."

},





{


icon:faDatabase,


title:

"Cloud Data Management",


description:

"We help businesses store, manage and protect important digital information."

},





{


icon:faShieldHalved,


title:

"Secure Hosting",


description:

"Advanced security measures help protect your websites, applications and business data."

},





{


icon:faGaugeHigh,


title:

"High Performance Hosting",


description:

"Fast and optimized cloud environments for better website and application performance."

},





{


icon:faArrowsSpin,


title:

"Cloud Migration",


description:

"We help businesses move their systems to modern cloud platforms safely."

}



];









const hostingBenefits=[


"Reliable website availability",

"Faster loading speeds",

"Secure data storage",

"Scalable business solutions",

"Reduced infrastructure costs",

"Better system performance",

"Automatic backups",

"Improved business continuity",

"Remote accessibility",

"Future-ready technology"



];









export default function CloudHostingPage(){



return(



<main className={styles.page}>


{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>




<div className={styles.heroContent}>




<p className={styles.badge}>

Cloud Hosting

</p>







<h1>


Reliable Cloud Hosting For Modern Businesses


<span>

Secure, Fast And Scalable Digital Infrastructure

</span>


</h1>







<p className={styles.heroText}>


Inter-Link Tech provides professional cloud
hosting solutions that help businesses keep their
websites, applications and data secure and
accessible.


</p>







<p className={styles.heroText}>


Our cloud solutions are designed for companies,
schools, organizations and individuals that need
reliable digital infrastructure.


</p>







<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Get Cloud Hosting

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

Why Cloud Hosting?

</h3>







<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Reliable Performance

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Secure Infrastructure

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Business Scalability

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Data Protection

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

24/7 Accessibility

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

Cloud Infrastructure

</span>







<h2>

Powering Businesses With Reliable Cloud Technology

</h2>







<p>


Modern businesses need fast, secure and flexible
digital infrastructure to operate successfully.


</p>







<p>


Inter-Link Tech provides cloud hosting solutions
that improve performance, security and business
continuity.


</p>



</div>


</div>


</section>









{/* ================= HOSTING SERVICES ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Cloud Hosting Solutions

</span>







<h2>

Reliable Hosting Built For Growth

</h2>







<p>


We provide scalable cloud services designed to
support websites, applications and business
systems.


</p>



</div>









<div className={styles.grid}>


{hostingServices.map((item,index)=>(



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









{/* ================= WHY CLOUD HOSTING ================= */}





<section className={styles.whyCloud}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Cloud Advantages

</span>







<h2>

Why Businesses Choose Cloud Hosting

</h2>







<p>


Cloud technology helps organizations improve
performance, security and flexibility.


</p>



</div>









<div className={styles.benefitsGrid}>


{hostingBenefits.map((item,index)=>(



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


<FontAwesomeIcon icon={faGaugeHigh}/>







<h3>

High Performance

</h3>







<p>


Fast cloud infrastructure improves website and
application performance.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Enhanced Security

</h3>







<p>


Protect your digital assets with secure cloud
hosting environments.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faArrowsSpin}/>







<h3>

Easy Scalability

</h3>







<p>


Increase resources as your business grows without
major infrastructure changes.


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

Cloud Hosting For Every Industry

</span>







<h2>

Digital Infrastructure For Organizations

</h2>







<p>


We provide cloud hosting solutions for different
industries and business needs.


</p>



</div>









<div className={styles.industryGrid}>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>







<h3>

Companies

</h3>







<p>


Host business websites, systems and applications
securely.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>







<h3>

Schools

</h3>







<p>


Support online learning platforms and school
management systems.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>







<h3>

Healthcare

</h3>







<p>


Secure healthcare applications and digital
records.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faChurch}/>







<h3>

Churches & NGOs

</h3>







<p>


Maintain reliable communication and information
systems.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faStore}/>







<h3>

Online Businesses

</h3>







<p>


Host e-commerce platforms and customer services.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGlobe}/>







<h3>

Web Platforms

</h3>







<p>


Reliable hosting for modern online applications.


</p>



</div>





</div>



</div>


</section>



{/* ================= CLOUD PROCESS ================= */}



<section className={styles.process}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Cloud Hosting Process

</span>







<h2>

How We Deploy Cloud Solutions

</h2>







<p>


We follow a professional process to ensure your
cloud environment is secure, reliable and
optimized.


</p>



</div>









<div className={styles.timeline}>





<div className={styles.step}>


<span>

01

</span>







<h3>

Requirements Analysis

</h3>







<p>


We understand your business needs and recommend
the right cloud solution.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>







<h3>

Cloud Setup

</h3>







<p>


We configure hosting infrastructure based on your
website or application requirements.


</p>



</div>








<div className={styles.step}>


<span>

03

</span>







<h3>

Data Migration

</h3>







<p>


We safely move websites, applications and data to
the cloud environment.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>







<h3>

Security Configuration

</h3>







<p>


We apply security measures to protect your cloud
systems and information.


</p>



</div>








<div className={styles.step}>


<span>

05

</span>







<h3>

Testing & Optimization

</h3>







<p>


We test performance and optimize your cloud
environment.


</p>



</div>








<div className={styles.step}>


<span>

06

</span>







<h3>

Monitoring & Support

</h3>







<p>


We provide ongoing support to keep your systems
running smoothly.


</p>



</div>





</div>


</div>


</section>









{/* ================= CLOUD TECHNOLOGY ================= */}





<section className={styles.technologies}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Cloud Technology

</span>







<h2>

Modern Hosting Infrastructure

</h2>







<p>


We use reliable cloud technologies to deliver
secure and high-performance hosting solutions.


</p>



</div>









<div className={styles.techGrid}>





<div className={styles.techCard}>


<FontAwesomeIcon icon={faCloud}/>







<h3>

Cloud Platforms

</h3>







<p>


Flexible cloud environments designed for business
growth.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faServer}/>







<h3>

Virtual Servers

</h3>







<p>


Reliable server resources for websites and
applications.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faDatabase}/>







<h3>

Cloud Storage

</h3>







<p>


Secure storage solutions for important business
data.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faLock}/>







<h3>

Cloud Security

</h3>







<p>


Protection systems that keep your digital assets
safe.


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

Your Trusted Cloud Hosting Partner

</h2>







<p>


We provide reliable cloud solutions designed for
performance, security and business success.


</p>



</div>









<div className={styles.chooseGrid}>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faCloud}/>







<h3>

Reliable Cloud Solutions

</h3>







<p>


We deliver stable hosting environments for modern
businesses.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Secure Infrastructure

</h3>







<p>


Your websites and data are protected with modern
security practices.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Performance Focus

</h3>







<p>


We optimize cloud environments for speed and
efficiency.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>







<h3>

Technical Support

</h3>







<p>


We provide ongoing assistance whenever you need
help.


</p>



</div>




</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Move Your Business To The Cloud

</h2>







<p>


Get secure, scalable and reliable cloud hosting
solutions from Inter-Link Tech.


</p>







<div className={styles.ctaButtons}>




<Link

href="/contact"

className={styles.primaryBtn}

>


Get Cloud Hosting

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

FAQs

</span>







<h2>

Cloud Hosting Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

What is cloud hosting?

</h3>







<p>


Cloud hosting uses connected servers to provide
fast, flexible and reliable digital services.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Why should businesses use cloud hosting?

</h3>







<p>


It improves performance, security, scalability and
business continuity.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can you migrate existing websites?

</h3>







<p>


Yes. We help businesses move websites and
applications safely to the cloud.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you provide hosting support?

</h3>







<p>


Yes. We provide continuous technical support and
maintenance.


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

More Digital Solutions

</h2>



</div>









<div className={styles.relatedGrid}>





<Link

href="/services/cyber-security"

className={styles.relatedCard}

>


<h3>

Cyber Security

</h3>







<p>


Protect your systems and digital information.


</p>



</Link>








<Link

href="/services/custom-software-development"

className={styles.relatedCard}

>


<h3>

Custom Software Development

</h3>







<p>


Build software solutions for your business.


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


Improve efficiency with intelligent automation.


</p>



</Link>





</div>


</div>


</section>







</main>


);


}
import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

faShieldHalved,

faLock,

faUserShield,

faNetworkWired,

faBug,

faServer,

faFingerprint,

faBuilding,

faGraduationCap,

faHospital,

faChurch,

faStore,

faDatabase,

faCircleCheck,

faRocket,

faHeadset,

faChartLine

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"Cyber Security Services Uganda | IT Security Solutions | Inter-Link Tech",





description:

"Inter-Link Tech provides cyber security services in Uganda including data protection, network security, vulnerability assessment and business security solutions.",





keywords:[

"Cyber Security Uganda",

"IT Security Company Kampala",

"Network Security Uganda",

"Data Protection Services",

"Cyber Security Solutions"

]



};









const securityServices=[



{


icon:faShieldHalved,


title:

"Cyber Security Solutions",


description:

"We protect businesses from digital threats through modern security strategies and technologies."

},





{


icon:faLock,


title:

"Data Protection",


description:

"We secure sensitive business information and prevent unauthorized access."

},





{


icon:faNetworkWired,


title:

"Network Security",


description:

"We protect business networks against attacks, vulnerabilities and cyber threats."

},





{


icon:faBug,


title:

"Threat Detection",


description:

"We identify security risks and respond to potential cyber threats."

},





{


icon:faFingerprint,


title:

"Identity Protection",


description:

"We help businesses secure user access and digital identities."

},





{


icon:faServer,


title:

"System Security",


description:

"We improve the security of servers, applications and business systems."

}



];









const securityBenefits=[


"Protect business data",

"Prevent cyber attacks",

"Secure customer information",

"Improve system reliability",

"Reduce security risks",

"Protect digital assets",

"Maintain business continuity",

"Build customer trust",

"Secure online operations",

"Stay ahead of threats"



];









export default function CyberSecurityPage(){



return(



<main className={styles.page}>


{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>




<div className={styles.heroContent}>




<p className={styles.badge}>

Cyber Security

</p>







<h1>


Protect Your Business In The Digital World


<span>

Advanced Security For Modern Organizations

</span>


</h1>







<p className={styles.heroText}>


Inter-Link Tech provides professional cyber
security solutions that protect businesses,
systems and sensitive information from digital
threats.


</p>







<p className={styles.heroText}>


We help organizations build secure digital
environments through security assessment,
protection strategies and modern technologies.


</p>







<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Secure Your Business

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

Why Cyber Security?

</h3>







<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Data Protection

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Threat Prevention

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Secure Systems

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Risk Management

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Business Protection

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

Digital Protection

</span>







<h2>

Keeping Your Business Safe From Cyber Threats

</h2>







<p>


Cyber threats continue to increase as businesses
depend more on digital systems, online platforms
and connected technologies.


</p>







<p>


Inter-Link Tech provides reliable cyber security
solutions that help organizations protect their
information, systems and customers.


</p>



</div>


</div>


</section>









{/* ================= SECURITY SERVICES ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Cyber Security Solutions

</span>







<h2>

Advanced Protection For Your Digital Assets

</h2>







<p>


We provide security solutions designed to protect
businesses from modern digital risks.


</p>



</div>









<div className={styles.grid}>


{securityServices.map((item,index)=>(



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









{/* ================= WHY CYBER SECURITY ================= */}





<section className={styles.whySecurity}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Security Importance

</span>







<h2>

Why Cyber Security Is Important

</h2>







<p>


Strong security helps businesses protect data,
maintain trust and continue operations safely.


</p>



</div>









<div className={styles.benefitsGrid}>


{securityBenefits.map((item,index)=>(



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


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Data Security

</h3>







<p>


Protect important business and customer
information from unauthorized access.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faBug}/>







<h3>

Threat Protection

</h3>







<p>


Detect and prevent cyber attacks before they
affect your business.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faChartLine}/>







<h3>

Security Monitoring

</h3>







<p>


Monitor systems and identify possible security
risks early.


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

Cyber Security For Every Industry

</span>







<h2>

Protecting Organizations Of All Sizes

</h2>







<p>


Our security solutions support different
industries with unique digital challenges.


</p>



</div>









<div className={styles.industryGrid}>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>







<h3>

Companies

</h3>







<p>


Secure business systems, networks and important
company information.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>







<h3>

Schools

</h3>







<p>


Protect student records, communication systems
and school platforms.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>







<h3>

Healthcare

</h3>







<p>


Protect patient information and healthcare
systems.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faChurch}/>







<h3>

Churches & NGOs

</h3>







<p>


Secure organizational data and digital
communication.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faStore}/>







<h3>

Retail Businesses

</h3>







<p>


Protect online transactions and customer data.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faServer}/>







<h3>

Technology Companies

</h3>







<p>


Improve application, server and infrastructure
security.


</p>



</div>





</div>



</div>


</section>



{/* ================= SECURITY PROCESS ================= */}



<section className={styles.process}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Security Process

</span>







<h2>

How We Protect Your Business

</h2>







<p>


We follow a structured security approach to
identify risks, protect systems and maintain
strong digital defenses.


</p>



</div>









<div className={styles.timeline}>





<div className={styles.step}>


<span>

01

</span>







<h3>

Security Assessment

</h3>







<p>


We analyze your systems and identify possible
security weaknesses.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>







<h3>

Risk Analysis

</h3>







<p>


We evaluate threats and create strategies to
reduce security risks.


</p>



</div>








<div className={styles.step}>


<span>

03

</span>







<h3>

Security Implementation

</h3>







<p>


We install and configure security solutions to
protect your digital environment.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>







<h3>

Monitoring & Protection

</h3>







<p>


We monitor systems and respond to possible
security threats.


</p>



</div>








<div className={styles.step}>


<span>

05

</span>







<h3>

Testing & Improvement

</h3>







<p>


We continuously improve security systems as new
threats appear.


</p>



</div>








<div className={styles.step}>


<span>

06

</span>







<h3>

Support & Maintenance

</h3>







<p>


We provide ongoing support to keep your systems
secure.


</p>



</div>





</div>


</div>


</section>









{/* ================= SECURITY TECHNOLOGY ================= */}





<section className={styles.technologies}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Security Technologies

</span>







<h2>

Modern Protection Systems

</h2>







<p>


We use advanced security technologies to protect
businesses against evolving cyber threats.


</p>



</div>









<div className={styles.techGrid}>





<div className={styles.techCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Firewall Protection

</h3>







<p>


Control network access and prevent unauthorized
connections.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faFingerprint}/>







<h3>

Identity Security

</h3>







<p>


Protect user accounts through secure
authentication systems.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faDatabase}/>







<h3>

Data Security

</h3>







<p>


Secure business information through modern data
protection methods.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faNetworkWired}/>







<h3>

Network Protection

</h3>







<p>


Secure connected systems and business networks.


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

Your Trusted Cyber Security Partner

</h2>







<p>


We combine technology expertise and security
knowledge to protect your digital future.


</p>



</div>









<div className={styles.chooseGrid}>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Security Expertise

</h3>







<p>


We provide reliable protection solutions for
modern businesses.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Modern Technology

</h3>







<p>


We use current security approaches to defend
against new threats.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faLock}/>







<h3>

Reliable Protection

</h3>







<p>


We help businesses maintain secure and stable
digital operations.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>







<h3>

Continuous Support

</h3>







<p>


We provide ongoing assistance and security
improvements.


</p>



</div>




</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Secure Your Business Today

</h2>







<p>


Protect your systems, data and customers with
professional cyber security solutions from
Inter-Link Tech.


</p>







<div className={styles.ctaButtons}>




<Link

href="/contact"

className={styles.primaryBtn}

>


Get Security Assessment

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

Cyber Security Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

Why does my business need cyber security?

</h3>







<p>


Cyber security protects your business data,
systems and customers from online threats.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can small businesses use cyber security?

</h3>







<p>


Yes. Every business needs protection regardless
of size.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you secure websites and applications?

</h3>







<p>


Yes. We help protect digital platforms,
applications and systems.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you provide ongoing security support?

</h3>







<p>


Yes. We provide continuous monitoring and
security improvements.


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

More Technology Solutions

</h2>



</div>









<div className={styles.relatedGrid}>





<Link

href="/services/ai-automation"

className={styles.relatedCard}

>


<h3>

AI Automation

</h3>







<p>


Build smarter and more efficient business
systems.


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


Create secure software designed for your needs.


</p>



</Link>








<Link

href="/services/seo-google-optimization"

className={styles.relatedCard}

>


<h3>

SEO & Google Optimization

</h3>







<p>


Grow your online visibility and digital presence.


</p>



</Link>





</div>


</div>


</section>







</main>


);


}
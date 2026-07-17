import Link from "next/link";
import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faHeadset,
faServer,
faLaptop,
faShieldHalved,
faNetworkWired,
faBug,
faGear,
faCloud,
faDatabase,
faBuilding,
faGraduationCap,
faHospital,
faStore,
faCircleCheck,
faRocket,
faClock

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"IT Support & Maintenance Services Uganda | Inter-Link Tech",





description:

"Inter-Link Tech provides professional IT support, system maintenance, network management, cybersecurity support and technology consulting services in Uganda.",





keywords:[


"IT Support Uganda",

"Computer Maintenance Kampala",

"Managed IT Services Uganda",

"Network Support",

"Technology Consulting"


]


};









const supportServices=[



{


icon:faLaptop,


title:"Computer & Hardware Support",


description:

"Reliable troubleshooting, repairs and maintenance for computers, devices and business hardware."

},





{


icon:faServer,


title:"Server Management",


description:

"Professional server setup, monitoring and maintenance to keep your systems running efficiently."

},





{


icon:faNetworkWired,


title:"Network Support",


description:

"Secure network installation, configuration and monitoring for businesses and organizations."

},





{


icon:faShieldHalved,


title:"IT Security Support",


description:

"Protection of systems through security monitoring, updates and best practices."

},





{


icon:faCloud,


title:"Cloud Support",


description:

"Cloud setup, management and technical assistance for modern business operations."

},





{


icon:faBug,


title:"Troubleshooting & Maintenance",


description:

"Fast diagnosis and resolution of technical problems affecting your operations."

}



];









const benefits=[


"Reduced system downtime",

"Reliable technical assistance",

"Improved business productivity",

"Better system security",

"Professional technology guidance",

"Regular maintenance",

"Faster problem solving",

"Stable IT infrastructure",

"Cost-effective support",

"Business continuity"



];









const industries=[



{

icon:faBuilding,

title:"Businesses",

description:

"Complete IT support solutions helping companies operate efficiently."

},





{

icon:faGraduationCap,

title:"Schools",

description:

"Technology support for learning systems, networks and school operations."

},





{

icon:faHospital,

title:"Healthcare",

description:

"Reliable IT support for healthcare systems and digital operations."

},





{

icon:faStore,

title:"Retail & E-Commerce",

description:

"Maintain reliable systems for online and physical business operations."

}



];









export default function ITSupportPage(){



return(



<main className={styles.page}>



{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>


<div className={styles.heroContent}>





<p className={styles.badge}>

IT Support & Maintenance

</p>







<h1>


Keeping Your Technology Running Smoothly


<span>

Reliable Support. Better Performance.

</span>


</h1>







<p className={styles.heroText}>


Inter-Link Tech provides professional IT
support and maintenance services that help
businesses maintain reliable, secure and
efficient technology systems.


</p>







<p className={styles.heroText}>


From computer support and network management
to system monitoring and troubleshooting, we
help organizations focus on growth while we
handle their technology needs.


</p>







<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Get IT Support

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

Why IT Support?

</h3>







<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Fast Technical Support

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

System Maintenance

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Security Protection

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Reliable Infrastructure

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Business Continuity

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

Professional IT Solutions

</span>







<h2>

Technology Support That Keeps Businesses Moving

</h2>







<p>


Reliable technology is essential for every
modern organization. Our IT support services
help businesses maintain stable systems,
reduce downtime and improve productivity.


</p>







<p>


We provide proactive maintenance, technical
assistance and infrastructure management to
ensure your technology works when you need it
most.


</p>



</div>


</div>


</section>









{/* ================= SUPPORT SERVICES ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our IT Support Services

</span>







<h2>

Complete Technology Assistance

</h2>







<p>


From daily technical problems to complete IT
infrastructure management, we provide solutions
designed around your business needs.


</p>



</div>









<div className={styles.grid}>


{supportServices.map((item,index)=>(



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









{/* ================= WHY IT SUPPORT ================= */}





<section className={styles.whySupport}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Why IT Support Matters

</span>







<h2>

Building Reliable Technology Systems

</h2>







<p>


Professional IT support helps organizations
avoid disruptions and get maximum value from
their technology investments.


</p>



</div>









<div className={styles.featureGrid}>





<div className={styles.featureCard}>


<FontAwesomeIcon icon={faClock}/>







<h3>

Reduce Downtime

</h3>







<p>


Quick response and proactive maintenance keep
your systems available.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Improve Security

</h3>







<p>


Protect your business systems through updates,
monitoring and security practices.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Increase Productivity

</h3>







<p>


Allow your team to focus while technology
challenges are handled professionally.


</p>



</div>





</div>


</div>


</section>









{/* ================= BENEFITS ================= */}





<section className={styles.benefits}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

IT Support Benefits

</span>







<h2>

Advantages Of Professional Support

</h2>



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

Technology Support Across Different Sectors

</h2>







<p>


We provide IT support solutions for
organizations of all sizes across different
industries.


</p>



</div>









<div className={styles.industryGrid}>


{industries.map((item,index)=>(



<div

key={index}

className={styles.industryCard}

>



<FontAwesomeIcon icon={item.icon}/>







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



{/* ================= SUPPORT PROCESS ================= */}



<section className={styles.process}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our IT Support Process

</span>







<h2>

How We Manage Your Technology

</h2>







<p>


We follow a structured approach to identify
issues, improve systems and maintain reliable
technology environments.


</p>



</div>









<div className={styles.timeline}>





<div className={styles.step}>


<span>

01

</span>







<h3>

Assessment

</h3>







<p>


We review your existing systems, challenges and
technology requirements.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>







<h3>

Planning

</h3>







<p>


We create a support strategy that matches your
business operations.


</p>



</div>








<div className={styles.step}>


<span>

03

</span>







<h3>

Implementation

</h3>







<p>


We fix problems, improve systems and configure
technology solutions.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>







<h3>

Monitoring

</h3>







<p>


We monitor performance and identify possible
issues early.


</p>



</div>








<div className={styles.step}>


<span>

05

</span>







<h3>

Continuous Support

</h3>







<p>


We provide ongoing assistance to keep your
technology reliable.


</p>



</div>





</div>


</div>


</section>









{/* ================= TECHNOLOGIES ================= */}





<section className={styles.technologies}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Technology Management

</span>







<h2>

Supporting Modern IT Environments

</h2>







<p>


We support different technology systems used by
modern organizations.


</p>



</div>









<div className={styles.techGrid}>





<div className={styles.techCard}>


<FontAwesomeIcon icon={faServer}/>







<h3>

Servers & Infrastructure

</h3>







<p>


Management and maintenance of business servers
and IT infrastructure.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faNetworkWired}/>







<h3>

Networks

</h3>







<p>


Reliable network setup, monitoring and
troubleshooting.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faCloud}/>







<h3>

Cloud Systems

</h3>







<p>


Support for cloud platforms and online business
systems.


</p>



</div>





</div>


</div>


</section>









{/* ================= SECURITY ================= */}





<section className={styles.security}>


<div className={styles.container}>


<div className={styles.securityBox}>


<FontAwesomeIcon icon={faShieldHalved}/>







<div>


<h2>

Secure And Reliable IT Systems

</h2>







<p>


We help protect your technology environment
through regular updates, security practices,
monitoring and professional maintenance.


</p>


</div>


</div>


</div>


</section>









{/* ================= WHY CHOOSE ================= */}





<section className={styles.whyChoose}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Why Inter-Link Tech

</span>







<h2>

Your Reliable IT Partner

</h2>







<p>


We provide dependable technology support that
helps organizations operate efficiently and
securely.


</p>



</div>









<div className={styles.chooseGrid}>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>







<h3>

Expert Support

</h3>







<p>


Professional assistance from experienced
technology specialists.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faGear}/>







<h3>

Proactive Maintenance

</h3>







<p>


We prevent problems before they affect your
business.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Business Growth

</h3>







<p>


Technology solutions designed to support your
future expansion.


</p>



</div>





</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Need Professional IT Support?

</h2>







<p>


Keep your systems secure, reliable and
efficient with Inter-Link Tech IT support
solutions.


</p>







<div className={styles.ctaButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Request Support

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

IT Support Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

What IT support services do you provide?

</h3>







<p>


We provide computer support, network
maintenance, server management, security and
technology consulting.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you support businesses remotely?

</h3>







<p>


Yes. We provide both remote and on-site IT
support solutions.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can you maintain existing systems?

</h3>







<p>


Yes. We support existing infrastructure and
improve system performance.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Why outsource IT support?

</h3>







<p>


Outsourcing gives businesses access to
professional expertise while reducing costs.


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

href="/services/cyber-security"

className={styles.relatedCard}

>


<h3>

Cyber Security

</h3>







<p>


Protect your systems and business information.


</p>



</Link>








<Link

href="/services/cloud-solutions"

className={styles.relatedCard}

>


<h3>

Cloud Solutions

</h3>







<p>


Secure cloud infrastructure and hosting.


</p>



</Link>








<Link

href="/services/software-development"

className={styles.relatedCard}

>


<h3>

Software Development

</h3>







<p>


Custom software built around your needs.


</p>



</Link>





</div>


</div>


</section>







</main>


);


}
import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

faCode,
faLaptopCode,
faMagnifyingGlassChart,
faCartShopping,
faMobileScreenButton,
faRobot,
faShieldHalved,
faPalette,
faBullhorn,
faPaintBrush,
faDatabase,
faCloud,
faHeadset,
faChartLine,
faServer,
faBuilding,
faGraduationCap,
faChurch,
faHospital,
faGlobe,
faArrowRight,
faCircleCheck

} from "@fortawesome/free-solid-svg-icons";

export const metadata = {

title:
"IT Services Company Uganda | Website Design, Software & Digital Solutions | Inter-Link Tech",
description:
"Inter-Link Tech provides professional website design, software development, mobile apps, SEO, AI automation, cybersecurity, cloud solutions and IT services in Kampala Uganda and East Africa.",

keywords:[
"Website Design Uganda",
"Software Development Uganda",
"IT Company Kampala",
"Digital Solutions Uganda",
"SEO Services Uganda",
"AI Automation Uganda",
"Cyber Security Uganda"

]

};

const services=[

{

title:"Website Design & Development",
icon:faCode,
link:"/services/website-design",
description:
"Professional responsive websites designed to increase online visibility, attract customers and grow businesses."

},


{

title:"Custom Software Development",
icon:faLaptopCode,
link:"/services/software-development",
description:
"Business software applications and digital platforms built around your organization's needs."

},

{

title:"SEO & Google Optimization",
icon:faMagnifyingGlassChart,
link:"/services/seo",
description:
"SEO strategies that improve Google rankings, website traffic and customer discovery."

},


{

title:"E-Commerce Development",
icon:faCartShopping,
link:"/services/ecommerce",
description:
"Online stores with secure payments, product management and smooth shopping experiences."

},


{

title:"Mobile App Development",
icon:faMobileScreenButton,
link:"/services/mobile-app-development",
description:
"Modern Android and mobile applications connecting businesses with customers."

},


{

title:"AI Automation Solutions",
icon:faRobot,
link:"/services/ai-automation",
description:
"Artificial intelligence solutions that automate workflows and improve productivity."

},


{


title:"Cyber Security",
icon:faShieldHalved,
link:"/services/cyber-security",
description:
"Security solutions protecting websites, systems and business information."

},

{

title:"Graphics Design & Branding",
icon:faPalette,
link:"/services/graphics-design",
description:
"Creative branding, logos and marketing designs that build strong identities."

},


{


title:"Digital Marketing",
icon:faBullhorn,
link:"/services/online-marketing",
description:
"Marketing strategies that increase visibility, engagement and business growth."

},


{

title:"UI/UX Design",
icon:faPaintBrush,
link:"/services/ui-ux-design",
description:
"Beautiful user interfaces designed for better customer experiences."

},


{

title:"Business Management Systems",
icon:faDatabase,
link:"/services/management-systems",
description:
"Custom systems helping schools, hospitals and companies manage operations."

},


{

title:"API Development & Integration",
icon:faCloud,
link:"/services/api-development",
description:
"Secure APIs connecting applications, platforms and business systems."

},


{

title:"IT Support & Maintenance",
icon:faHeadset,
link:"/services/it-support",
description:
"Reliable technical support, maintenance and technology consulting."

},

{

title:"IT Consulting",
icon:faChartLine,
link:"/services/it-consulting",
description:
"Technology advice helping businesses choose the right digital solutions."

},


{

title:"Cloud Infrastructure & Hosting",
icon:faServer,
link:"/services/cloud-solutions",
description:
"Secure cloud solutions, hosting and infrastructure management."

}



];


const industries=[

{

title:"Schools & Universities",
icon:faGraduationCap

},

{

title:"Businesses",
icon:faBuilding

},


{

title:"Churches",
icon:faChurch

},

{


title:"Hospitals & Clinics",
icon:faHospital

},


{

title:"NGOs & Organizations",
icon:faGlobe

}


];


const advantages=[

"Experienced technology specialists",
"Modern development technologies",
"Solutions designed for business growth",
"Security-focused development",
"SEO-friendly digital solutions",
"Reliable customer support"

];


export default function ServicesPage(){

return(

<main className={styles.services}>

{/* ================= HERO ================= */}


<section className={styles.hero}>
<div className={styles.container}>
<div className={styles.heroContent}>
<p className={styles.badge}>

Our Technology Services

</p>


<h1>

Digital Solutions That Help Businesses Grow

</h1>


<p>

Inter-Link Tech is a leading technology company
in Kampala, Uganda providing website design,
software development, mobile applications, SEO,
AI automation, cybersecurity, cloud solutions
and digital transformation services across Uganda
and East Africa.

</p>

<div className={styles.buttons}>

<Link
href="/contact"
className={styles.primaryBtn}

>

Start Your Project
</Link>

<Link

href="#services"
className={styles.secondaryBtn}

>

Explore Services

</Link>

</div>

</div>
<div className={styles.heroCard}>

<h3>

Complete Digital Solutions

</h3>


<ul>
{advantages.slice(0,5).map((item,index)=>(
<li key={index}>
<FontAwesomeIcon icon={faCircleCheck}/>

{item}

</li>

))}
</ul>
</div>

</div>
</section>

{/* ================= SERVICES GRID ================= */}

<section
id="services"
className={styles.serviceSection}
>
<div className={styles.container}>
<div className={styles.sectionHeading}>
<span>

What We Offer

</span>

<h2>

Complete Technology Solutions

</h2>

<p>

We provide modern digital services that help
businesses, organizations and institutions
operate efficiently and grow online.

</p>

</div>

<div className={styles.grid}>
{services.map((service,index)=>(

<div
key={index}
className={styles.card}
>

<div className={styles.icon}>
<FontAwesomeIcon icon={service.icon}/>

</div>


<h3>
{service.title}
</h3>

<p>
{service.description}
</p>


<Link
href={service.link}
className={styles.learnMore}

>


Learn More

<FontAwesomeIcon icon={faArrowRight}/>

</Link>


</div>

))}


</div>

</div>

</section>

{/* ================= FEATURED SOLUTIONS ================= */}

<section className={styles.featured}>
<div className={styles.container}>
<div className={styles.sectionHeading}>

<span>

Featured Solutions

</span>


<h2>

Technology Built Around Your Goals

</h2>

<p>

Our solutions combine creativity, technology
and business strategy to deliver measurable
results.

</p>
</div>

<div className={styles.featureGrid}>
<div className={styles.featureCard}>

<FontAwesomeIcon icon={faCode}/>

<h3>

Website Development

</h3>

<p>


High-performance websites designed for
business visibility and customer engagement.

</p>


</div>

<div className={styles.featureCard}>
<FontAwesomeIcon icon={faLaptopCode}/>


<h3>

Custom Software

</h3>
<p>


Digital systems designed to improve business
operations and productivity.


</p>

</div>

<div className={styles.featureCard}>
<FontAwesomeIcon icon={faRobot}/>


<h3>

AI Automation

</h3>

<p>


Smart automation solutions reducing manual work
and improving efficiency.


</p>

</div>
<div className={styles.featureCard}>


<FontAwesomeIcon icon={faShieldHalved}/>

<h3>

Cyber Security

</h3>

<p>


Protecting your digital assets from modern
security threats.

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

Technology Solutions For Every Sector

</h2>

<p>


We create digital solutions for organizations
across different industries.

</p>

</div>

<div className={styles.industryGrid}>
{industries.map((industry,index)=>(

<div

key={index}
className={styles.industryCard}

>

<FontAwesomeIcon icon={industry.icon}/>

<h3>

{industry.title}

</h3>



</div>



))}


</div>


</div>


</section>

{/* ================= ADVANTAGE ================= */}


<section className={styles.advantage}>
<div className={styles.container}>
<div className={styles.advantageBox}>

<div>


<span>

Why Choose Us

</span>

<h2>

A Technology Partner For Your Growth

</h2>

<p>


At Inter-Link Tech, we combine innovative
technology with business understanding to
create solutions that deliver real value.


</p>


</div>
<ul>


{advantages.map((item,index)=>(
<li key={index}>
<FontAwesomeIcon icon={faCircleCheck}/>

{item}

</li>

))}

</ul>

</div>

</div>

</section>


{/* ================= CTA ================= */}

<section className={styles.cta}>
<div className={styles.container}>

<h2>

Ready To Transform Your Business?

</h2>
<p>


Let's build powerful digital solutions that
help your organization grow, compete and
succeed in the modern digital world.


</p>

<div className={styles.buttons}>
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


View Our Work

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

Technology Services FAQs

</h2>

</div>

<div className={styles.faqGrid}>

<div className={styles.faqCard}>

<h3>

What services does Inter-Link Tech provide?

</h3>

<p>


We provide website design, software
development, mobile apps, SEO, AI automation,
cybersecurity, cloud solutions and IT services.


</p>

</div>

<div className={styles.faqCard}>

<h3>

Do you work with small businesses?

</h3>

<p>

Yes. We create affordable and scalable
technology solutions for startups, small
businesses and large organizations.

</p>

</div>
<div className={styles.faqCard}>

<h3>

Where does Inter-Link Tech operate?

</h3>

<p>


We are based in Kampala, Uganda and provide
digital solutions for clients across Uganda and
East Africa.


</p>
</div>

<div className={styles.faqCard}>

<h3>

Can you maintain existing systems?

</h3>


<p>


Yes. We provide IT support, maintenance,
security updates and system improvements.


</p>

</div>
</div>


</div>


</section>

{/* ================= FINAL CONTACT ================= */}


<section className={styles.finalContact}>
<div className={styles.container}>
<div className={styles.contactBox}>

<h2>

Need A Technology Partner?

</h2>

<p>


Talk to Inter-Link Tech today and discover how
technology can improve your business.

</p>

<Link

href="/contact"

className={styles.primaryBtn}

>

Contact Us Today

</Link>



</div>


</div>


</section>

</main>


);


}
import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

faCartShopping,

faStore,

faCreditCard,

faMobileScreenButton,

faChartLine,

faShieldHalved,

faCode,

faBoxesStacked,

faTruck,

faUsers,

faGlobe,

faCircleCheck,

faRocket,

faLightbulb,

faHeadset,

faGear,

faBuilding,

faGraduationCap,

faHospital,

faShoppingBag

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"E-Commerce Development Uganda | Online Store Development | Inter-Link Tech",




description:

"Inter-Link Tech builds professional e-commerce websites and online stores in Uganda with secure payments, mobile optimization and powerful business features.",




keywords:[

"E-commerce Development Uganda",

"Online Store Development Kampala",

"Shopping Website Uganda",

"Web Design Uganda",

"Online Business Solutions"

]



};









const ecommerceServices=[



{


icon:faStore,


title:

"Custom Online Stores",


description:

"We build professional e-commerce platforms designed around your products, customers and business goals."

},





{


icon:faShoppingBag,


title:

"Product Management Systems",


description:

"Manage products, categories, inventory and pricing easily through powerful store management systems."

},





{


icon:faCreditCard,


title:

"Secure Payment Integration",


description:

"We integrate secure payment options that make online transactions simple and reliable."

},





{


icon:faMobileScreenButton,


title:

"Mobile Shopping Experience",


description:

"We create responsive online stores that work perfectly on phones, tablets and computers."

},





{


icon:faBoxesStacked,


title:

"Inventory Management",


description:

"Track stock levels, orders and products with efficient management solutions."

},





{


icon:faChartLine,


title:

"E-Commerce Growth Optimization",


description:

"We optimize your store for better performance, customer experience and increased sales."

}



];









const ecommerceBenefits=[


"Sell products online 24/7",

"Reach customers beyond your location",

"Accept digital payments",

"Manage products easily",

"Increase business revenue",

"Improve customer experience",

"Automate orders",

"Track sales performance",

"Build brand trust",

"Expand your market"



];









export default function EcommerceDevelopmentPage(){



return(



<main className={styles.page}>


{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>




<div className={styles.heroContent}>




<p className={styles.badge}>

E-Commerce Development

</p>






<h1>


Build A Powerful Online Store


<span>

Sell More Through Digital Commerce

</span>


</h1>







<p className={styles.heroText}>


The future of business is digital.
Inter-Link Tech helps businesses create powerful
e-commerce platforms where customers can browse,
order and pay online easily.


</p>







<p className={styles.heroText}>


We develop secure, fast and scalable online stores
for companies, startups and organizations across
Uganda and East Africa.


</p>







<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Start Your Online Store

</Link>






<Link

href="/portfolio"

className={styles.secondaryBtn}

>


View Our Work

</Link>



</div>



</div>









<div className={styles.heroCard}>


<h3>

Why E-Commerce?

</h3>







<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Sell Anywhere

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Accept Online Payments

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Reach More Customers

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Automate Sales

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Grow Your Brand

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

E-Commerce Experts Uganda

</span>






<h2>

Transform Your Business Into A Digital Store

</h2>






<p>


An online store allows your business to sell products
and services beyond physical locations. Customers can
browse products, make orders and complete payments
from anywhere.


</p>







<p>


Inter-Link Tech creates modern e-commerce solutions
with attractive designs, secure payment systems,
mobile-friendly experiences and powerful management
features.


</p>



</div>


</div>


</section>









{/* ================= ECOMMERCE SERVICES ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our E-Commerce Solutions

</span>







<h2>

Complete Online Store Development

</h2>







<p>


We provide everything you need to launch and grow
a successful online business.


</p>



</div>









<div className={styles.grid}>


{ecommerceServices.map((item,index)=>(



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









{/* ================= WHY ECOMMERCE ================= */}





<section className={styles.whyEcommerce}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Digital Commerce Growth

</span>






<h2>

Why Your Business Needs An Online Store

</h2>







<p>


Customers are moving online. A professional
e-commerce platform helps your business remain
competitive and accessible.


</p>



</div>









<div className={styles.benefitsGrid}>


{ecommerceBenefits.map((item,index)=>(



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


<FontAwesomeIcon icon={faGlobe}/>





<h3>

Global Reach

</h3>







<p>


Sell your products to customers anywhere without
being limited by location.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faShieldHalved}/>





<h3>

Secure Shopping

</h3>







<p>


Protect customer information with secure and
reliable online shopping experiences.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faChartLine}/>





<h3>

Business Analytics

</h3>







<p>


Understand customer behavior and improve sales
using useful business insights.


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

E-Commerce Solutions For Every Business

</h2>






<p>


We create online stores for different industries
with solutions customized to their needs.


</p>



</div>









<div className={styles.industryGrid}>






<div className={styles.industryCard}>


<FontAwesomeIcon icon={faStore}/>





<h3>

Retail Businesses

</h3>






<p>


Sell products online and manage customers,
orders and inventory easily.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>





<h3>

Companies

</h3>






<p>


Create digital sales channels and improve business
operations.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>





<h3>

Schools & Institutions

</h3>






<p>


Enable online payments, registrations and digital
services.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>





<h3>

Healthcare

</h3>






<p>


Support online ordering and digital healthcare
services.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faTruck}/>





<h3>

Delivery Businesses

</h3>






<p>


Manage online orders and improve delivery
operations.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faUsers}/>





<h3>

Startups

</h3>






<p>


Launch online businesses with scalable digital
commerce solutions.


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

How We Build Your Online Store

</h2>






<p>


We follow a structured process to create secure,
high-performing and user-friendly e-commerce
platforms.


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


We understand your products, customers and
business goals before development begins.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>






<h3>

Store Design

</h3>






<p>


We create attractive interfaces that provide a
smooth shopping experience.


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


We build your online store with powerful features,
secure systems and modern technology.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>






<h3>

Payment Integration

</h3>






<p>


We connect secure payment solutions for easy
customer transactions.


</p>



</div>








<div className={styles.step}>


<span>

05

</span>






<h3>

Testing & Launch

</h3>






<p>


We test performance, security and user experience
before launching.


</p>



</div>








<div className={styles.step}>


<span>

06

</span>






<h3>

Support & Growth

</h3>






<p>


We provide updates, improvements and technical
support after launch.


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

E-Commerce Technologies

</span>






<h2>

Powerful Tools For Online Success

</h2>






<p>


We use modern technologies to create reliable,
secure and scalable online stores.


</p>



</div>









<div className={styles.techGrid}>





<div className={styles.techCard}>


<FontAwesomeIcon icon={faCode}/>






<h3>

Modern Web Platforms

</h3>






<p>


Building fast and responsive e-commerce websites
using modern development frameworks.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faCreditCard}/>






<h3>

Payment Systems

</h3>






<p>


Integrating secure digital payment solutions for
smooth transactions.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faBoxesStacked}/>






<h3>

Inventory Solutions

</h3>






<p>


Managing products, stock and orders efficiently.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faMobileScreenButton}/>






<h3>

Mobile Commerce

</h3>






<p>


Creating shopping experiences optimized for mobile
customers.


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

Your Trusted E-Commerce Development Partner

</h2>






<p>


We combine technology, creativity and business
knowledge to build online stores that deliver
results.


</p>



</div>









<div className={styles.chooseGrid}>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faLightbulb}/>





<h3>

Creative Designs

</h3>






<p>


We create beautiful stores that attract customers
and improve shopping experiences.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>





<h3>

High Performance

</h3>






<p>


Fast-loading stores designed for better customer
experience and sales.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faShieldHalved}/>





<h3>

Secure Solutions

</h3>






<p>


We prioritize security to protect your business and
customers.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>





<h3>

Continuous Support

</h3>






<p>


We provide maintenance, improvements and
technical assistance.


</p>



</div>




</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Ready To Start Selling Online?

</h2>






<p>


Launch a professional e-commerce platform and
take your business into the digital marketplace.


</p>







<div className={styles.ctaButtons}>




<Link

href="/contact"

className={styles.primaryBtn}

>


Build My Online Store

</Link>







<Link

href="/services"

className={styles.secondaryBtn}

>


Explore Services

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

E-Commerce Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

How much does an online store cost?

</h3>






<p>


The cost depends on features, products, payment
systems and customization requirements.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can customers pay online?

</h3>






<p>


Yes. We integrate secure payment solutions for
easy transactions.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can I manage products myself?

</h3>






<p>


Yes. We create systems that allow easy product,
order and inventory management.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you provide support after launch?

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

Explore More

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


Professional websites built for business growth.


</p>



</Link>








<Link

href="/services/digital-marketing"

className={styles.relatedCard}

>


<h3>

Digital Marketing

</h3>






<p>


Promote your online store and reach more customers.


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


Improve your store visibility and attract more
buyers.


</p>



</Link>





</div>


</div>


</section>







</main>


);


}
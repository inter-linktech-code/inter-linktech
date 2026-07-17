import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faMobileScreenButton,

faCode,

faCloud,

faShieldHalved,

faRocket,

faChartLine,

faUsers,

faHospital,

faGraduationCap,

faBuilding,

faCartShopping,

faCircleCheck,

faGear,

faLightbulb,

faHeadset

} from "@fortawesome/free-solid-svg-icons";



import {

faAndroid,

faApple

} from "@fortawesome/free-brands-svg-icons";


export const metadata = {


title:

"Mobile App Development Company Uganda | Inter-Link Tech",


description:

"Inter-Link Tech develops professional Android and iOS mobile applications for businesses, organizations and startups across Uganda and East Africa.",


keywords:[

"Mobile App Development Uganda",

"Android App Developers Kampala",

"iOS App Development Uganda",

"Mobile Application Company Uganda",

"Custom Mobile Apps",

"Inter-Link Tech"

],



openGraph:{


title:

"Mobile App Development Services | Inter-Link Tech",


description:

"Build powerful mobile applications that connect your business with customers anywhere.",


url:

"https://inter-linktech.com/services/mobile-app-development",


siteName:

"Inter-Link Tech",


type:

"website"

}


};






const mobileServices = [



{

icon:faAndroid,

title:

"Android Application Development",


description:

"High-performance Android applications designed for businesses, customers and internal operations."

},



{

icon:faApple,

title:

"iOS Application Development",


description:

"Modern iPhone and iPad applications built with excellent user experience and performance."

},



{

icon:faMobileScreenButton,

title:

"Cross Platform Apps",


description:

"Develop applications that run smoothly across multiple devices using modern development frameworks."

},



{

icon:faCloud,

title:

"Cloud Connected Apps",


description:

"Mobile applications connected with secure cloud systems, databases and business platforms."

},



{

icon:faShieldHalved,

title:

"Secure Mobile Solutions",


description:

"Applications developed with security, privacy and reliability as key priorities."

},



{

icon:faGear,

title:

"App Maintenance & Updates",


description:

"Continuous improvements, updates and technical support to keep your app performing."

}



];






const benefits = [


"Reach customers directly through mobile",

"Improve customer engagement",

"Increase business efficiency",

"Create digital products",

"Automate business processes",

"Secure mobile transactions",

"Real-time communication",

"Better customer experience",

"Scalable mobile solutions",

"Competitive advantage"


];






export default function MobileAppDevelopmentPage(){


return (


<main className={styles.page}>





{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>




<div className={styles.container}>




<div className={styles.heroContent}>


<p className={styles.badge}>

Mobile App Development

</p>




<h1>


Powerful Mobile Apps

<span>

That Grow Your Business

</span>


</h1>





<p className={styles.heroText}>


Mobile technology has changed how businesses
communicate with customers. A professional mobile
application gives your brand a direct connection
with your audience.



</p>





<p className={styles.heroText}>


Inter-Link Tech creates modern Android and iOS
applications that deliver excellent user experiences,
improve efficiency and help businesses grow in the
digital world.



</p>





<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Build Your Mobile App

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


<h3>

Why Mobile Apps?

</h3>





<ul>


<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Direct Customer Connection

</li>




<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Better User Experience

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Business Automation

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Increased Engagement

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Secure Digital Services

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Future Growth Ready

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

Mobile Technology Experts

</span>




<h2>

Transform Your Ideas Into Powerful Mobile Applications

</h2>




<p>


We design and develop mobile applications that
solve real business challenges. Whether you need
a customer app, business management application
or digital platform, our team creates solutions
built around your goals.


</p>




<p>


From concept and design to development,
testing and deployment, we provide complete
mobile application development services.



</p>



</div>



</div>



</section>






{/* ================= SERVICES ================= */}



<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Mobile App Expertise

</span>




<h2>

Mobile Application Development Services

</h2>




<p>

We build reliable applications for businesses,
institutions and organizations across different
industries.


</p>



</div>





<div className={styles.grid}>


{mobileServices.map((item,index)=>(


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



{/* ================= WHY MOBILE APPS ================= */}



<section className={styles.whyMobile}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Digital Growth

</span>




<h2>

Why Your Business Needs A Mobile Application

</h2>




<p>

Mobile applications allow businesses to provide
faster services, improve customer relationships and
create new digital opportunities.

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


<FontAwesomeIcon icon={faRocket}/>



<h3>

Business Growth

</h3>



<p>

Reach more customers, improve services and
create new ways for people to interact with your
brand.

</p>



</div>






<div className={styles.featureCard}>


<FontAwesomeIcon icon={faChartLine}/>



<h3>

Improved Performance

</h3>



<p>

Mobile applications help businesses streamline
operations and deliver faster customer experiences.

</p>



</div>






<div className={styles.featureCard}>


<FontAwesomeIcon icon={faUsers}/>



<h3>

Customer Engagement

</h3>



<p>

Connect with customers through notifications,
personalized experiences and digital services.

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

Industries We Build For

</span>




<h2>

Mobile Solutions Across Different Sectors

</h2>




<p>

We develop mobile applications that help different
industries improve operations and customer service.

</p>



</div>





<div className={styles.industryGrid}>




<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>



<h3>

Businesses

</h3>



<p>

Employee applications, customer platforms,
business management and internal tools.

</p>



</div>







<div className={styles.industryCard}>


<FontAwesomeIcon icon={faCartShopping}/>



<h3>

E-Commerce

</h3>



<p>

Shopping applications, online stores, payment
systems and customer platforms.

</p>



</div>







<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>



<h3>

Education

</h3>



<p>

Learning applications, student portals and
digital education platforms.

</p>



</div>







<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>



<h3>

Healthcare

</h3>



<p>

Patient applications, appointment systems and
healthcare management platforms.

</p>



</div>







<div className={styles.industryCard}>


<FontAwesomeIcon icon={faUsers}/>



<h3>

Organizations & NGOs

</h3>



<p>

Community applications, reporting systems and
digital communication platforms.

</p>



</div>







<div className={styles.industryCard}>


<FontAwesomeIcon icon={faLightbulb}/>



<h3>

Startups

</h3>



<p>

MVP applications and innovative digital products
for growing companies.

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

Our Process

</span>




<h2>

How We Develop Mobile Applications

</h2>




<p>

We follow a professional process to transform
ideas into successful mobile products.

</p>



</div>






<div className={styles.timeline}>




<div className={styles.step}>


<span>

01

</span>



<h3>

Idea & Research

</h3>



<p>

We analyze your goals, users and market needs
before development begins.

</p>



</div>







<div className={styles.step}>


<span>

02

</span>



<h3>

UI/UX Design

</h3>



<p>

We create beautiful and user-friendly designs
that provide excellent experiences.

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

Our developers build secure and high-performance
Android and iOS applications.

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

We test functionality, security and performance
before launch.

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

We publish your application and ensure smooth
operation.

</p>



</div>







<div className={styles.step}>


<span>

06

</span>



<h3>

Support

</h3>



<p>

We provide updates, maintenance and improvements
after launch.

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

Mobile Development Technologies

</span>




<h2>

Technologies We Use

</h2>




<p>

We use modern frameworks and technologies to
create fast, secure and scalable mobile applications.

</p>



</div>





<div className={styles.techGrid}>




<div className={styles.techCard}>


<FontAwesomeIcon icon={faAndroid}/>



<h3>

Android Development

</h3>



<p>

Building professional Android applications with
excellent performance and modern user experiences.

</p>



</div>







<div className={styles.techCard}>


<FontAwesomeIcon icon={faApple}/>



<h3>

iOS Development

</h3>



<p>

Creating premium iPhone and iPad applications
designed for Apple users.

</p>



</div>







<div className={styles.techCard}>


<FontAwesomeIcon icon={faCode}/>



<h3>

Cross Platform Development

</h3>



<p>

Developing applications that work across multiple
devices while reducing development costs.

</p>



</div>







<div className={styles.techCard}>


<FontAwesomeIcon icon={faCloud}/>



<h3>

Cloud Integration

</h3>



<p>

Connecting mobile apps with secure cloud services,
databases and business systems.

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

Your Mobile App Development Partner

</h2>




<p>

We combine creativity, technology and business
understanding to create applications that deliver
real value.

</p>



</div>







<div className={styles.chooseGrid}>




<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faLightbulb}/>



<h3>

Creative Solutions

</h3>



<p>

We design unique mobile experiences that match
your business goals and customer expectations.

</p>



</div>







<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>



<h3>

High Performance Apps

</h3>



<p>

Our applications are optimized for speed,
reliability and excellent user experience.

</p>



</div>







<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faShieldHalved}/>



<h3>

Secure Development

</h3>



<p>

We follow secure development practices to protect
your users and business information.

</p>



</div>







<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>



<h3>

Continuous Support

</h3>



<p>

We provide updates, maintenance and technical
support after your application is launched.

</p>



</div>




</div>



</div>



</section>








{/* ================= CTA ================= */}



<section className={styles.cta}>


<div className={styles.container}>


<h2>

Ready To Build Your Mobile Application?

</h2>




<p>

Turn your idea into a powerful mobile experience.
Whether you need Android, iOS or cross-platform
solutions, Inter-Link Tech can help you build it.

</p>






<div className={styles.ctaButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>

Start Your Project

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

Mobile App Development Questions

</h2>



</div>







<div className={styles.faqGrid}>




<div className={styles.faqCard}>


<h3>

How much does a mobile app cost?

</h3>



<p>

The cost depends on features, design complexity,
platform requirements and integrations needed.

</p>



</div>







<div className={styles.faqCard}>


<h3>

Do you build Android and iOS apps?

</h3>



<p>

Yes. We develop Android, iOS and cross-platform
mobile applications.

</p>



</div>







<div className={styles.faqCard}>


<h3>

Can you maintain my app after launch?

</h3>



<p>

Yes. We provide updates, improvements,
monitoring and technical support.

</p>



</div>







<div className={styles.faqCard}>


<h3>

Can you convert an idea into an app?

</h3>



<p>

Yes. We help with planning, design, development
and deployment from concept to completion.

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

href="/services/software-development"

className={styles.relatedCard}

>


<h3>

Custom Software Development

</h3>



<p>

Business software solutions designed around
your operations.

</p>



</Link>







<Link

href="/services/website-development"

className={styles.relatedCard}

>


<h3>

Website Development

</h3>



<p>

Professional websites that help businesses grow
online.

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

Smart automation solutions that improve business
efficiency.

</p>



</Link>




</div>



</div>



</section>





</main>


);

}
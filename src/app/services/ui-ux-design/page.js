import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

faPaintBrush,

faPenRuler,

faUsers,

faMagnifyingGlass,

faMobileScreenButton,

faDesktop,

faLayerGroup,

faPalette,

faChartLine,

faShieldHalved,

faBuilding,

faGraduationCap,

faHospital,

faStore,

faChurch,

faCircleCheck,

faRocket,

faHeadset

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"UI/UX Design Services Uganda | User Experience Design | Inter-Link Tech",





description:

"Inter-Link Tech provides professional UI/UX design services in Uganda including website interfaces, mobile app designs, user experience research and modern digital product design.",





keywords:[

"UI UX Design Uganda",

"Website Interface Design Kampala",

"Mobile App UI Design",

"User Experience Design",

"Digital Product Design"

]



};









const designServices=[



{


icon:faPaintBrush,


title:

"User Interface Design",


description:

"Beautiful and modern interfaces designed to create engaging digital experiences for users."

},





{


icon:faUsers,


title:

"User Experience Design",


description:

"We design user journeys that make websites and applications simple, effective and enjoyable."

},





{


icon:faMagnifyingGlass,


title:

"UX Research",


description:

"We study user behavior and business goals to create better digital solutions."

},





{


icon:faMobileScreenButton,


title:

"Mobile App Design",


description:

"Responsive mobile interfaces designed for Android and modern mobile experiences."

},





{


icon:faDesktop,


title:

"Website UI Design",


description:

"Professional website layouts that improve usability and customer engagement."

},





{


icon:faLayerGroup,


title:

"Design Systems",


description:

"Reusable design components that maintain consistency across digital platforms."

}



];









const benefits=[


"Improved customer experience",

"Modern professional interfaces",

"Better user engagement",

"Higher conversion rates",

"Easy navigation",

"Mobile-friendly designs",

"Strong brand identity",

"Better product usability",

"Reduced user frustration",

"Competitive digital advantage"



];









const industries=[


{

icon:faBuilding,

title:"Businesses",

description:"Create professional digital platforms that improve customer interaction."

},



{

icon:faGraduationCap,

title:"Schools",

description:"Design simple learning platforms and school management interfaces."

},



{

icon:faHospital,

title:"Healthcare",

description:"Create user-friendly healthcare systems and digital solutions."

},



{

icon:faStore,

title:"E-Commerce",

description:"Design online shopping experiences that increase customer trust."

},



{

icon:faChurch,

title:"Churches & NGOs",

description:"Build accessible digital platforms for communities and organizations."

}



];









export default function UIUXPage(){



return(



<main className={styles.page}>



{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>





<div className={styles.heroContent}>




<p className={styles.badge}>

UI/UX Design Services

</p>







<h1>


Creating Digital Experiences Users Love


<span>

Beautiful Interfaces. Simple Experiences.

</span>


</h1>







<p className={styles.heroText}>


Inter-Link Tech creates modern UI/UX designs
that help businesses deliver better digital
experiences through websites, applications and
software platforms.


</p>







<p className={styles.heroText}>


Our user-centered design approach combines
creativity, research and technology to create
digital products that are easy to use and
visually impressive.


</p>







<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Start Your Design Project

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

Why UI/UX Design?

</h3>







<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Better User Experience

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Modern Interfaces

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Mobile Responsive Design

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Improved Engagement

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Business Growth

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

User-Centered Design

</span>







<h2>

Design Solutions That Connect With Users

</h2>







<p>


Great digital products are not only beautiful,
they are easy to understand, simple to use and
created around real user needs.


</p>







<p>


Our UI/UX designers combine creativity,
technology and user research to create digital
experiences that help businesses achieve their
goals.


</p>



</div>


</div>


</section>









{/* ================= DESIGN SERVICES ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our UI/UX Services

</span>







<h2>

Complete Digital Design Solutions

</h2>







<p>


We design websites, applications and software
interfaces that provide smooth user experiences.


</p>



</div>









<div className={styles.grid}>


{designServices.map((item,index)=>(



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









{/* ================= WHY UI UX ================= */}





<section className={styles.whyDesign}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Why UI/UX Matters

</span>







<h2>

Better Design Creates Better Results

</h2>







<p>


A well-designed digital product improves
customer satisfaction, increases engagement and
helps businesses build stronger relationships.


</p>



</div>









<div className={styles.featureGrid}>





<div className={styles.featureCard}>


<FontAwesomeIcon icon={faChartLine}/>







<h3>

Increase Conversions

</h3>







<p>


Simple user journeys help visitors complete
actions faster and improve business results.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faPalette}/>







<h3>

Strong Brand Identity

</h3>







<p>


Professional design creates a consistent and
recognizable digital presence.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Better User Trust

</h3>







<p>


Modern interfaces make customers feel confident
using your digital platforms.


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

Design Benefits

</span>







<h2>

Why Businesses Choose Professional UI/UX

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

Industries We Design For

</span>







<h2>

Digital Experiences For Every Sector

</h2>







<p>


We create user-friendly designs for
organizations across different industries.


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



{/* ================= DESIGN PROCESS ================= */}



<section className={styles.process}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Design Process

</span>







<h2>

How We Create Digital Experiences

</h2>







<p>


Our design process combines research,
creativity and testing to create products users
love.


</p>



</div>









<div className={styles.timeline}>





<div className={styles.step}>


<span>

01

</span>







<h3>

Research & Discovery

</h3>







<p>


We understand your business goals, users and
market requirements before designing.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>







<h3>

Wireframing

</h3>







<p>


We create layouts and structures that define the
user journey.


</p>



</div>








<div className={styles.step}>


<span>

03

</span>







<h3>

Visual Design

</h3>







<p>


We transform concepts into attractive and modern
interfaces.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>







<h3>

Prototype Development

</h3>







<p>


Interactive prototypes allow testing before
development begins.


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


We analyze user feedback and improve the
experience.


</p>



</div>





</div>


</div>


</section>









{/* ================= TOOLS ================= */}





<section className={styles.tools}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Design Technology

</span>







<h2>

Modern Tools For Professional Design

</h2>







<p>


We use industry-standard design tools to create
high-quality digital experiences.


</p>



</div>









<div className={styles.toolGrid}>





<div className={styles.toolCard}>


<FontAwesomeIcon icon={faPenRuler}/>







<h3>

Interface Design

</h3>







<p>


Creating modern layouts, components and visual
systems.


</p>



</div>








<div className={styles.toolCard}>


<FontAwesomeIcon icon={faUsers}/>







<h3>

User Research

</h3>







<p>


Understanding users to build solutions that
solve real problems.


</p>



</div>








<div className={styles.toolCard}>


<FontAwesomeIcon icon={faLayerGroup}/>







<h3>

Design Systems

</h3>







<p>


Building consistent designs across websites and
applications.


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

Your Digital Design Partner

</h2>







<p>


We combine creativity, technology and business
understanding to deliver designs that create
results.


</p>



</div>









<div className={styles.chooseGrid}>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faPalette}/>







<h3>

Creative Design

</h3>







<p>


Unique designs created to match your brand and
business goals.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Modern Solutions

</h3>







<p>


We design experiences using current digital
trends and technologies.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>







<h3>

Continuous Support

</h3>







<p>


We support improvements and updates as your
digital product grows.


</p>



</div>





</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Need A Better Digital Experience?

</h2>







<p>


Let Inter-Link Tech design beautiful and
user-friendly digital solutions for your
business.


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

UI/UX Design Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

What is UI/UX design?

</h3>







<p>


UI focuses on visual interfaces while UX focuses
on improving how users interact with digital
products.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Why does my business need UI/UX?

</h3>







<p>


Good design improves customer experience,
engagement and conversions.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you design websites and apps?

</h3>







<p>


Yes. We design websites, mobile apps and custom
software interfaces.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can you redesign an existing product?

</h3>







<p>


Yes. We improve existing digital products with
better usability and modern designs.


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

href="/services/website-design"

className={styles.relatedCard}

>


<h3>

Website Design

</h3>







<p>


Professional websites designed for business
growth.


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


Powerful mobile applications for modern
businesses.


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


Custom software solutions built around your
requirements.


</p>



</Link>





</div>


</div>


</section>







</main>


);


}
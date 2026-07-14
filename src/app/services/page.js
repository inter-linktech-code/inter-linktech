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
faCloud,
faPaintBrush,
faDatabase,
faHeadset,
faServer,
faChartLine

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"Website Design & Software Development Services Uganda | Inter-Link Tech",



description:

"Inter-Link Tech provides website design, software development, SEO, mobile apps, AI automation, cybersecurity and digital transformation services for businesses in Uganda and East Africa."



};









const services = [

{
title:"Website Design & Development",
icon:faCode,

link:"/services/website-design",

description:
"Professional responsive websites designed to improve online visibility, generate leads and help businesses grow online."
},



{
title:"Custom Software Development",
icon:faLaptopCode,

link:"/services/software-development",

description:
"Custom software solutions, business applications and digital platforms built around your organization's requirements."
},



{
title:"SEO & Google Optimization",
icon:faMagnifyingGlassChart,

link:"/services/seo",

description:
"SEO strategies designed to improve Google rankings, increase website traffic and attract more customers."
},



{
title:"E-Commerce Development",
icon:faCartShopping,

link:"/services/ecommerce",

description:
"Modern online stores with secure payments, product management and smooth customer experiences."
},



{
title:"Mobile App Development",
icon:faMobileScreenButton,

link:"/services/mobile-app-development",

description:
"Android and mobile applications designed to connect businesses with customers through powerful digital experiences."
},



{
title:"AI Automation Solutions",
icon:faRobot,

link:"/services/ai-automation",

description:
"Artificial intelligence solutions that automate business processes and improve productivity."
},



{
title:"Cyber Security",
icon:faShieldHalved,

link:"/services/cyber-security",

description:
"Security solutions protecting websites, systems and business information from digital threats."
},



{
title:"Graphics Design & Branding",
icon:faPalette,

link:"/services/graphics-design",

description:
"Creative branding, logo design, marketing materials and visual identities that build customer trust."
},



{
title:"Online Marketing",
icon:faBullhorn,

link:"/services/online-marketing",

description:
"Digital marketing strategies that increase brand visibility, customer engagement and online growth."
},

{
title:"UI/UX Design",
icon:faPaintBrush,

link:"/services/ui-ux-design",

description:
"User-centered interface designs creating beautiful, simple and effective digital experiences."
},



{
title:"Business Management Systems",
icon:faDatabase,

link:"/services/management-systems",

description:
"Custom management systems for schools, hospitals, companies and organizations to improve operations."
},



{
title:"API Development & Integration",
icon:faCloud,

link:"/services/api-development",

description:
"Secure API solutions connecting platforms, applications and business systems together."
},



{
title:"IT Support & Maintenance",
icon:faHeadset,

link:"/services/it-support",

description:
"Reliable technical support, system maintenance and technology consulting for businesses."
},

{
title:"IT Consulting",

icon:faChartLine,

link:"/services/it-consulting",

description:
"Professional technology consulting helping businesses choose the right systems, infrastructure and digital strategies for growth."
},



{
title:"Cloud Infrastructure & Hosting",

icon:faServer,

link:"/services/cloud-solutions",

description:
"Secure cloud solutions, hosting support and infrastructure management designed for reliable business operations."
}

];



const industries=[


"Schools",

"Universities",

"Churches",

"NGOs",

"Government Organizations",

"Hospitals",

"Clinics",

"Pharmacies",

"Law Firms",

"Hotels",

"Real Estate Companies",

"Construction Companies",

"Fleet Companies",

"Logistics Companies",

"Shipping Companies",

"Financial Institutions",

"Insurance Companies",

"Manufacturing Companies",

"Online Stores",

"Agricultural Companies"

];











export default function ServicesPage(){



return(


<main className={styles.services}>


<section className={styles.hero}>


<p className={styles.badge}>

Our Services

</p>



<h1>

Technology Solutions

<br/>

Built For Business Growth

</h1>



<p>

Inter-Link Tech is a leading technology company in Kampala,
Uganda providing professional website design, custom software
development, mobile applications, SEO services, AI automation,
cybersecurity and digital transformation solutions for businesses,
organizations and institutions across Uganda and East Africa.

</p>



</section>









<section className={styles.grid}>


{

services.map((service,index)=>(


<div

className={styles.card}

key={index}

>


<div className={styles.icon}>

<FontAwesomeIcon icon={service.icon}/>

</div>



<h2>

{service.title}

</h2>



<p>

{service.description}

</p>


<a

href={service.link}

className={styles.learnMore}

>

Learn More →

</a>



</div>



))


}



</section>









<section className={styles.industries}>


<h2>

Industries We Serve

</h2>



<div className={styles.industryGrid}>


{

industries.map((item,index)=>(


<div key={index}>

{item}

</div>


))


}



</div>


</section>









<section className={styles.cta}>


<h2>

Ready To Transform Your Business?

</h2>



<p>

Let's build powerful technology solutions
that help your organization grow.

</p>



<button>

Start Your Project

</button>



</section>






</main>


);


}
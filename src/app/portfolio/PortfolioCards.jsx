"use client";


import styles from "./page.module.css";


import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";


import {

faGlobe,
faShoppingCart,
faLaptopCode,
faChartLine,
faHospital,
faGraduationCap,
faMobileScreenButton,
faRobot,
faArrowRight,
faDatabase

} from "@fortawesome/free-solid-svg-icons";




const projects=[


{
title:"Corporate Business Websites",

category:"Website Design & Development",

icon:faGlobe,

link:"/portfolio/corporate-websites",

description:
"Modern, responsive and SEO-friendly websites designed to help businesses in Uganda establish credibility, attract customers and generate leads.",

tech:
"Next.js • React • SEO • Responsive Design"

},



{
title:"E-Commerce Platforms",

category:"Online Store Development",

icon:faShoppingCart,

link:"/portfolio/ecommerce-platform",

description:
"Professional online stores with product management, secure payment integration and optimized shopping experiences.",

tech:
"React • Database • Payment Integration"

},



{
title:"Custom Business Software Systems",

category:"Software Development",

icon:faLaptopCode,

link:"/portfolio/business-software-systems",

description:
"Powerful custom software solutions built to automate business processes and improve productivity.",

tech:
"Web Applications • APIs • Cloud Systems"

},




{
title:"SEO & Digital Growth Solutions",

category:"SEO Services Uganda",

icon:faChartLine,

link:"/portfolio/seo-digital-growth",

description:
"SEO solutions designed to improve Google rankings, increase online visibility and attract customers.",

tech:
"SEO • Analytics • Performance Optimization"

},




{
title:"School Management System",

category:"Education Technology",

icon:faGraduationCap,

link:"/portfolio/school-management-system",

description:
"Complete digital platform for schools managing students, fees, examinations and administration.",

tech:
"Software Development • Database"

},




{
title:"Hospital Management System",

category:"Healthcare Technology",

icon:faHospital,

link:"/portfolio/hospital-management-system",

description:
"Secure healthcare systems managing patient records, billing and appointments.",

tech:
"Cloud • Database • Security"

},





{
title:"Business Mobile Applications",

category:"Mobile App Development",

icon:faMobileScreenButton,

link:"/portfolio/mobile-applications",

description:
"Mobile applications designed to keep businesses connected with customers.",

tech:
"Mobile Apps • APIs • Cloud"

},





{
title:"AI & Automation Systems",

category:"Artificial Intelligence",

icon:faRobot,

link:"/portfolio/ai-automation-systems",

description:
"AI-powered systems helping businesses automate processes.",

tech:
"AI • Automation • Security"

},





{
title:"Enterprise ERP Systems",

category:"Business Management Solutions",

icon:faDatabase,

link:"/portfolio/erp-management-systems",

description:
"Enterprise systems managing finance, HR, inventory and operations.",

tech:
"ERP • Cloud • Business Intelligence"

}


];





export default function PortfolioCards(){


return(


<section className={styles.projects}>


{

projects.map((project,index)=>(


<div
key={index}
className={styles.card}
>



<div className={styles.icon}>

<FontAwesomeIcon
icon={project.icon}
/>

</div>




<span className={styles.category}>

{project.category}

</span>





<h2>

{project.title}

</h2>




<p>

{project.description}

</p>





<h4>
Technology Stack
</h4>




<p className={styles.tech}>

{project.tech}

</p>





<a
href={project.link}
className={styles.button}
>

View Details

<FontAwesomeIcon
icon={faArrowRight}
/>


</a>



</div>


))

}



</section>


);


}
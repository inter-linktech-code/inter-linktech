import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faCalendarCheck,
faLocationDot,
faGlobeAfrica,
faBullseye,
faEye,
faLightbulb,
faHandshake,
faAward,
faShieldHalved,
faCode,
faUserGear,
faGlobe,
faLaptopCode,
faMobileScreenButton,
faCloud,
faRobot,
faChartLine

} from "@fortawesome/free-solid-svg-icons";

export const metadata = {

title:
"About Inter-Link Tech | Technology Company Uganda | Website Design & Software Development",


description:
"Inter-Link Tech is a Kampala based technology company founded in 2019 providing website design, software development, mobile applications, AI automation, cybersecurity, SEO and digital transformation solutions across Uganda and East Africa."

};




export default function AboutPage(){


return(


<main className={styles.about}>





{/* HERO */}



<section className={styles.hero}>


<p className={styles.badge}>

🚀 About Inter-Link Tech

</p>




<h1>

Engineering Digital Solutions

<br/>

For The Future

</h1>




<p>

Founded in 2019, Inter-Link Tech is a Kampala based
technology company delivering modern websites,
custom software systems, mobile applications,
AI automation and digital transformation solutions
for businesses across Uganda and East Africa.

</p>


<div className={styles.stats}>

<div>

<FontAwesomeIcon
icon={faCalendarCheck}
className={styles.statIcon}
/>


<h3>
2019
</h3>

<span>
Founded
</span>

</div>


<div>

<FontAwesomeIcon
icon={faLocationDot}
className={styles.statIcon}
/>


<h3>
Uganda
</h3>

<span>
Technology Partner
</span>

</div>


<div>

<FontAwesomeIcon
icon={faGlobeAfrica}
className={styles.statIcon}
/>


<h3>
East Africa
</h3>

<span>
Digital Solutions
</span>

</div>


</div>



</section>


{/* WHO WE ARE */}



<section className={styles.section}>


<div className={styles.glassCard}>


<h2>

Who We Are

</h2>



<p>

Inter-Link Tech is a technology company focused on
building powerful digital platforms that help
businesses operate efficiently, connect with customers
and compete in the modern digital economy.


</p>



<p>

Our expertise covers website design and development,
custom software systems, mobile applications,
SEO optimization, cloud solutions, cybersecurity,
automation and digital transformation.


</p>


</div>


</section>

{/* ================= MISSION VISION ================= */}


<section className={styles.cards}>


<div className={styles.card}>


<div className={styles.aboutIcon}>

<FontAwesomeIcon icon={faBullseye}/>

</div>


<h3>
Our Mission
</h3>


<p>

To empower businesses through innovative technology
solutions that improve efficiency, visibility and
long-term growth.

</p>


</div>





<div className={styles.card}>


<div className={styles.aboutIcon}>

<FontAwesomeIcon icon={faEye}/>

</div>


<h3>
Our Vision
</h3>


<p>

To become one of Africa's most trusted technology
companies delivering world-class digital experiences.

</p>


</div>



</section>



{/* ================= CORE VALUES ================= */}


<section className={styles.section}>


<h2>

Our Core Values

</h2>



<div className={styles.cards}>


<div className={styles.card}>


<div className={styles.aboutIcon}>

<FontAwesomeIcon icon={faLightbulb}/>

</div>


<h3>

Innovation

</h3>


<p>

Pushing boundaries with cutting-edge solutions
and modern technologies.

</p>


</div>






<div className={styles.card}>


<div className={styles.aboutIcon}>

<FontAwesomeIcon icon={faHandshake}/>

</div>


<h3>

Collaboration

</h3>


<p>

Working closely with clients as technology partners
to achieve shared success.

</p>


</div>







<div className={styles.card}>


<div className={styles.aboutIcon}>

<FontAwesomeIcon icon={faAward}/>

</div>


<h3>

Excellence

</h3>


<p>

Delivering reliable, secure and high-quality
technology solutions.

</p>


</div>







<div className={styles.card}>


<div className={styles.aboutIcon}>

<FontAwesomeIcon icon={faShieldHalved}/>

</div>


<h3>

Transparency

</h3>


<p>

Building trust through open communication,
clear processes and honest solutions.

</p>


</div>



</div>


</section>


{/* OBJECTIVES + TECHNOLOGY */}



<section className={styles.objectives}>


<div className={styles.glassCard}>


<h2>

Technology Objectives

</h2>

<p>

To develop innovative software solutions, websites,
mobile applications, cloud platforms, business systems
and digital products that solve real-world challenges.

</p>

<p>

To provide IT consultancy, systems integration,
technical support, cybersecurity solutions,
automation and technology training for organizations.

</p>

</div>


<div className={styles.glassCard}>


<h2>

Technology Expertise

</h2>



<ul className={styles.expertise}>


<li>

<FontAwesomeIcon icon={faGlobe}/>

Web Design & Development

</li>


<li>

<FontAwesomeIcon icon={faLaptopCode}/>

Custom Software Systems

</li>


<li>

<FontAwesomeIcon icon={faMobileScreenButton}/>

Mobile Applications

</li>


<li>

<FontAwesomeIcon icon={faCloud}/>

Cloud Solutions

</li>


<li>

<FontAwesomeIcon icon={faRobot}/>

AI Automation

</li>


<li>

<FontAwesomeIcon icon={faShieldHalved}/>

Cybersecurity

</li>


<li>

<FontAwesomeIcon icon={faChartLine}/>

SEO & Digital Growth

</li>


</ul>


</div>

</section>

{/* EVOLUTION TIMELINE */}



<section className={styles.section}>


<h2>

Our Evolution

</h2>



<div className={styles.timeline}>




<div className={styles.timelineItem}>


<div className={styles.dot}></div>


<div>

<h3>
2019 - Foundation
</h3>


<p>

Inter-Link Tech was founded in Kampala with
a mission to help businesses embrace digital
technology.

</p>


</div>


</div>







<div className={styles.timelineItem}>


<div className={styles.dot}></div>


<div>

<h3>
2020 - Digital Growth
</h3>


<p>

Expanded our capabilities in website development,
business systems and technology consulting.

</p>


</div>


</div>







<div className={styles.timelineItem}>


<div className={styles.dot}></div>


<div>

<h3>
2023 - Innovation Expansion
</h3>


<p>

Strengthened our expertise in software solutions,
SEO, automation and modern digital platforms.

</p>


</div>


</div>







<div className={styles.timelineItem}>


<div className={styles.dot}></div>


<div>

<h3>
2026 - Regional Technology Partner
</h3>


<p>

Supporting businesses and organizations across
Uganda and East Africa with scalable solutions.

</p>


</div>


</div>




</div>


</section>









{/* CTA */}



<section className={styles.cta}>


<h2>

Build The Future With Inter-Link Tech

</h2>



<p>

Let's create technology solutions that transform
your business.

</p>


<button>

Start Your Project

</button>



</section>





</main>


);


}
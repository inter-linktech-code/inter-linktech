import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faMobileScreenButton,
  faCode,
  faUsers,
  faChartLine,
  faCloud,
  faShieldHalved,
  faDatabase,
  faRocket,
  faLayerGroup,
  faBell
} from "@fortawesome/free-solid-svg-icons";


import {
  faAndroid,
  faApple
} from "@fortawesome/free-brands-svg-icons";


export const metadata = {


title:

"Mobile App Development Uganda | Android & iOS App Developers Kampala | Inter-Link Tech",



description:

"Inter-Link Tech develops custom mobile applications in Kampala, Uganda. We build Android and iOS mobile apps for businesses, organizations and startups across Uganda and East Africa."



};







export default function MobileAppDevelopment(){


return(


<main className={styles.page}>


{/* HERO */}



<section className={styles.hero}>


<div className={styles.icon}>

<FontAwesomeIcon icon={faMobileScreenButton}/>

</div>




<p className={styles.badge}>

Mobile App Development Uganda

</p>




<h1>

Powerful Mobile Applications

<br/>

That Connect Businesses

</h1>





<p>

Inter-Link Tech designs and develops modern
Android and iOS mobile applications for businesses
in Kampala, Uganda and across East Africa.

We create mobile experiences that improve
customer engagement, efficiency and business growth.

</p>




<div className={styles.buttons}>

<a href="/contact">

Build Your Mobile App

</a>

</div>


</section>









{/* MOBILE SOLUTIONS */}



<section className={styles.section}>


<h2>

Mobile Solutions We Build

</h2>




<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faAndroid}/>


<h3>

Android Applications

</h3>


<p>

Custom Android applications designed for businesses,
customers and internal operations.

</p>


</div>






<div className={styles.card}>


<FontAwesomeIcon icon={faApple}/>


<h3>

iOS Applications

</h3>


<p>

Premium iPhone and iPad applications built with
modern technology standards.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faLayerGroup}/>


<h3>

Business Applications

</h3>


<p>

Mobile platforms that improve sales,
communication and service delivery.

</p>


</div>



</div>


</section>









{/* FEATURES */}



<section className={styles.section}>


<h2>

Mobile App Features

</h2>





<div className={styles.features}>


<div>


<FontAwesomeIcon icon={faUsers}/>


<h3>

Customer Engagement

</h3>


<p>

Connect with customers through fast,
interactive mobile experiences.

</p>


</div>








<div>


<FontAwesomeIcon icon={faBell}/>


<h3>

Push Notifications

</h3>


<p>

Keep users informed with real-time updates
and important messages.

</p>


</div>








<div>


<FontAwesomeIcon icon={faDatabase}/>


<h3>

Data Integration

</h3>


<p>

Connect mobile applications with websites,
APIs and business systems.

</p>


</div>








<div>


<FontAwesomeIcon icon={faShieldHalved}/>


<h3>

Secure Applications

</h3>


<p>

We develop applications with security,
performance and reliability in mind.

</p>


</div>



</div>


</section>









{/* BUSINESS BENEFITS */}



<section className={styles.section}>


<h2>

How Mobile Apps Help Businesses

</h2>




<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faChartLine}/>


<h3>

Increase Revenue

</h3>


<p>

Mobile platforms create new opportunities
to reach and convert customers.

</p>


</div>








<div className={styles.card}>


<FontAwesomeIcon icon={faCloud}/>


<h3>

Cloud Connected Systems

</h3>


<p>

Access business information anywhere
through secure cloud platforms.

</p>


</div>








<div className={styles.card}>


<FontAwesomeIcon icon={faCode}/>


<h3>

Custom Development

</h3>


<p>

Applications built around your unique
business requirements.

</p>


</div>



</div>


</section>









{/* DEVELOPMENT PROCESS */}



<section className={styles.processSection}>


<h2>

Our Mobile App Development Process

</h2>




<div className={styles.process}>


<div>

<h3>

01. Idea & Planning

</h3>


<p>

We analyse your business goals and define
the right mobile solution.

</p>

</div>





<div>

<h3>

02. UI/UX Design

</h3>


<p>

We create simple and engaging mobile
interfaces focused on users.

</p>

</div>






<div>

<h3>

03. App Development

</h3>


<p>

Our developers build scalable Android and
iOS applications.

</p>

</div>






<div>

<h3>

04. Launch & Support

</h3>


<p>

We publish, maintain and improve your
application after launch.

</p>

</div>



</div>


</section>









{/* TECHNOLOGY */}



<section className={styles.tech}>


<h2>

Mobile Development Technologies

</h2>




<div className={styles.techGrid}>


<span>
Android
</span>


<span>
iOS
</span>


<span>
React Native
</span>


<span>
Flutter
</span>


<span>
APIs
</span>


<span>
Cloud Systems
</span>



</div>


</section>









{/* CTA */}



<section className={styles.cta}>


<FontAwesomeIcon icon={faRocket}/>


<h2>

Ready To Build Your Mobile Application?

</h2>



<p>

Partner with Inter-Link Tech, a Kampala based
technology company delivering professional mobile
app development, software solutions and digital
transformation services across Uganda and East Africa.

</p>



<a href="/contact">

Start Your Mobile App Project

</a>



</section>





</main>


);


}
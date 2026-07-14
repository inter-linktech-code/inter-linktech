import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faHospital,
faUserDoctor,
faFileMedical,
faMoneyBillWave,
faPills,
faShieldHalved,
faChartLine,
faDatabase,
faCloud,
faMobileScreenButton,
faRobot,
faRocket

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"Hospital Management System Uganda | Healthcare Software Company Kampala | Inter-Link Tech",




description:

"Inter-Link Tech develops hospital management systems in Kampala, Uganda. Our healthcare software solutions help hospitals and clinics manage patients, billing, pharmacy, records and operations across Uganda and East Africa."



};







export default function HospitalManagementSystem(){


return(


<main className={styles.page}>





{/* HERO */}



<section className={styles.hero}>


<div className={styles.icon}>

<FontAwesomeIcon icon={faHospital}/>

</div>




<p className={styles.badge}>

Healthcare Software Solutions Uganda

</p>





<h1>

Smart Hospital Management Systems

<br/>

For Modern Healthcare

</h1>




<p>

Inter-Link Tech builds secure hospital management
systems for hospitals, clinics and healthcare
organizations in Kampala, Uganda and across East Africa.

Our solutions improve patient care, automate
operations and provide better healthcare management.

</p>




<div className={styles.buttons}>

<a href="/contact">

Build Your Healthcare System

</a>


</div>



</section>









{/* BENEFITS */}



<section className={styles.section}>


<h2>

Transform Healthcare Operations Digitally

</h2>




<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faUserDoctor}/>


<h3>

Patient Management

</h3>


<p>

Manage patient registration, medical history,
appointments and healthcare records efficiently.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faMoneyBillWave}/>


<h3>

Billing & Payments

</h3>


<p>

Automate invoices, payments, insurance claims
and financial reporting.

</p>


</div>








<div className={styles.card}>


<FontAwesomeIcon icon={faPills}/>


<h3>

Pharmacy Management

</h3>


<p>

Control medicine inventory, prescriptions
and pharmacy operations.

</p>


</div>



</div>


</section>









{/* FEATURES */}



<section className={styles.section}>


<h2>

Hospital System Features

</h2>





<div className={styles.features}>




<div>


<FontAwesomeIcon icon={faFileMedical}/>


<h3>

Electronic Medical Records

</h3>


<p>

Secure digital patient records replacing
manual paperwork.

</p>


</div>








<div>


<FontAwesomeIcon icon={faDatabase}/>


<h3>

Centralized Healthcare Data

</h3>


<p>

Manage departments, patients, staff and
operations from one platform.

</p>


</div>








<div>


<FontAwesomeIcon icon={faChartLine}/>


<h3>

Healthcare Analytics

</h3>


<p>

Generate reports that help management
make informed decisions.

</p>


</div>








<div>


<FontAwesomeIcon icon={faShieldHalved}/>


<h3>

Data Security

</h3>


<p>

Protect sensitive patient information with
secure technology solutions.

</p>


</div>



</div>



</section>









{/* SOLUTIONS */}



<section className={styles.section}>


<h2>

Healthcare Technology Solutions

</h2>




<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faCloud}/>


<h3>

Cloud Healthcare Systems

</h3>


<p>

Access healthcare information securely
from different locations.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faMobileScreenButton}/>


<h3>

Mobile Healthcare Access

</h3>


<p>

Connect doctors, staff and patients
through mobile-friendly platforms.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faRobot}/>


<h3>

Healthcare Automation

</h3>


<p>

Automate repetitive processes and improve
service delivery.

</p>


</div>



</div>



</section>









{/* DEVELOPMENT PROCESS */}



<section className={styles.processSection}>


<h2>

Our Healthcare Software Development Process

</h2>




<div className={styles.process}>


<div>


<h3>

01. Healthcare Analysis

</h3>


<p>

We understand your hospital workflow,
departments and operational requirements.

</p>


</div>






<div>


<h3>

02. System Architecture

</h3>


<p>

We design secure and scalable healthcare
software solutions.

</p>


</div>








<div>


<h3>

03. Development

</h3>


<p>

Our developers build reliable healthcare
systems using modern technologies.

</p>


</div>








<div>


<h3>

04. Deployment & Support

</h3>


<p>

We provide implementation, training and
technical maintenance.

</p>


</div>



</div>


</section>









{/* TECHNOLOGY */}



<section className={styles.tech}>


<h2>

Healthcare Technology Stack

</h2>



<div className={styles.techGrid}>


<span>

Web Applications

</span>


<span>

Cloud Platforms

</span>


<span>

Database Systems

</span>


<span>

Mobile Solutions

</span>


<span>

Automation

</span>


<span>

Cyber Security

</span>



</div>


</section>









{/* CTA */}



<section className={styles.cta}>


<FontAwesomeIcon icon={faRocket}/>



<h2>

Build A Smarter Healthcare System

</h2>



<p>

Partner with Inter-Link Tech, a Kampala based
technology company delivering hospital software,
website development and digital transformation
solutions for healthcare organizations across Uganda
and East Africa.

</p>




<a href="/contact">

Contact Our Technology Team

</a>


</section>






</main>


);


}
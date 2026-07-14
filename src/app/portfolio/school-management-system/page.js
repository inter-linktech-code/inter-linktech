import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faGraduationCap,
faUsers,
faMoneyBillTransfer,
faChartLine,
faFileCircleCheck,
faComments,
faDatabase,
faShieldHalved,
faLaptopCode,
faCloud,
faRocket

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"School Management System Uganda | School Software Company Kampala | Inter-Link Tech",



description:

"Inter-Link Tech develops school management systems in Kampala, Uganda. Our education software solutions help schools manage students, fees, examinations, communication and daily operations across Uganda and East Africa."



};







export default function SchoolManagementSystem(){


return(


<main className={styles.page}>





{/* HERO */}



<section className={styles.hero}>


<div className={styles.icon}>

<FontAwesomeIcon icon={faGraduationCap}/>

</div>



<p className={styles.badge}>

School Management Software Uganda

</p>




<h1>

Smart School Management Systems

<br/>

For Modern Education

</h1>




<p>

Inter-Link Tech builds powerful school management
systems for schools, colleges and universities in
Kampala, Uganda and across East Africa.

Our digital platforms simplify student management,
fees, examinations, communication and administration.

</p>





<div className={styles.buttons}>

<a href="/contact">

Build Your School System

</a>


</div>



</section>









{/* BENEFITS */}



<section className={styles.section}>


<h2>

Transform School Operations Digitally

</h2>



<div className={styles.cards}>



<div className={styles.card}>


<FontAwesomeIcon icon={faUsers}/>


<h3>

Student Management

</h3>


<p>

Manage admissions, student profiles,
classes, attendance and academic records
from one platform.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faMoneyBillTransfer}/>


<h3>

Fees Management

</h3>


<p>

Track payments, invoices, balances and
financial reports efficiently.

</p>


</div>








<div className={styles.card}>


<FontAwesomeIcon icon={faChartLine}/>


<h3>

Academic Reports

</h3>


<p>

Generate examination results, performance
analysis and academic reports.

</p>


</div>



</div>



</section>









{/* FEATURES */}



<section className={styles.section}>


<h2>

School System Features

</h2>




<div className={styles.features}>


<div>


<FontAwesomeIcon icon={faFileCircleCheck}/>


<h3>

Examination Management

</h3>


<p>

Create exams, record marks and generate
professional report cards.

</p>


</div>





<div>


<FontAwesomeIcon icon={faComments}/>


<h3>

Parent Communication

</h3>


<p>

Improve communication between schools,
teachers, students and parents.

</p>


</div>







<div>


<FontAwesomeIcon icon={faDatabase}/>


<h3>

Centralized Records

</h3>


<p>

Securely manage student and institutional
data.

</p>


</div>








<div>


<FontAwesomeIcon icon={faShieldHalved}/>


<h3>

Data Security

</h3>


<p>

Protect important education information
with secure technology solutions.

</p>


</div>



</div>



</section>









{/* WHY INTER-LINK */}



<section className={styles.section}>


<h2>

Why Schools Choose Inter-Link Tech

</h2>



<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faLaptopCode}/>


<h3>

Custom School Software

</h3>


<p>

Systems designed according to each school's
specific operations and requirements.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faCloud}/>


<h3>

Modern Cloud Solutions

</h3>


<p>

Access school information securely anytime
from anywhere.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faRocket}/>


<h3>

Digital Transformation

</h3>


<p>

Helping education institutions in Uganda
move from manual processes to smart systems.

</p>


</div>



</div>


</section>









{/* PROCESS */}



<section className={styles.processSection}>


<h2>

School Software Development Process

</h2>



<div className={styles.process}>


<div>

<h3>

01. Requirement Analysis

</h3>

<p>

We understand your school's workflow,
challenges and goals.

</p>

</div>





<div>

<h3>

02. System Design

</h3>


<p>

We design a simple and efficient platform
for administrators, teachers and students.

</p>

</div>





<div>

<h3>

03. Development

</h3>


<p>

Our developers build secure and scalable
education software.

</p>

</div>





<div>

<h3>

04. Deployment & Support

</h3>


<p>

We provide implementation, training and
technical support.

</p>

</div>



</div>


</section>









{/* TECHNOLOGY */}



<section className={styles.tech}>


<h2>

Education Technology Solutions

</h2>



<div className={styles.techGrid}>


<span>
Web Applications
</span>


<span>
Cloud Systems
</span>


<span>
Database Management
</span>


<span>
Mobile Access
</span>


<span>
Automation
</span>


<span>
Analytics
</span>



</div>



</section>









{/* CTA */}



<section className={styles.cta}>


<FontAwesomeIcon icon={faRocket}/>


<h2>

Build A Smarter School Today

</h2>


<p>

Partner with Inter-Link Tech, a leading technology
company in Kampala Uganda providing school software,
website development and digital transformation
solutions across East Africa.

</p>



<a href="/contact">

Contact Our Team

</a>



</section>





</main>


);


}
import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faDatabase,
faBuilding,
faChartLine,
faUsersGear,
faFileInvoiceDollar,
faBoxesStacked,
faMoneyCheckDollar,
faCloud,
faShieldHalved,
faGear,
faChartPie,
faRocket

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"ERP Software Company Uganda | Business Management Systems Kampala | Inter-Link Tech",



description:

"Inter-Link Tech develops custom ERP systems and business management software in Kampala, Uganda. Our enterprise solutions help companies manage finance, inventory, HR and operations across Uganda and East Africa."



};







export default function ERPManagementSystem(){


return(


<main className={styles.page}>



{/* HERO */}



<section className={styles.hero}>


<div className={styles.icon}>

<FontAwesomeIcon icon={faDatabase}/>

</div>



<p className={styles.badge}>

Enterprise Software Solutions Uganda

</p>




<h1>

Powerful ERP Systems

<br/>

For Growing Businesses

</h1>




<p>

Inter-Link Tech develops custom ERP and business
management systems for companies in Kampala,
Uganda and across East Africa.

Our solutions help organizations automate processes,
manage resources and make better decisions.

</p>




<div className={styles.buttons}>

<a href="/contact">

Build Your ERP System

</a>

</div>



</section>









{/* ERP MODULES */}



<section className={styles.section}>


<h2>

ERP Solutions We Build

</h2>




<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faFileInvoiceDollar}/>


<h3>

Finance Management

</h3>


<p>

Manage accounting, invoices, expenses,
payments and financial reporting.

</p>


</div>








<div className={styles.card}>


<FontAwesomeIcon icon={faBoxesStacked}/>


<h3>

Inventory Management

</h3>


<p>

Track stock levels, suppliers, purchases
and warehouse operations.

</p>


</div>








<div className={styles.card}>


<FontAwesomeIcon icon={faUsersGear}/>


<h3>

HR Management

</h3>


<p>

Manage employees, payroll, attendance
and organizational processes.

</p>


</div>



</div>



</section>









{/* BUSINESS AREAS */}



<section className={styles.section}>


<h2>

Business Operations We Improve

</h2>



<div className={styles.features}>


<div>


<FontAwesomeIcon icon={faBuilding}/>


<h3>

Company Management

</h3>


<p>

Centralize business operations into one
powerful platform.

</p>


</div>







<div>


<FontAwesomeIcon icon={faChartLine}/>


<h3>

Business Analytics

</h3>


<p>

Generate insights through dashboards
and real-time reports.

</p>


</div>







<div>


<FontAwesomeIcon icon={faChartPie}/>


<h3>

Decision Making

</h3>


<p>

Help leaders make informed decisions
using accurate data.

</p>


</div>







<div>


<FontAwesomeIcon icon={faGear}/>


<h3>

Automation

</h3>


<p>

Reduce manual work and improve
business efficiency.

</p>


</div>



</div>


</section>









{/* WHY ERP */}



<section className={styles.section}>


<h2>

Why Businesses Need ERP Systems

</h2>




<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faCloud}/>


<h3>

Cloud Accessibility

</h3>


<p>

Access important business information
anywhere and anytime.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faShieldHalved}/>


<h3>

Secure Business Data

</h3>


<p>

Protect sensitive company information
with modern security practices.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faMoneyCheckDollar}/>


<h3>

Better Financial Control

</h3>


<p>

Monitor revenue, expenses and business
performance effectively.

</p>


</div>



</div>


</section>









{/* DEVELOPMENT PROCESS */}



<section className={styles.processSection}>


<h2>

ERP Development Process

</h2>




<div className={styles.process}>


<div>


<h3>

01. Business Analysis

</h3>


<p>

We study your company workflow,
departments and challenges.

</p>


</div>






<div>


<h3>

02. System Planning

</h3>


<p>

We design ERP modules that match
your business requirements.

</p>


</div>







<div>


<h3>

03. Software Development

</h3>


<p>

Our team develops scalable enterprise
software solutions.

</p>


</div>







<div>


<h3>

04. Deployment & Training

</h3>


<p>

We implement the system and train
your team.

</p>


</div>



</div>


</section>









{/* TECHNOLOGY */}



<section className={styles.tech}>


<h2>

Enterprise Technology Stack

</h2>



<div className={styles.techGrid}>


<span>
Business Applications
</span>


<span>
Cloud Systems
</span>


<span>
Databases
</span>


<span>
APIs Integration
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

Transform Your Business Operations

</h2>



<p>

Work with Inter-Link Tech, a Kampala based
technology company providing ERP software,
custom systems and digital transformation
solutions for businesses across Uganda and East Africa.

</p>




<a href="/contact">

Discuss Your ERP Project

</a>


</section>





</main>


);


}
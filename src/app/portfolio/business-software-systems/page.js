import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faLaptopCode,
  faDatabase,
  faChartLine,
  faGear,
  faUsers,
  faCloud,
  faRocket
} from "@fortawesome/free-solid-svg-icons";


export const metadata = {

  title:
    "Custom Business Software Development Uganda | Enterprise Systems | Inter-Link Tech",

  description:
    "Inter-Link Tech develops custom business software systems in Uganda helping companies automate operations, improve efficiency and manage business processes digitally."

};




export default function BusinessSoftwareSystems(){


return(


<main className={styles.page}>


{/* HERO */}


<section className={styles.hero}>


<div className={styles.icon}>

<FontAwesomeIcon icon={faLaptopCode}/>

</div>



<p className={styles.badge}>

Custom Business Software Development Uganda

</p>




<h1>

Powerful Software Systems

<br/>

Built For Business Growth

</h1>




<p>

Inter-Link Tech creates custom software solutions
for businesses in Uganda and East Africa. We build
secure, scalable and user-friendly systems that
automate operations, improve productivity and
help organizations make better decisions.

</p>



<div className={styles.buttons}>

<a href="/contact">

Build Your Software System

</a>

</div>


</section>







{/* BENEFITS */}


<section className={styles.section}>


<h2>

Why Businesses Need Custom Software

</h2>



<div className={styles.cards}>


<div className={styles.card}>

<FontAwesomeIcon icon={faGear}/>


<h3>

Automate Business Processes

</h3>


<p>

Reduce manual work by creating software
solutions that automate daily business activities,
approvals and workflows.

</p>


</div>





<div className={styles.card}>

<FontAwesomeIcon icon={faChartLine}/>


<h3>

Improve Efficiency

</h3>


<p>

Custom systems help businesses manage
resources, track performance and improve
decision making.

</p>


</div>





<div className={styles.card}>

<FontAwesomeIcon icon={faUsers}/>


<h3>

Designed For Your Business

</h3>


<p>

Unlike generic software, our solutions are
built around your company processes and
specific requirements.

</p>


</div>



</div>


</section>









{/* SYSTEM TYPES */}



<section className={styles.section}>


<h2>

Software Solutions We Develop

</h2>



<div className={styles.process}>


<div>

<FontAwesomeIcon icon={faDatabase}/>

<h3>

Management Systems

</h3>


<p>

Business management platforms for finance,
inventory, employees and operations.

</p>


</div>





<div>

<FontAwesomeIcon icon={faCloud}/>


<h3>

Cloud Applications

</h3>


<p>

Secure online systems accessible from anywhere
with reliable cloud infrastructure.

</p>


</div>





<div>

<FontAwesomeIcon icon={faLaptopCode}/>


<h3>

Web Applications

</h3>


<p>

Modern web-based applications built using
advanced technologies like Next.js and React.

</p>


</div>





<div>

<FontAwesomeIcon icon={faGear}/>


<h3>

Business Automation

</h3>


<p>

Digital solutions that remove repetitive tasks
and increase productivity.

</p>


</div>



</div>


</section>









{/* TECHNOLOGY */}



<section className={styles.tech}>


<h2>

Technologies We Use

</h2>



<div className={styles.techGrid}>


<span>

Next.js

</span>



<span>

React

</span>



<span>

Node.js

</span>



<span>

Database Systems

</span>



<span>

Cloud Services

</span>



<span>

API Integration

</span>


</div>



</section>









{/* RESULTS */}



<section className={styles.results}>


<h2>

Benefits To Your Business

</h2>



<div className={styles.stats}>


<div>

<h3>

↑ Productivity

</h3>

<p>

Better business operations

</p>

</div>




<div>

<h3>

↑ Control

</h3>

<p>

Centralized information management

</p>

</div>





<div>

<h3>

↑ Growth

</h3>

<p>

Technology-driven expansion

</p>

</div>



</div>



</section>









{/* CTA */}



<section className={styles.cta}>


<FontAwesomeIcon icon={faRocket}/>



<h2>

Need Custom Software For Your Business?

</h2>



<p>

Partner with Inter-Link Tech to build reliable
software solutions that transform the way your
business operates.

</p>



<a href="/contact">

Contact Inter-Link Tech

</a>



</section>





</main>


);


}
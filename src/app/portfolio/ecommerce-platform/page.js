import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faCartShopping,
faCreditCard,
faChartLine,
faMobileScreenButton,
faMagnifyingGlassChart,
faBoxOpen,
faShieldHalved,
faRocket,
faDatabase

} from "@fortawesome/free-solid-svg-icons";

export const metadata = {


title:
"E-commerce Website Development Kampala Uganda | Online Stores | Inter-Link Tech",



description:

"Inter-Link Tech develops professional e-commerce websites in Kampala, Uganda. We build secure online stores with payment integration, product management and SEO solutions for businesses across Uganda and East Africa."



};





export default function EcommercePlatform(){


return(


<main className={styles.page}>




{/* HERO */}



<section className={styles.hero}>


<div className={styles.icon}>

<FontAwesomeIcon icon={faCartShopping}/>

</div>



<p className={styles.badge}>

E-Commerce Website Development Kampala

</p>




<h1>

Powerful Online Stores

<br/>

Built To Sell

</h1>




<p>

Inter-Link Tech creates modern e-commerce websites
for businesses in Kampala, Uganda and across East Africa.
Our online stores are designed to increase sales,
improve customer experience and help businesses
operate successfully in the digital marketplace.

</p>




<div className={styles.buttons}>

<a href="/contact">

Build Your Online Store

</a>

</div>



</section>









{/* BENEFITS */}



<section className={styles.section}>


<h2>

Why Choose Our E-Commerce Solutions?

</h2>



<div className={styles.cards}>



<div className={styles.card}>


<FontAwesomeIcon icon={faCreditCard}/>


<h3>

Secure Payments

</h3>


<p>

We integrate reliable payment solutions that allow
customers to purchase products conveniently online.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faBoxOpen}/>


<h3>

Product Management

</h3>


<p>

Manage products, categories, inventory and orders
through easy-to-use digital platforms.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faChartLine}/>


<h3>

Increase Sales

</h3>


<p>

Conversion-focused designs help businesses attract
customers and generate more revenue.

</p>


</div>



</div>



</section>









{/* FEATURES */}




<section className={styles.section}>


<h2>

Complete E-Commerce Website Features

</h2>



<div className={styles.features}>


<div>

<FontAwesomeIcon icon={faMobileScreenButton}/>

<h3>

Mobile Shopping Experience

</h3>

<p>

Fast responsive online stores optimized for phones,
tablets and computers.

</p>

</div>




<div>

<FontAwesomeIcon icon={faMagnifyingGlassChart}/>

<h3>

SEO Optimized Stores

</h3>


<p>

Built with Google visibility in mind to help customers
find your products online.

</p>


</div>





<div>

<FontAwesomeIcon icon={faDatabase}/>

<h3>

Business Data Management

</h3>


<p>

Organized product, customer and sales information
to support business decisions.

</p>


</div>





<div>

<FontAwesomeIcon icon={faShieldHalved}/>

<h3>

Secure Platforms

</h3>


<p>

Protection-focused development to keep your business
and customer data safe.

</p>


</div>



</div>


</section>









{/* PROCESS */}



<section className={styles.processSection}>


<h2>

Our E-Commerce Development Process

</h2>




<div className={styles.process}>


<div>

<h3>

01. Business Analysis

</h3>


<p>

We understand your products, customers and goals
before creating your online store.

</p>

</div>





<div>

<h3>

02. Store Design

</h3>


<p>

We design premium shopping experiences focused
on usability and conversions.

</p>

</div>






<div>

<h3>

03. Development

</h3>


<p>

We build scalable e-commerce systems using modern
technology frameworks.

</p>

</div>







<div>

<h3>

04. Launch & Growth

</h3>


<p>

We optimize performance, SEO and support your
business growth after launch.

</p>

</div>



</div>


</section>









{/* TECHNOLOGY */}



<section className={styles.tech}>


<h2>

E-Commerce Technologies

</h2>


<div className={styles.techGrid}>


<span>

React

</span>


<span>

Next.js

</span>


<span>

Payment Integration

</span>


<span>

Database Systems

</span>


<span>

SEO Optimization

</span>


</div>


</section>









{/* CTA */}



<section className={styles.cta}>


<FontAwesomeIcon icon={faRocket}/>


<h2>

Ready To Sell Online?

</h2>


<p>

Work with Inter-Link Tech, a trusted website design
and software development company in Kampala,
Uganda building modern e-commerce solutions
for businesses across East Africa.

</p>



<a href="/contact">

Start Your E-Commerce Project

</a>


</section>





</main>


);


}
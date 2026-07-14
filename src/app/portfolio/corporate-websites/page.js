import styles from "./page.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


import {

faGlobe,
faCode,
faMobileScreen,
faMagnifyingGlassChart,
faChartLine,
faRocket,
faUsers,
faLaptopCode

} from "@fortawesome/free-solid-svg-icons";




export const metadata = {


title:
"Corporate Website Design Kampala Uganda | Business Website Developers | Inter-Link Tech",



description:

"Inter-Link Tech designs professional corporate websites in Kampala, Uganda. We build fast, SEO-friendly business websites that help companies across Uganda and East Africa attract customers, generate leads and grow online."



};





export default function CorporateWebsite(){


return(


<main className={styles.page}>


{/* HERO */}


<section className={styles.hero}>


<div className={styles.icon}>

<FontAwesomeIcon icon={faGlobe}/>

</div>



<p className={styles.badge}>

Corporate Website Development Kampala

</p>



<h1>

Professional Business Websites

<br/>

Built For Growth

</h1>



<p>


Inter-Link Tech is a leading website design company
in Kampala, Uganda helping businesses build modern,
fast and SEO optimized corporate websites that improve
visibility, generate leads and create strong digital brands
across Uganda and East Africa.


</p>



<div className={styles.buttons}>


<a href="/contact">

Start Your Website Project

</a>


</div>


</section>








{/* WHY CORPORATE WEBSITE */}



<section className={styles.section}>


<h2>

Why Businesses Need Professional Websites

</h2>



<div className={styles.cards}>


<div className={styles.card}>


<FontAwesomeIcon icon={faUsers}/>


<h3>

Build Customer Trust

</h3>


<p>

A professional website gives your company credibility
and helps customers understand your products and
services before making decisions.

</p>


</div>





<div className={styles.card}>


<FontAwesomeIcon icon={faMagnifyingGlassChart}/>


<h3>

Improve Google Visibility

</h3>


<p>

Our websites are built with SEO best practices
to help businesses compete for searches in Kampala,
Uganda and East Africa.

</p>


</div>







<div className={styles.card}>


<FontAwesomeIcon icon={faChartLine}/>


<h3>

Generate More Leads

</h3>


<p>

We design websites focused on conversions,
helping visitors become customers.

</p>


</div>



</div>


</section>









{/* SERVICES */}



<section className={styles.section}>


<h2>

Our Corporate Website Development Process

</h2>



<div className={styles.process}>


<div>

<h3>

01. Strategy & Planning

</h3>


<p>

We understand your business goals, customers
and industry before designing your website.

</p>


</div>




<div>

<h3>

02. UI/UX Design

</h3>


<p>

We create modern interfaces that provide
excellent user experiences on all devices.

</p>


</div>





<div>

<h3>

03. Development

</h3>


<p>

Using modern technologies like Next.js and React,
we build fast, secure and scalable websites.

</p>


</div>





<div>

<h3>

04. SEO Optimization

</h3>


<p>

Every website is structured for Google ranking,
performance and online growth.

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
<FontAwesomeIcon icon={faCode}/>
Next.js
</span>



<span>
<FontAwesomeIcon icon={faLaptopCode}/>
React
</span>




<span>
SEO
</span>



<span>
Google Analytics
</span>



<span>
Responsive Design
</span>


</div>


</section>









{/* RESULTS */}



<section className={styles.results}>


<h2>

Digital Results For Businesses

</h2>



<div className={styles.stats}>


<div>

<h3>

↑ Visibility

</h3>

<p>

Improved online presence

</p>

</div>




<div>

<h3>

↑ Leads

</h3>

<p>

More customer enquiries

</p>

</div>




<div>

<h3>

↑ Growth

</h3>

<p>

Better business performance

</p>

</div>



</div>


</section>









{/* CTA */}



<section className={styles.cta}>


<FontAwesomeIcon icon={faRocket}/>


<h2>

Need A Professional Website In Kampala?

</h2>


<p>

Partner with Inter-Link Tech, a trusted technology
company in Uganda delivering websites, software
solutions and digital transformation services.

</p>



<a href="/contact">

Contact Inter-Link Tech

</a>



</section>





</main>


);


}
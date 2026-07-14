import styles from "./page.module.css";

import PortfolioCards from "./PortfolioCards";


export const metadata = {

  title:
    "Website Design Portfolio Uganda | Inter-Link Tech Projects | Software Solutions",

  description:
    "Explore Inter-Link Tech portfolio of professional website designs, custom software systems, mobile applications, SEO solutions and digital transformation projects built for businesses in Uganda and East Africa."

};



export default function PortfolioPage(){


return (

<main className={styles.portfolio}>


<section className={styles.hero}>


<p className={styles.badge}>
🚀 Our Portfolio
</p>



<h1>

Digital Solutions

<br/>

That Deliver Business Growth

</h1>



<p>

Inter-Link Tech is a leading website design and
software development company in Uganda creating
high-performance websites, custom systems,
mobile applications and digital solutions for
businesses across Uganda and East Africa.

</p>


</section>




<PortfolioCards />





<section className={styles.seoSection}>


<h2>

Building Digital Experiences For Uganda Businesses

</h2>



<p>

From startups and SMEs to schools, healthcare
organizations and enterprises, Inter-Link Tech
creates technology solutions that improve
efficiency, increase visibility and help businesses
compete in the digital economy.

</p>


</section>






<section className={styles.cta}>


<h2>

Have A Digital Project In Mind?

</h2>



<p>

Let's build a modern website, software system
or digital solution that moves your business forward.

</p>



<a
href="/contact"
className={styles.button}
>

Start Your Project

</a>


</section>



</main>

);

}
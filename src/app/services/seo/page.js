import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
faSearch,
faChartLine,
faGlobe,
faRankingStar,
faMagnifyingGlassChart,
faCode,
faLink,
faFileLines,
faBullhorn,
faUsers,
faBuilding,
faGraduationCap,
faHospital,
faStore,
faShieldHalved,
faCircleCheck,
faRocket,
faGear,
faLightbulb,
faHeadset

} from "@fortawesome/free-solid-svg-icons";

export const metadata = {
title:

"SEO Company Uganda | Google Ranking Services | Inter-Link Tech",
description:
"Inter-Link Tech provides professional SEO and Google optimization services in Uganda to help businesses improve search rankings, attract customers and grow online.",
keywords:[

"SEO Company Uganda",
"SEO Services Kampala",
"Google Ranking Uganda",
"Search Engine Optimization",
"Digital Marketing Uganda",
"Inter-Link Tech"
],
openGraph:{
    
title:
"SEO & Google Optimization Services | Inter-Link Tech",
description:
"Improve your Google visibility with professional SEO strategies designed to increase traffic and business growth.",
url:
"https://inter-linktech.com/services/seo-google-optimization",

siteName:
"Inter-Link Tech",
type:
"website"
}

};

const seoServices=[
{
icon:faSearch,
title:
"SEO Audit & Analysis",
description:
"We analyze your website performance, keywords, technical issues and opportunities for improvement."

},




{


icon:faRankingStar,


title:

"Google Ranking Optimization",


description:

"We optimize your website to improve visibility and achieve better positions on Google search results."

},




{


icon:faFileLines,


title:

"Content Optimization",


description:

"We create and optimize valuable content that attracts visitors and improves search rankings."

},




{


icon:faLink,


title:

"Link Building",


description:

"We develop quality backlink strategies that increase website authority and trust."

},




{


icon:faCode,


title:

"Technical SEO",


description:

"We improve website speed, structure, security and technical performance for search engines."

},




{


icon:faMagnifyingGlassChart,


title:

"SEO Reporting",


description:

"We provide performance reports showing traffic, rankings and growth improvements."

}



];








const seoBenefits=[


"Increase Google visibility",

"Generate qualified website traffic",

"Reach more customers online",

"Improve brand credibility",

"Increase business enquiries",

"Outperform competitors",

"Build long-term online presence",

"Improve website performance",

"Target local customers",

"Grow digital revenue"



];








export default function SEOOptimizationPage(){



return(



<main className={styles.page}>







{/* ================= HERO ================= */}




<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>





<div className={styles.heroContent}>



<p className={styles.badge}>

SEO & Google Optimization

</p>





<h1>


Dominate Google Search


<span>

Grow Your Business Online

</span>


</h1>







<p className={styles.heroText}>


Having a beautiful website is not enough.
Your customers need to find you when they search
online. Our SEO services help businesses improve
their Google visibility and attract more customers.


</p>







<p className={styles.heroText}>


Inter-Link Tech provides professional search engine
optimization strategies designed for companies,
schools, organizations and businesses across Uganda
and East Africa.


</p>







<div className={styles.heroButtons}>



<Link

href="/contact"

className={styles.primaryBtn}

>


Improve My Rankings

</Link>







<Link

href="/portfolio"

className={styles.secondaryBtn}

>


View Results

</Link>




</div>






</div>









<div className={styles.heroCard}>


<h3>

Why SEO Matters

</h3>





<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

More Google Visibility

</li>




<li>

<FontAwesomeIcon icon={faCircleCheck}/>

More Website Visitors

</li>




<li>

<FontAwesomeIcon icon={faCircleCheck}/>

More Customer Leads

</li>




<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Higher Brand Trust

</li>




<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Long-Term Growth

</li>




<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Competitive Advantage

</li>



</ul>



</div>






</div>


</section>








{/* ================= INTRODUCTION ================= */}




<section className={styles.introduction}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

SEO Experts Uganda

</span>





<h2>

Increase Your Visibility On Google

</h2>







<p>


Search Engine Optimization helps your website
appear when potential customers search for your
products and services.


</p>







<p>


Our SEO experts combine technical optimization,
keyword research, content strategies and Google
best practices to help your business attract the
right audience.


</p>



</div>


</div>


</section>







{/* ================= SEO SERVICES ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our SEO Services

</span>





<h2>

Complete Google Optimization Solutions

</h2>





<p>


We provide end-to-end SEO services that improve
your website rankings, traffic and online authority.


</p>



</div>







<div className={styles.grid}>


{seoServices.map((item,index)=>(



<div

key={index}

className={styles.card}

>



<div className={styles.icon}>


<FontAwesomeIcon icon={item.icon}/>


</div>





<h3>

{item.title}

</h3>





<p>

{item.description}

</p>




</div>



))}





</div>


</div>


</section>



{/* ================= WHY SEO ================= */}



<section className={styles.whySEO}>


<div className={styles.container}>



<div className={styles.sectionHeading}>


<span>

Business Growth Through SEO

</span>





<h2>

Why Your Business Needs SEO

</h2>






<p>


Millions of people search on Google every day.
SEO helps your business appear in front of the
right customers at the right time.


</p>



</div>








<div className={styles.benefitsGrid}>


{seoBenefits.map((item,index)=>(



<div

key={index}

className={styles.benefitCard}

>



<FontAwesomeIcon

icon={faCircleCheck}

className={styles.check}

/>





<span>

{item}

</span>



</div>



))}



</div>








<div className={styles.featureGrid}>





<div className={styles.featureCard}>


<FontAwesomeIcon icon={faGlobe}/>




<h3>

Local SEO

</h3>





<p>


We help businesses appear in local Google searches,
Google Maps and location-based customer searches.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faChartLine}/>





<h3>

Increase Traffic

</h3>





<p>


Our strategies attract targeted visitors who are
actively searching for your products and services.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faBullhorn}/>





<h3>

Brand Visibility

</h3>





<p>


Improve your online reputation and make your
business easier to discover.


</p>



</div>





</div>



</div>


</section>









{/* ================= INDUSTRIES ================= */}





<section className={styles.industries}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Industries We Help

</span>






<h2>

SEO Solutions For Different Businesses

</h2>






<p>


We create SEO strategies for different industries
based on their customers, goals and competition.


</p>



</div>









<div className={styles.industryGrid}>






<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>





<h3>

Companies

</h3>






<p>


Increase online visibility, generate leads and
attract more customers.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>





<h3>

Schools & Education

</h3>






<p>


Help parents discover your institution through
Google searches.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>





<h3>

Healthcare

</h3>






<p>


Improve visibility for clinics, hospitals,
pharmacies and health services.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faStore}/>





<h3>

E-Commerce

</h3>






<p>


Increase product visibility and attract online
buyers.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faUsers}/>





<h3>

NGOs & Organizations

</h3>






<p>


Improve awareness, reach and online engagement.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faRocket}/>





<h3>

Startups

</h3>






<p>


Build a strong online foundation and compete
digitally.


</p>



</div>





</div>


</div>


</section>









{/* ================= SEO PROCESS ================= */}





<section className={styles.process}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our SEO Process

</span>






<h2>

How We Improve Your Google Ranking

</h2>






<p>


Our structured SEO process focuses on sustainable
growth and measurable results.


</p>



</div>









<div className={styles.timeline}>





<div className={styles.step}>


<span>

01

</span>





<h3>

SEO Audit

</h3>






<p>


We analyze your website, competitors, keywords
and technical performance.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>





<h3>

Keyword Research

</h3>






<p>


We identify valuable search terms your customers
use on Google.


</p>



</div>








<div className={styles.step}>


<span>

03

</span>





<h3>

Website Optimization

</h3>






<p>


We improve pages, content, speed and technical
SEO factors.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>





<h3>

Content Strategy

</h3>






<p>


We create useful content that improves rankings
and attracts visitors.


</p>



</div>








<div className={styles.step}>


<span>

05

</span>





<h3>

Monitoring

</h3>






<p>


We track rankings, traffic and performance to
measure progress.


</p>



</div>








<div className={styles.step}>


<span>

06

</span>





<h3>

Continuous Growth

</h3>






<p>


We continuously improve your SEO strategy as
Google changes.

</p>

</div>
</div>
</div>

</section>



{/* ================= SEO TOOLS & TECHNOLOGIES ================= */}



<section className={styles.technologies}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

SEO Tools & Technologies

</span>





<h2>

Modern SEO Strategies Powered By Data

</h2>





<p>


We use professional SEO tools and proven strategies
to analyze performance, discover opportunities and
improve rankings.


</p>



</div>









<div className={styles.techGrid}>





<div className={styles.techCard}>


<FontAwesomeIcon icon={faMagnifyingGlassChart}/>




<h3>

Keyword Research

</h3>






<p>


Finding valuable search terms that bring customers
who are ready to engage with your business.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faChartLine}/>





<h3>

Analytics & Reporting

</h3>






<p>


Tracking traffic, rankings, visitors and business
growth through detailed reports.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faCode}/>





<h3>

Technical Optimization

</h3>






<p>


Improving website structure, speed, security and
search engine accessibility.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faFileLines}/>





<h3>

SEO Content

</h3>






<p>


Creating valuable content that answers customer
questions and improves visibility.


</p>



</div>





</div>



</div>


</section>









{/* ================= WHY CHOOSE US ================= */}





<section className={styles.whyChoose}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Why Inter-Link Tech

</span>





<h2>

Your Trusted SEO Partner In Uganda

</h2>






<p>


We combine technical expertise, creativity and
business understanding to deliver SEO solutions
that create measurable growth.


</p>



</div>









<div className={styles.chooseGrid}>






<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faLightbulb}/>





<h3>

Business Focused SEO

</h3>






<p>


We focus on strategies that generate customers,
leads and business results.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRankingStar}/>





<h3>

Google Ranking Expertise

</h3>






<p>


We follow modern SEO practices designed around
Google search requirements.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faShieldHalved}/>





<h3>

Safe SEO Practices

</h3>






<p>


We use ethical optimization methods that build
long-term online success.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>





<h3>

Ongoing Support

</h3>






<p>


We monitor performance and continue improving
your SEO strategy.


</p>



</div>





</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Ready To Rank Higher On Google?

</h2>





<p>


Get professional SEO services that help your
business become more visible, attract customers
and grow online.


</p>







<div className={styles.ctaButtons}>




<Link

href="/contact"

className={styles.primaryBtn}

>


Start SEO Project

</Link>








<Link

href="/services"

className={styles.secondaryBtn}

>


View All Services

</Link>





</div>


</div>


</section>









{/* ================= FAQ ================= */}





<section className={styles.faq}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

FAQs

</span>





<h2>

SEO Frequently Asked Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

How long does SEO take?

</h3>






<p>


SEO is a long-term strategy. Results depend on
competition, website condition and target keywords.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can SEO improve my Google ranking?

</h3>






<p>


Yes. Professional SEO improves website quality,
visibility and search engine performance.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you provide local SEO?

</h3>






<p>


Yes. We help businesses improve visibility on
Google Maps and local searches.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you offer monthly SEO support?

</h3>






<p>


Yes. We provide continuous monitoring,
optimization and reporting.


</p>



</div>





</div>


</div>


</section>









{/* ================= RELATED SERVICES ================= */}





<section className={styles.relatedServices}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Explore More

</span>





<h2>

Related Services

</h2>



</div>









<div className={styles.relatedGrid}>






<Link

href="/services/website-development"

className={styles.relatedCard}

>


<h3>

Website Development

</h3>






<p>


Professional websites optimized for performance
and search visibility.


</p>



</Link>








<Link

href="/services/digital-marketing"

className={styles.relatedCard}

>


<h3>

Digital Marketing

</h3>

<p>


Grow your brand through online marketing
strategies.


</p>

</Link>

<Link
href="/services/ai-automation"
className={styles.relatedCard}

>

<h3>
AI Automation
</h3>

<p>


Use intelligent technology to improve business
operations.

</p>

</Link>

</div>
</div>
</section>
</main>
);
}
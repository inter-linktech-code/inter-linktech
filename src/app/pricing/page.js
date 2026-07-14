import styles from "./page.module.css";


export const metadata = {

  title:
  "Website Design Packages Uganda | Inter-Link Tech Pricing",

  description:
  "Explore Inter-Link Tech website design packages, software systems and digital solutions pricing for businesses in Uganda and East Africa."

};





const websitePackages = [

{
name:"Starter Website",

price:"UGX 750,000",

description:
"Perfect for small businesses getting online quickly.",

features:[
"1-3 pages",
"Mobile responsive",
"Basic SEO",
"Contact form"
]

},



{
name:"Business Website",

price:"UGX 1,500,000",

popular:true,

description:
"Ideal for growing businesses that need leads and visibility.",

features:[
"5-10 pages",
"Advanced UI/UX",
"SEO optimization",
"Analytics"
]

},



{
name:"Premium Website",

price:"UGX 2,600,000",

description:
"High-performance websites designed to convert visitors.",

features:[
"Custom design",
"Speed optimization",
"Funnels",
"Integrations"
]

},



{
name:"Enterprise Website",

price:"UGX 3,750,000",

description:
"Built for large businesses needing automation.",

features:[
"Unlimited pages",
"Custom systems",
"Automation",
"Support"
]

}

];







const systems = [

{
name:"School Management System",

price:"UGX 1,800,000/month",

description:
"Manage students, fees, exams, and communication in one system.",

features:[
"Student records & registration",
"Fees tracking & reports",
"Exam & grading system",
"Parent SMS notifications"
]

},



{
name:"Hospital Management System",

price:"UGX 3,750,000/month",

description:
"Streamline patient care, billing, and hospital operations.",

features:[
"Patient records & history",
"Billing & insurance",
"Appointment scheduling",
"Pharmacy management"
]

},




{
name:"Supermarket System",

price:"UGX 900,000/month",

description:
"Track sales, inventory, and automate retail operations.",

features:[
"POS system",
"Inventory tracking",
"Sales reports",
"Receipt generation"
]

},




{
name:"Hotel Management System",

price:"UGX 2,430,000/month",

description:
"Manage bookings, rooms, and customer experiences easily.",

features:[
"Room booking system",
"Guest management",
"Billing & invoices",
"Reports"
]

},




{
name:"ERP System",

price:"UGX 6,000,000/month",

description:
"Full business automation across finance, HR and operations.",

features:[
"Finance",
"HR",
"Inventory",
"Analytics dashboard"
]

}


];








function PricingCard({item,system}){


return(


<div className={styles.card}>


<h2>

{item.name}

</h2>



<h3>

{item.price}

</h3>




<p>

{item.description}

</p>




<ul>

{
item.features.map((feature,index)=>(

<li key={index}>

✔ {feature}

</li>

))

}

</ul>





<button>

{
system
?
"Deploy This System"
:
"Start Growing"
}


</button>



</div>


)


}









export default function PricingPage(){


return(


<main className={styles.pricing}>


<section className={styles.hero}>


<p className={styles.badge}>

Pricing Plans

</p>



<h1>

Technology Solutions

<br/>

Built Around Your Goals

</h1>




<p>

Choose the right digital solution for your business.
From websites to complete business management systems,
Inter-Link Tech builds technology that delivers growth.

</p>



</section>







<section className={styles.section}>


<h2>

Website Packages

</h2>



<div className={styles.cards}>


{

websitePackages.map((item,index)=>(

<PricingCard

key={index}

item={item}

/>

))

}


</div>


</section>









<section className={styles.section}>


<h2>

Business Software Systems

</h2>



<div className={styles.cards}>


{

systems.map((item,index)=>(

<PricingCard

key={index}

item={item}

system={true}

/>

))

}


</div>


</section>





<section className={styles.faq}>

<h2>
Frequently Asked Questions
</h2>


<div className={styles.faqGrid}>


<div className={styles.faqItem}>

<h3>
Why choose Inter-Link Tech?
</h3>

<p>
We deliver custom-built systems tailored to your business goals with focus on performance, scalability and long-term support.
</p>

</div>



<div className={styles.faqItem}>

<h3>
How do you provide services?
</h3>

<p>
We work closely with clients from planning and design to development, testing and deployment.
</p>

</div>



<div className={styles.faqItem}>

<h3>
Can I participate in the ideas and design?
</h3>

<p>
Yes. We involve clients in brainstorming so the final solution matches their vision and business requirements.
</p>

</div>



<div className={styles.faqItem}>

<h3>
How are you affordable compared to others?
</h3>

<p>
We use optimized development processes and modern frameworks to reduce costs while maintaining quality.
</p>

</div>


</div>


</section>



<section className={styles.finalCta}>

<h2>
Ready To Start Your Project?
</h2>


<p>
Let's build a website or software solution that grows your business.
</p>


<a href="/contact">
Get Started
</a>


</section>



</main>


);


}
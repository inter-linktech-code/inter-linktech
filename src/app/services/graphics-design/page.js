import Link from "next/link";
import styles from "./page.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {

faPalette,

faPenNib,

faImage,

faLayerGroup,

faLightbulb,

faBullhorn,

faCode,

faDesktop,

faPaintBrush,

faBuilding,

faGraduationCap,

faHospital,

faChurch,

faStore,

faUsers,

faCircleCheck,

faRocket,

faShieldHalved,

faHeadset

} from "@fortawesome/free-solid-svg-icons";





export const metadata = {


title:

"Branding & Graphic Design Uganda | Creative Design Agency | Inter-Link Tech",





description:

"Inter-Link Tech provides professional branding and graphic design services in Uganda including logos, brand identity, marketing materials and digital designs.",





keywords:[

"Branding Agency Uganda",

"Graphic Design Kampala",

"Logo Design Uganda",

"Brand Identity Design",

"Creative Design Services"

]



};









const brandingServices=[



{


icon:faPalette,


title:

"Brand Identity Design",


description:

"We create complete brand identities that communicate your vision, values and personality."

},





{


icon:faPenNib,


title:

"Logo Design",


description:

"We design unique and memorable logos that help your business stand out."

},





{


icon:faImage,


title:

"Marketing Materials",


description:

"Professional posters, flyers, brochures and digital graphics for your business promotion."

},





{


icon:faLayerGroup,


title:

"Visual Design Systems",


description:

"We create consistent design styles across all your digital and physical platforms."

},





{


icon:faDesktop,


title:

"Digital Graphics",


description:

"Modern graphics for websites, social media and online marketing campaigns."

},





{


icon:faBullhorn,


title:

"Brand Promotion Design",


description:

"Creative designs that help businesses attract customers and increase visibility."

}



];









const brandingBenefits=[


"Create a professional image",

"Build customer trust",

"Stand out from competitors",

"Improve brand recognition",

"Strengthen online presence",

"Communicate your message",

"Attract more customers",

"Create consistent branding",

"Support business growth",

"Increase market value"



];









export default function BrandingGraphicDesignPage(){



return(



<main className={styles.page}>


{/* ================= HERO ================= */}



<section className={styles.hero}>


<div className={styles.overlay}></div>





<div className={styles.container}>




<div className={styles.heroContent}>




<p className={styles.badge}>

Branding & Graphic Design

</p>







<h1>


Create A Powerful Brand Identity


<span>

Designs That Make Businesses Stand Out

</span>


</h1>







<p className={styles.heroText}>


Inter-Link Tech helps businesses create strong
visual identities through professional branding,
creative designs and digital graphics.


</p>







<p className={styles.heroText}>


From logos to complete brand systems, we create
design solutions that help organizations communicate
better and connect with their audience.


</p>







<div className={styles.heroButtons}>


<Link

href="/contact"

className={styles.primaryBtn}

>


Build Your Brand

</Link>







<Link

href="/portfolio"

className={styles.secondaryBtn}

>


View Our Designs

</Link>



</div>



</div>









<div className={styles.heroCard}>


<h3>

Why Branding Matters?

</h3>







<ul>



<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Professional Identity

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Customer Trust

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Business Recognition

</li>





<li>

<FontAwesomeIcon icon={faCircleCheck}/>

Better Marketing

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

Creative Branding Experts

</span>







<h2>

Building Brands That Connect With People

</h2>







<p>


A strong brand is more than just a logo. It is
the identity, personality and experience that
customers associate with your business.


</p>







<p>


Inter-Link Tech combines creativity and technology
to create branding solutions that help businesses
build trust, improve visibility and grow.


</p>



</div>


</div>


</section>









{/* ================= BRANDING SERVICES ================= */}





<section className={styles.services}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Branding Solutions

</span>







<h2>

Complete Creative Design Services

</h2>







<p>


We provide professional design solutions for
businesses, organizations and individuals.


</p>



</div>









<div className={styles.grid}>


{brandingServices.map((item,index)=>(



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









{/* ================= WHY BRANDING ================= */}





<section className={styles.whyBranding}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Brand Growth

</span>







<h2>

Why Professional Branding Is Important

</h2>







<p>


Your brand creates the first impression customers
have about your business. Professional design helps
you create credibility and recognition.


</p>



</div>









<div className={styles.benefitsGrid}>


{brandingBenefits.map((item,index)=>(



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


<FontAwesomeIcon icon={faLightbulb}/>







<h3>

Creative Concepts

</h3>







<p>


We develop unique ideas that make your business
identity memorable.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Modern Designs

</h3>







<p>


We create fresh and professional designs that match
modern business standards.


</p>



</div>








<div className={styles.featureCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Brand Consistency

</h3>







<p>


We ensure your brand looks professional across
all platforms.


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

Industries We Design For

</span>







<h2>

Creative Solutions For Every Sector

</h2>







<p>


We create branding and design solutions for
different industries and organizations.


</p>



</div>









<div className={styles.industryGrid}>





<div className={styles.industryCard}>


<FontAwesomeIcon icon={faBuilding}/>







<h3>

Businesses

</h3>







<p>


Professional branding that helps companies build
strong market identities.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faGraduationCap}/>







<h3>

Schools

</h3>







<p>


Creative designs for educational institutions and
learning organizations.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faHospital}/>







<h3>

Healthcare

</h3>







<p>


Trusted visual identities for clinics, hospitals and
health organizations.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faChurch}/>







<h3>

Churches & NGOs

</h3>







<p>


Communication designs that support community
engagement.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faStore}/>







<h3>

Retail Businesses

</h3>







<p>


Brand designs that attract customers and improve
visibility.


</p>



</div>








<div className={styles.industryCard}>


<FontAwesomeIcon icon={faUsers}/>







<h3>

Startups

</h3>







<p>


Professional branding foundations for new businesses.


</p>



</div>





</div>



</div>


</section>



{/* ================= DESIGN PROCESS ================= */}



<section className={styles.process}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Our Design Process

</span>







<h2>

How We Build Powerful Brands

</h2>







<p>


We follow a creative process that transforms
ideas into professional visual identities.


</p>



</div>









<div className={styles.timeline}>





<div className={styles.step}>


<span>

01

</span>







<h3>

Brand Discovery

</h3>







<p>


We understand your business, audience, values and
goals before creating designs.


</p>



</div>








<div className={styles.step}>


<span>

02

</span>







<h3>

Creative Strategy

</h3>







<p>


We develop concepts and design directions that
represent your brand.


</p>



</div>








<div className={styles.step}>


<span>

03

</span>







<h3>

Design Creation

</h3>







<p>


Our designers create logos, graphics and brand
materials using modern design techniques.


</p>



</div>








<div className={styles.step}>


<span>

04

</span>







<h3>

Review & Refinement

</h3>







<p>


We collect feedback and improve designs until they
meet your expectations.


</p>



</div>








<div className={styles.step}>


<span>

05

</span>







<h3>

Brand Delivery

</h3>







<p>


We provide complete brand assets ready for
digital and print use.


</p>



</div>








<div className={styles.step}>


<span>

06

</span>







<h3>

Continuous Support

</h3>







<p>


We support future design needs as your business
continues to grow.


</p>



</div>





</div>


</div>


</section>









{/* ================= DESIGN TOOLS ================= */}





<section className={styles.technologies}>


<div className={styles.container}>


<div className={styles.sectionHeading}>


<span>

Creative Tools

</span>







<h2>

Modern Design Technology

</h2>







<p>


We use professional tools and creative techniques
to deliver high-quality designs.


</p>



</div>









<div className={styles.techGrid}>





<div className={styles.techCard}>


<FontAwesomeIcon icon={faPaintBrush}/>







<h3>

Creative Design

</h3>







<p>


Unique visual concepts created to represent your
business identity.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faCode}/>







<h3>

Digital Branding

</h3>







<p>


Brand assets optimized for websites, applications
and online platforms.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faImage}/>







<h3>

Marketing Graphics

</h3>







<p>


Professional promotional designs for campaigns,
social media and advertising.


</p>



</div>








<div className={styles.techCard}>


<FontAwesomeIcon icon={faLayerGroup}/>







<h3>

Brand Systems

</h3>







<p>


Complete design guidelines that maintain
consistency everywhere.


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

Your Creative Technology Partner

</h2>







<p>


We combine creativity, technology and business
understanding to create brands that deliver impact.


</p>



</div>









<div className={styles.chooseGrid}>





<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faLightbulb}/>







<h3>

Creative Thinking

</h3>







<p>


We create original ideas that help your brand
stand apart.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faRocket}/>







<h3>

Modern Approach

</h3>







<p>


We design brands that match current digital
business standards.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faShieldHalved}/>







<h3>

Professional Quality

</h3>







<p>


We deliver reliable designs that represent your
business professionally.


</p>



</div>








<div className={styles.chooseCard}>


<FontAwesomeIcon icon={faHeadset}/>







<h3>

Client Support

</h3>







<p>


We continue supporting your brand as your needs
change.


</p>



</div>




</div>


</div>


</section>









{/* ================= CTA ================= */}





<section className={styles.cta}>


<div className={styles.container}>


<h2>

Ready To Build Your Brand?

</h2>







<p>


Create a professional identity that helps your
business attract customers and grow.


</p>







<div className={styles.ctaButtons}>




<Link

href="/contact"

className={styles.primaryBtn}

>


Start Branding Project

</Link>







<Link

href="/services"

className={styles.secondaryBtn}

>


Explore Services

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

Branding Questions

</h2>



</div>









<div className={styles.faqGrid}>





<div className={styles.faqCard}>


<h3>

Why is branding important?

</h3>







<p>


Branding helps customers recognize, trust and
connect with your business.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you design logos?

</h3>







<p>


Yes. We create professional logos and complete
brand identities.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Can you redesign an existing brand?

</h3>







<p>


Yes. We improve existing brands with modern
design strategies.


</p>



</div>








<div className={styles.faqCard}>


<h3>

Do you provide digital designs?

</h3>







<p>


Yes. We create graphics for websites, social media
and online marketing.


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

Related Services

</span>







<h2>

Explore More Solutions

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


Professional websites that showcase your brand.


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


Promote your brand and reach more customers.


</p>



</Link>








<Link

href="/services/ecommerce-development"

className={styles.relatedCard}

>


<h3>

E-Commerce Development

</h3>







<p>


Build online stores that convert visitors into
customers.


</p>



</Link>





</div>


</div>


</section>







</main>


);


}
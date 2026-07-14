import styles from "./Footer.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faLinkedin,
  faFacebook,
  faInstagram,
  faXTwitter,
  faWhatsapp
} from "@fortawesome/free-brands-svg-icons";


import {
  faLocationDot,
  faPhone,
  faEnvelope
} from "@fortawesome/free-solid-svg-icons";



export default function Footer() {


return (


<footer className={styles.footer}>


<div className={styles.container}>


{/* COMPANY INFO */}


<div className={styles.brand}>


<h2>

Inter-Link Tech

</h2>



<p>


Inter-Link Tech is a technology company in Uganda
specializing in website design, software development,
mobile applications, SEO, AI automation and digital
solutions for businesses across Uganda and East Africa.


</p>





<div className={styles.socials}>


<a 
href="https://www.linkedin.com/company/inter-linktech/"
target="_blank"
>

<FontAwesomeIcon icon={faLinkedin}/>

</a>





<a 
href="https://facebook.com/inter-linktech/"
target="_blank"
>

<FontAwesomeIcon icon={faFacebook}/>

</a>





<a 
href="https://www.instagram.com/inter_linktech/"
target="_blank"
>

<FontAwesomeIcon icon={faInstagram}/>

</a>





<a 
href="https://x.com/inter_linktech/"
target="_blank"
>

<FontAwesomeIcon icon={faXTwitter}/>

</a>



<a 
href="https://wa.me/256752932498"
target="_blank"
>

<FontAwesomeIcon icon={faWhatsapp}/>

</a>




</div>



</div>









{/* COMPANY LINKS */}


<div className={styles.column}>


<h3>

Company

</h3>


<ul>


<li>
<a href="/">
Home
</a>
</li>


<li>
<a href="/about">
About
</a>
</li>


<li>
<a href="/services">
Services
</a>
</li>



<li>
<a href="/portfolio">
Portfolio
</a>
</li>




<li>
<a href="/blog">
Blog
</a>
</li>




<li>
<a href="/contact">
Contact
</a>
</li>



</ul>


</div>









{/* SERVICES */}



<div className={styles.column}>


<h3>

Services

</h3>



<ul>


<li>
Website Design & Development
</li>


<li>
Custom Software Development
</li>


<li>
SEO & Google Optimization
</li>


<li>
Mobile App Development
</li>


<li>
AI Automation
</li>


<li>
Cyber Security
</li>


</ul>


</div>









{/* CONTACT */}



<div className={styles.column}>


<h3>

Contact

</h3>



<ul className={styles.contact}>


<li>

<FontAwesomeIcon icon={faLocationDot}/>

<br/>

Fair House (Onsitu Building),
<br/>

Nasser Road,
<br/>

Kampala, Uganda

</li>





<li>

<FontAwesomeIcon icon={faWhatsapp}/>

<br/>

+256 752 932498

</li>





<li>

<FontAwesomeIcon icon={faPhone}/>

<br/>

+256 200 910373

</li>





<li>

<FontAwesomeIcon icon={faEnvelope}/>

<br/>

info@inter-linktech.com

</li>



</ul>


</div>





</div>









{/* SEO FOOTER */}



<div className={styles.bottom}>


<p>

© {new Date().getFullYear()} Inter-Link Tech.
All Rights Reserved.

</p>




<p>

Website Design Company Kampala |
Software Development Uganda |
Digital Solutions East Africa

</p>


</div>




</footer>


);


}
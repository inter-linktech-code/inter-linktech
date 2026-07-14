"use client";


import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import styles from "./Navbar.module.css";



export default function Navbar(){


const [open,setOpen] = useState(false);



return(


<header className={styles.header}>


<nav className={styles.navbar}>


{/* LOGO */}


<Link 
href="/"
className={styles.logo}
>


<Image
  src="/images/logo.png"
  alt="Inter-Link Tech Logo"
  width={170}
  height={50}
/>


</Link>





{/* DESKTOP LINKS */}


<ul 
className={`${styles.navLinks} ${open ? styles.active : ""}`}
>


<li>
<Link href="/">
Home
</Link>
</li>



<li>
<Link href="/about">
About
</Link>
</li>



<li>
<Link href="/services">
Services
</Link>
</li>


<li>
<Link href="/portfolio">
Portfolio
</Link>
</li>


<li>
<Link href="/pricing">
Pricing
</Link>
</li>


<li>
<Link href="/blog">
Blog
</Link>
</li>



<li>
<Link href="/contact">
Contact
</Link>
</li>



<li className={styles.mobileButton}>


<Link 
href="/contact"
className={styles.getStarted}
>

Get Started

</Link>


</li>


</ul>






{/* DESKTOP BUTTON */}


<Link

href="/contact"

className={styles.desktopButton}

>

Get Started

</Link>






{/* MOBILE MENU BUTTON */}


<button

className={styles.menu}

onClick={()=>setOpen(!open)}

>


<span></span>
<span></span>
<span></span>


</button>



</nav>


</header>


);


}
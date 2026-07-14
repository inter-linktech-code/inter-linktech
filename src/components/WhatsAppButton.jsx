import styles from "./WhatsAppButton.module.css";


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { 
  faWhatsapp 
} from "@fortawesome/free-brands-svg-icons";



export default function WhatsAppButton(){


return (


<a

href="https://wa.me/256752932498"

target="_blank"

rel="noopener noreferrer"

className={styles.whatsapp}

aria-label="Chat with Inter-Link Tech on WhatsApp"

>


<span className={styles.ring}></span>


<FontAwesomeIcon 

icon={faWhatsapp}

/>


</a>


);


}
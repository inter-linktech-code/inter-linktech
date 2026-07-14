import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Schema from "@/components/seo/Schema";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});


const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});



export const metadata = {

  title:
    "Inter-Link Tech | Top Website Design & Software Development Company Kampala Uganda",

  description:
    "Inter-Link Tech builds modern websites, software solutions and digital experiences in Uganda and East Africa.",


  icons: {

    icon: "/icon.png",

  },

};




export default function RootLayout({ children }) {


  return (

    <html lang="en">

      <body
        className={`${inter.variable} ${spaceGrotesk.variable}`}
      >

        <Schema />

        <Navbar />

        {children}

        <Footer />

        <WhatsAppButton />

      </body>

    </html>

  );

}
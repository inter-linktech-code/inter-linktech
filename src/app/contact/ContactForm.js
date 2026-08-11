"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function ContactForm() {
const [formData, setFormData] = useState({
name: "",
email: "",
phone: "",
service: "",
message: "",
});

const handleChange = (event) => {
const { name, value } = event.target;


setFormData((previous) => ({
  ...previous,
  [name]: value,
}));


};

const handleSubmit = (event) => {
event.preventDefault();


const whatsappNumber = "256752932498";

const message = `


Hello Inter-Link Tech,

I would like to submit a project request.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service Required: ${formData.service}

Project Details:
${formData.message}

Thank you.
`.trim();


const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  message
)}`;

window.open(whatsappURL, "_blank");


};

return ( <div className={styles.formBox}>

  <h2>
    Send Us A Message
  </h2>

  <form onSubmit={handleSubmit}>

    <input
      type="text"
      name="name"
      placeholder="Your Name"
      value={formData.name}
      onChange={handleChange}
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Email Address"
      value={formData.email}
      onChange={handleChange}
      required
    />

    <input
      type="tel"
      name="phone"
      placeholder="Phone Number"
      value={formData.phone}
      onChange={handleChange}
      required
    />

    <select
      name="service"
      value={formData.service}
      onChange={handleChange}
      required
    >
      <option value="">
        Select Service
      </option>

      <option value="Website Design">
        Website Design
      </option>

      <option value="Software Development">
        Software Development
      </option>

      <option value="Mobile Application">
        Mobile Application
      </option>

      <option value="E-Commerce">
        E-Commerce
      </option>

      <option value="SEO Optimization">
        SEO Optimization
      </option>

      <option value="AI Automation">
        AI Automation
      </option>

      <option value="Cyber Security">
        Cyber Security
      </option>

      <option value="ERP / Management System">
        ERP / Management System
      </option>

      <option value="API Development">
        API Development
      </option>

      <option value="Cloud Solutions">
        Cloud Solutions
      </option>

      <option value="UI / UX Design">
        UI / UX Design
      </option>

      <option value="Digital Marketing">
        Digital Marketing
      </option>

      <option value="Graphics Design">
        Graphics Design
      </option>

      <option value="IT Consulting">
        IT Consulting
      </option>
    </select>

    <textarea
      name="message"
      placeholder="Tell us about your project"
      value={formData.message}
      onChange={handleChange}
      rows="6"
      required
    />

    <button type="submit">
      Submit Project Request
    </button>

  </form>

</div>


);
}

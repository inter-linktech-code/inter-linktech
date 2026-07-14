import siteSEO from "./siteSEO";


export default function Schema(){


const schema = {


"@context":
"https://schema.org",


"@type":
"ProfessionalService",


"name":
siteSEO.name,


"url":
siteSEO.url,


"logo":
siteSEO.logo,


"description":
siteSEO.description,



"telephone":
siteSEO.phone,


"email":
siteSEO.email,



"address":{

"@type":
"PostalAddress",


"streetAddress":
siteSEO.address.street,


"addressLocality":
siteSEO.address.city,


"addressCountry":
siteSEO.address.country

},



"areaServed":[

{

"@type":
"Country",

"name":
"Uganda"

},

{

"@type":
"Place",

"name":
"East Africa"

}

],



"serviceType":

siteSEO.services,



"knowsAbout":

siteSEO.industries



};



return (

<script

type="application/ld+json"

dangerouslySetInnerHTML={{

__html:
JSON.stringify(schema)

}}

/>

);


}
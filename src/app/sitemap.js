export default function sitemap() {

const baseUrl = "https://inter-linktech.com";


return [

{
url: baseUrl,
lastModified: new Date(),
},


{
url:`${baseUrl}/about`,
lastModified:new Date(),
},


{
url:`${baseUrl}/services`,
lastModified:new Date(),
},


{
url:`${baseUrl}/portfolio`,
lastModified:new Date(),
},


{
url:`${baseUrl}/pricing`,
lastModified:new Date(),
},


{
url:`${baseUrl}/blog`,
lastModified:new Date(),
},


{
url:`${baseUrl}/contact`,
lastModified:new Date(),
},



];


}


export const dynamic = "force-static";
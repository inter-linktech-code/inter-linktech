"use client";


import { Float } from "@react-three/drei";



const cards=[

"AI Automation",

"Cloud Systems",

"Cyber Security",

"SEO Intelligence",

"Digital Growth"

];



export default function AIDataCards(){


return(

<>


{
cards.map((item,index)=>(


<Float

key={item}

speed={1.5}

floatIntensity={0.8}

rotationIntensity={0.5}

position={[

(index-2)*1.8,

index%2===0 ? 2.8 : -2.8,

0

]}


>


<mesh>


<boxGeometry

args={[1.4,0.35,0.05]}

/>


<meshStandardMaterial

color="#8b5cf6"

transparent

opacity={0.6}

/>


</mesh>


</Float>


))

}


</>


);


}
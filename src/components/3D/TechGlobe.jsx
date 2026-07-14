"use client";


import { Canvas, useFrame } from "@react-three/fiber";

import {
  Sphere,
  Points,
  PointMaterial,
  Line,
  OrbitControls
} from "@react-three/drei";

import { useRef, useMemo } from "react";

import AIDataCards from "./AIDataCards";


function createNetworkPoints(){
const points=[];
for(let i=0;i<500;i++){
const radius=2.25;
const theta=Math.random()*Math.PI*2;
const phi=Math.acos(
(Math.random()*2)-1
);

points.push([


radius * Math.sin(phi) * Math.cos(theta),

radius * Math.sin(phi) * Math.sin(theta),

radius * Math.cos(phi)


]);


}


return points;


}


function NetworkLines({points}){

const lines=[];

for(let i=0;i<80;i++){

const first =
points[Math.floor(Math.random()*points.length)];
const second =
points[Math.floor(Math.random()*points.length)];

lines.push(


<Line

key={i}

points={[first,second]}

color="#a855f7"

lineWidth={0.8}

transparent

opacity={0.35}


/>


);


}


return lines;

}

function AIGlobe(){
const globe = useRef();
const energy = useRef();
const points = useMemo(

()=>createNetworkPoints(),

[]

);


useFrame(({clock})=>{


if(globe.current){


globe.current.rotation.y +=0.0025;


}

if(energy.current){


const pulse =

1 + Math.sin(clock.elapsedTime * 1.5) * 0.03;



energy.current.scale.set(

pulse,

pulse,

pulse

);


}



});

return(


<group ref={globe}>



{/* OUTER AI ENERGY */}


<Sphere

ref={energy}

args={[2.35,64,64]}


>


<meshStandardMaterial


color="#7c3aed"

transparent

opacity={0.12}


/>


</Sphere>

{/* DIGITAL NETWORK GRID */}

<Sphere

args={[2.2,64,64]}


>


<meshStandardMaterial


color="#8b5cf6"

wireframe

transparent

opacity={0.35}


/>


</Sphere>

{/* PINK CORE */}



<Sphere

args={[1.7,64,64]}


>


<meshStandardMaterial


color="#ec4899"
transparent
opacity={0.08}


/>


</Sphere>

{/* AI NODES */}



<Points

positions={points.flat()}

>


<PointMaterial

color="#f0abfc"

size={0.025}

sizeAttenuation


/>


</Points>

{/* CONNECTION NETWORK */}

<NetworkLines points={points}/>

</group>


);


}

function FloatingAIData(){



const particles = useMemo(()=>{


const data=[];


for(let i=0;i<250;i++){


data.push(

(Math.random()-0.5)*12,

(Math.random()-0.5)*12,

(Math.random()-0.5)*12

);


}

return data;


},[]);


return(


<Points positions={particles}>


<PointMaterial


color="#c084fc"

size={0.015}

transparent

opacity={0.8}


/>


</Points>


);


}

export default function TechGlobe(){

return(


<Canvas


camera={{

position:[0,0,8],

fov:50

}}



>


<ambientLight intensity={1}/>

<pointLight

position={[5,5,5]}

color="#a855f7"

intensity={5}


/>


<pointLight

position={[-5,-5,-5]}

color="#ec4899"

intensity={3}


/>


{/* MAIN GLOBE */}


<AIGlobe />

{/* FLOATING PARTICLES */}


<FloatingAIData />

{/* AI INFORMATION CARDS */}


<AIDataCards />


<OrbitControls

enableZoom={false}

enablePan={false}

/>

</Canvas>


);


}
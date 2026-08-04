import {useState} from "react";


export default function PuntosControl(){


const [puntos,setPuntos]=useState(0);



function agregar(){

setPuntos(
puntos+10
);

}



function descontar(){

setPuntos(
puntos-10
);

}



return (

<div className="card">


<h2>
⭐ {puntos} puntos
</h2>


<button
onClick={agregar}
>
+10 puntos
</button>


<button
onClick={descontar}
>
-10 puntos
</button>


</div>

)

}
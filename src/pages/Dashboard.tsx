import {
Users,
Star,
} from "lucide-react";



export default function Dashboard(){


return (

<div>


<h1 className="
text-4xl
font-bold
mb-8
">

TOTALES

</h1>




<div className="
grid
grid-cols-3
gap-6
">





<div className="
bg-white
rounded-2xl
shadow
p-6
"

>

<Users/>

<h2 className="
text-gray-500
mt-4
">

Clientes

</h2>


<p className="
text-4xl
font-bold
">

0

</p>


</div>





<div className="
bg-white
rounded-2xl
shadow
p-6
"

>

<Star/>

<h2 className="
text-gray-500
mt-4
">

Puntos

</h2>


<p className="
text-4xl
font-bold
">

0

</p>



</div>




</div>


</div>


)

}
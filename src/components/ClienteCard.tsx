import { MessageCircle } from "lucide-react";
import type { Cliente } from "../types/cliente";


interface Props {

    cliente: Cliente;

    seleccionar: (cliente: Cliente) => void;

}



export default function ClienteCard(
{
    cliente,
    seleccionar

}: Props
){



function abrirWhatsApp(){


const telefono =

"52" + cliente.whatsapp.replace(/\D/g,"");



window.open(

`https://wa.me/${telefono}`,

"_blank"

);


}





return (

<div

className="
bg-white
rounded-xl
shadow
p-5
hover:shadow-lg
transition
cursor-pointer
"

>



<h2

className="
text-xl
font-bold
mb-3
"

>

{cliente.nombre}

</h2>





<div className="
space-y-2
text-gray-700
">


<p>

📱 {cliente.whatsapp}

</p>


<p>

📅 {cliente.fecha_registro}

</p>



</div>





<div

className="
mt-4
bg-yellow-100
rounded-lg
p-3
"

>


<p className="
text-sm
text-gray-600
">

Puntos acumulados

</p>


<h3 className="
text-3xl
font-bold
"

>

⭐ {cliente.puntos}

</h3>



</div>







<div

className="
flex
gap-3
mt-5
"

>





<button

onClick={(e)=>{


e.stopPropagation();


abrirWhatsApp();


}}

className="
bg-green-600
text-white
px-4
py-2
rounded-lg
flex
items-center
gap-2
hover:bg-green-700
"

>

<MessageCircle size={18}/>

WhatsApp

</button>







<button

onClick={(e)=>{


e.stopPropagation();


seleccionar(cliente);


}}

className="
bg-blue-600
text-white
px-4
py-2
rounded-lg
hover:bg-blue-700
"

>

Ver detalle

</button>






</div>






</div>

)

}
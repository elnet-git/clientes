import {
    useEffect,
    useRef,
    useState
} from "react";


import {
    ArrowLeft,
    MessageCircle,
    Plus,
    Minus,
    Save,
    History,
    Trash2,
    Pencil,
    X
} from "lucide-react";


import type { Cliente } from "../types/cliente";



interface Movimiento{

    id:number;

    cantidad:number;

    fecha:string;

    descripcion:string;

    tipo?:string;

}



interface Props {

    cliente: Cliente;

    regresar: ()=>void;

    onSave?: (
        cliente: Cliente
    )=>void;

}



export default function DetalleCliente(
{
    cliente,
    regresar,
    onSave
    
}:Props){



const [clienteActual,setClienteActual] =
useState<Cliente>(cliente);



const nombreRef =
useRef<HTMLInputElement>(null);

useEffect(()=>{

    const activarFoco = () => {

        window.focus();

    };


    activarFoco();


    document.body.click();


},[]);

const [puntos,setPuntos] =
useState(
    cliente.puntos ?? 0
);



const [cantidad,setCantidad] =
useState("");



const [notas,setNotas] =
useState(
    cliente.notas ?? ""
);



const [historial,setHistorial] =
useState<Movimiento[]>([]);



const [editar,setEditar] =
useState(false);



const [
descripcionMovimiento,
setDescripcionMovimiento
]=useState("");



/*
=================================
MODAL EDITAR HISTORIAL
=================================
*/

const [
mostrarModalEditar,
setMostrarModalEditar
]=useState(false);



const [
movimientoEditar,
setMovimientoEditar
]=useState<Movimiento | null>(null);



const [
descripcionEditar,
setDescripcionEditar
]=useState("");



/*
=================================
MODAL ELIMINAR
=================================
*/

const [
mostrarModalEliminar,
setMostrarModalEliminar
]=useState(false);



const [
movimientoEliminar,
setMovimientoEliminar
]=useState<number | null>(null);



const [
form,
setForm
]=useState({

    nombre:cliente.nombre,

    whatsapp:cliente.whatsapp,

    fecha_registro:cliente.fecha_registro,

    notas:cliente.notas ?? ""

});





/*
=================================
ACTUALIZAR CLIENTE RECIBIDO
=================================
*/

useEffect(()=>{


    setClienteActual(cliente);


    setPuntos(
        cliente.puntos ?? 0
    );


    setNotas(
        cliente.notas ?? ""
    );


    setForm({

        nombre:cliente.nombre,

        whatsapp:cliente.whatsapp,

        fecha_registro:cliente.fecha_registro,

        notas:cliente.notas ?? ""

    });



},[cliente]);





/*
=================================
FOCO AUTOMATICO AL EDITAR
=================================
*/


useEffect(()=>{

    if(!editar) return;


    requestAnimationFrame(()=>{

        nombreRef.current?.focus();

        nombreRef.current?.select();

    });


},[editar]);





/*
=================================
CARGAR HISTORIAL
=================================
*/


useEffect(()=>{

    cargarHistorial();

    window.focus();

},[cliente.id]);




async function cargarHistorial(){


try{


const datos =
await window.api.clientes.historial(
    cliente.id
);



setHistorial(
    datos ?? []
);



}
catch(error){


console.error(
    "Error cargando historial",
    error
);


}



}





/*
=================================
GUARDAR EDICION CLIENTE
=================================
*/


async function guardarEdicion(){


try{


const actualizado={

    ...clienteActual,

    ...form

};



await window.api.clientes.editar({

    id:clienteActual.id,

    nombre:form.nombre,

    whatsapp:form.whatsapp,

    fecha_registro:form.fecha_registro,

    notas:form.notas

});



setClienteActual(
    actualizado
);



setNotas(
    form.notas
);



setEditar(false);



onSave?.(
    actualizado
);



alert(
    "Cliente actualizado"
);



}
catch(error){


console.error(
    error
);


}



}





/*
=================================
WHATSAPP
=================================
*/


function abrirWhatsApp(){


const numero =

clienteActual.whatsapp.replace(
    /\D/g,
    ""
);



window.open(

    `https://wa.me/52${numero}`,

    "_blank"

);



}






/*
=================================
ELIMINAR CLIENTE
=================================
*/


async function eliminarCliente(){



if(
!confirm(
`¿Eliminar a ${clienteActual.nombre}?`
)
)

return;



try{


await window.api.clientes.eliminar(

    clienteActual.id

);



alert(
"Cliente eliminado"
);



regresar();



}
catch(error){


console.error(error);


}



}





/*
=================================
MODIFICAR PUNTOS
=================================
*/


async function modificarPuntos(

tipo:"sumar"|"restar"

){



const valor =
Number(cantidad);



if(
valor<=0
)

return;



if(
!descripcionMovimiento.trim()
){


alert(
"Agrega descripción del movimiento"
);



return;


}





const cambio =

tipo==="sumar"

?

valor

:

-valor;





try{



await window.api.clientes.actualizarPuntos({

    id:clienteActual.id,

    puntos:cambio,

    descripcion:
    descripcionMovimiento,

    cantidad:cambio,

    tipo

});





setPuntos(
    prev=>prev+cambio
);



setCantidad("");



setDescripcionMovimiento("");



await cargarHistorial();



}
catch(error){


console.error(

"Error puntos",

error

);



}



}

/*
=================================
GUARDAR NOTAS CLIENTE
=================================
*/

async function guardarNotas(){


try{


await window.api.clientes.actualizarNotas({

    id:clienteActual.id,

    notas:notas

});



await cargarHistorial();



alert(
    "Nota guardada"
);



}
catch(error){


console.error(error);



}



}







/*
=================================
GUARDAR NOTA EN HISTORIAL
=================================
*/


async function guardarNotaHistorial(){


if(
!notas.trim()
)

return;



try{


await window.api.clientes.guardarNotaHistorial({

    cliente_id:clienteActual.id,

    descripcion:notas,

    cantidad:0

});



setNotas("");



await cargarHistorial();



alert(
    "Nota agregada al historial"
);



}
catch(error){


console.error(error);



}



}







/*
=================================
ABRIR EDITAR HISTORIAL
=================================
*/


function abrirEditarMovimiento(

mov:Movimiento

){



setMovimientoEditar(
    mov
);



setDescripcionEditar(

    mov.descripcion

);



setMostrarModalEditar(
    true
);



}







/*
=================================
GUARDAR EDICION HISTORIAL
=================================
*/


async function guardarEdicionMovimiento(){



if(
!movimientoEditar
)

return;



if(
!descripcionEditar.trim()
)

return;



try{


await window.api.clientes.editarHistorial({

    id:movimientoEditar.id,

    descripcion:descripcionEditar

});



setMostrarModalEditar(false);



setMovimientoEditar(null);



setDescripcionEditar("");



await cargarHistorial();



}
catch(error){



console.error(

"Error editando historial",

error

);



}



}







/*
=================================
ABRIR MODAL ELIMINAR
=================================
*/


function abrirEliminarMovimiento(

id:number

){



setMovimientoEliminar(
    id
);



setMostrarModalEliminar(
    true
);



}







/*
=================================
CONFIRMAR ELIMINAR HISTORIAL
=================================
*/


async function confirmarEliminarMovimiento(){



if(
movimientoEliminar===null
)

return;



try{



await window.api.clientes.eliminarHistorial(

    movimientoEliminar

);



setMostrarModalEliminar(false);



setMovimientoEliminar(null);



await cargarHistorial();



}
catch(error){


console.error(

"Error eliminando historial",

error

);



}



}







return(

<div

className="

p-6

space-y-5

bg-slate-100

min-h-screen

"

>





<button

onClick={regresar}

className="

flex

items-center

gap-2

text-gray-600

hover:text-blue-600

"

>



<ArrowLeft size={20}/>



Volver



</button>







<div


className="

bg-white

rounded-xl

shadow

p-5

flex

justify-between

items-center

"

>



<div>



<h1

className="

text-2xl

font-bold

"

>

{clienteActual.nombre}


</h1>





<p className="text-gray-500">

📅 {clienteActual.fecha_registro}

</p>





<p className="text-gray-500">

📱 {clienteActual.whatsapp}

</p>



</div>





<div


className="

flex

gap-2

"

>



<button


onClick={()=>{


setEditar(true);


}}



className="

bg-blue-600

text-white

px-4

py-2

rounded-lg

flex

gap-2

"

>



<Pencil size={18}/>



Editar



</button>





<button


onClick={abrirWhatsApp}



className="

bg-green-500

text-white

px-4

py-2

rounded-lg

flex

gap-2

"

>



<MessageCircle size={18}/>



WhatsApp



</button>





<button


onClick={eliminarCliente}



className="

bg-red-500

text-white

px-4

py-2

rounded-lg

flex

gap-2

"

>



<Trash2 size={18}/>



Eliminar



</button>



</div>



</div>

{
editar &&

<div

className="

bg-white

rounded-xl

shadow

p-5

space-y-3

"

>





<h2

className="text-xl font-bold"

>

Editar cliente

</h2>







<input


ref={nombreRef}



className="

border

rounded-lg

p-3

w-full

"



value={form.nombre}



onChange={

e=>

setForm({

    ...form,

    nombre:e.target.value

})

}



/>








<input



className="

border

rounded-lg

p-3

w-full

"



value={form.whatsapp}



onChange={

e=>

setForm({

    ...form,

    whatsapp:e.target.value

})

}



/>








<input



type="date"



className="

border

rounded-lg

p-3

w-full

"



value={form.fecha_registro}



onChange={

e=>

setForm({

    ...form,

    fecha_registro:e.target.value

})

}



/>








<textarea



className="

border

rounded-lg

p-3

w-full

h-28

"



value={form.notas}



onChange={

e=>

setForm({

    ...form,

    notas:e.target.value

})

}



/>







<div

className="

flex

gap-3

"

>



<button



onClick={guardarEdicion}



className="

bg-green-600

text-white

px-4

py-2

rounded-lg

flex

gap-2

"

>



<Save size={18}/>



Guardar



</button>








<button



onClick={

()=>{

setEditar(false);

}

}



className="

bg-gray-500

text-white

px-4

py-2

rounded-lg

flex

gap-2

"

>



<X size={18}/>



Cancelar



</button>





</div>





</div>

}








<div

className="

bg-white

rounded-xl

shadow

p-5

"

>





<h2

className="

text-xl

font-bold

mb-4

"

>



⭐ Programa de puntos



</h2>








<div



className="

flex

gap-3

items-center

"

>







<div



className="

text-5xl

font-bold

text-blue-600

"



>

{puntos}



</div>








<input



value={cantidad}



onChange={

e=>

setCantidad(

e.target.value.replace(/\D/g,"")

)

}



className="

border

rounded-lg

p-2

w-28

"



placeholder="Puntos"



/>









<input



value={descripcionMovimiento}



onChange={

e=>

setDescripcionMovimiento(

e.target.value

)

}



className="

border

rounded-lg

p-2

flex-1

"



placeholder="Descripción del movimiento"



/>







<button



onClick={

()=>modificarPuntos("sumar")

}



className="

bg-green-500

text-white

p-3

rounded-lg

"



>



<Plus/>



</button>








<button



onClick={

()=>modificarPuntos("restar")

}



className="

bg-red-500

text-white

p-3

rounded-lg

"



>



<Minus/>



</button>






</div>






</div>
<div

className="

bg-white

rounded-xl

shadow

p-5

"

>





<h2

className="

text-xl

font-bold

mb-3

"

>

Notas del cliente

</h2>






<textarea


value={notas}



onChange={

e=>

setNotas(

e.target.value

)

}



className="

border

rounded-lg

p-3

w-full

h-32

"



placeholder="Escribe notas del cliente..."



/>








<div



className="

flex

gap-3

mt-3

"

>








<button



onClick={guardarNotas}



className="

bg-blue-600

text-white

px-4

py-2

rounded-lg

flex

gap-2

"

>



<Save size={18}/>



Guardar nota



</button>








<button



onClick={guardarNotaHistorial}



className="

bg-purple-600

text-white

px-4

py-2

rounded-lg

flex

gap-2

"



>



<History size={18}/>



Guardar historial



</button>






</div>





</div>









<div



className="

bg-white

rounded-xl

shadow

p-5

"

>





<h2



className="

text-xl

font-bold

flex

gap-2

mb-4

"



>



<History/>



Historial permanente



</h2>









{

historial.length===0

?

<p

className="text-gray-500"

>

No hay registros

</p>

:

historial.map(mov=>(



<div



key={mov.id}



className="

border

rounded-lg

p-4

mb-3

flex

justify-between

items-center

"

>








<div>



<p



className="

font-semibold

"

>



{mov.descripcion}



</p>







<p



className="

text-gray-500

"

>



{mov.fecha}



</p>





</div>









<div



className="

flex

flex-col

items-end

gap-2

"

>







<strong



className={

mov.cantidad >= 0

?

"text-green-600"

:

"text-red-600"

}



>





{

mov.cantidad >= 0

?

"+"

:

""

}





{mov.cantidad}

pts



</strong>









<div



className="

flex

gap-2

"

>








<button



onClick={

()=>abrirEditarMovimiento(mov)

}



className="

bg-blue-500

text-white

px-3

py-1

rounded

flex

gap-1

items-center

"



>



<Pencil size={16}/>



Editar



</button>









<button



onClick={

()=>abrirEliminarMovimiento(mov.id)

}



className="

bg-red-500

text-white

px-3

py-1

rounded

flex

gap-1

items-center

"



>



<Trash2 size={16}/>



Eliminar



</button>







</div>







</div>






</div>



))

}






</div>

{
mostrarModalEditar && movimientoEditar &&

<div

className="

fixed

inset-0

bg-black/40

flex

items-center

justify-center

z-50

"

>



<div

className="

bg-white

rounded-xl

shadow-xl

p-6

w-96

space-y-4

"

>



<h2

className="

text-xl

font-bold

"

>

✏ Editar historial

</h2>







<input



value={descripcionEditar}



onChange={

e=>

setDescripcionEditar(

e.target.value

)

}



className="

border

rounded-lg

p-3

w-full

"



placeholder="Descripción"



/>







<div

className="

flex

justify-end

gap-3

"

>







<button



onClick={

()=>{


setMostrarModalEditar(false);


setMovimientoEditar(null);


setDescripcionEditar("");



}

}



className="

bg-gray-500

text-white

px-4

py-2

rounded-lg

"

>

Cancelar

</button>









<button



onClick={guardarEdicionMovimiento}



className="

bg-blue-600

text-white

px-4

py-2

rounded-lg

"

>

Guardar

</button>







</div>





</div>






</div>

}









{
mostrarModalEliminar &&


<div



className="

fixed

inset-0

bg-black/40

flex

items-center

justify-center

z-50

"



>



<div



className="

bg-white

rounded-xl

shadow-xl

p-6

w-96

space-y-4

"



>





<h2



className="

text-xl

font-bold

"



>



🗑 Eliminar registro



</h2>









<p

className="

text-gray-600

"

>





¿Deseas eliminar este movimiento del historial?





</p>








<div



className="

flex

justify-end

gap-3

"

>









<button



onClick={

()=>{


setMostrarModalEliminar(false);


setMovimientoEliminar(null);



}

}



className="

bg-gray-500

text-white

px-4

py-2

rounded-lg

"

>



Cancelar



</button>









<button



onClick={confirmarEliminarMovimiento}



className="

bg-red-600

text-white

px-4

py-2

rounded-lg

"

>



Eliminar



</button>









</div>







</div>







</div>

}
</div>

);

}
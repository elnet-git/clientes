import { 
    useEffect, 
    useState 
} from "react";
import type { Cliente } from "../types/cliente";
import {
    Search,
    MessageCircle,
    Plus,
    UserRound,
    Star
} from "lucide-react";
import NuevoCliente from "./NuevoCliente";
import DetalleCliente from "./DetalleCliente";
export default function Clientes() {
    const [clientes, setClientes] =
        useState<Cliente[]>([]);
    const [mostrarNuevo, setMostrarNuevo] =
        useState(false);
    const [clienteSeleccionado, setClienteSeleccionado] =
        useState<Cliente | null>(null);
    const [busqueda, setBusqueda] =
        useState("");
    // ==============================
    // CARGAR CLIENTES
    // ==============================
    async function cargarClientes() {
        try {
            const datos =
                await window.api.clientes.listar();
            setClientes(datos);
        } catch(error) {
            console.error(
                "Error cargando clientes",
                error
            );
        }
    }
    // ==============================
    // CARGA INICIAL
    // ==============================
    useEffect(()=>{
        cargarClientes();
    },[]);
    // ==============================
    // WHATSAPP
    // ==============================
    function abrirWhatsApp(numero:string){
        const telefono =
            "52" +
            numero.replace(/\D/g,"");
        window.open(
            `https://wa.me/${telefono}`,
            "_blank"
        );
    }
    // ==============================
    // BUSQUEDA
    // ==============================
    const filtrados =
        clientes.filter(cliente=>{
            const texto =
                busqueda.toLowerCase();
            return (
                cliente.nombre
                .toLowerCase()
                .includes(texto)
                ||
                cliente.whatsapp
                .includes(busqueda)
            );
        });
    // ==============================
    // DETALLE CLIENTE
    // ==============================
    if(clienteSeleccionado){
        return (
            <DetalleCliente
                key={clienteSeleccionado.id}
                cliente={clienteSeleccionado}
                regresar={()=>{
                    setClienteSeleccionado(null);
                    cargarClientes();
                }}
                onSave={()=>{
                    cargarClientes();
                }}
            />
        );
    }
    // ==============================
    // VISTA CLIENTES
    // ==============================
return (

<div 
className="
min-h-screen
bg-slate-100
p-8
"
>

<div
className="
flex
justify-between
mb-8
"
>
<div>

<h1
className="
text-4xl
font-bold
text-slate-800
"
>
⭐ REGISTRO DE CLIENTES
</h1>
<p className="text-gray-500">
Lista de clientes
</p>
</div>

<button
onClick={()=>setMostrarNuevo(true)}
className="
bg-blue-600
text-white
px-5
py-3
rounded-xl
flex
gap-2
items-center
shadow
"
>
<Plus size={20}/>
Nuevo Cliente
</button>
</div> 
<div
className="
bg-white
rounded-2xl
shadow-xl
p-6
"
>
<div
className="
flex
items-center
border
rounded-xl
px-4
mb-6
"
>
<Search size={20}/>
<input
value={busqueda}
onChange={e=>
    setBusqueda(
        e.target.value
    )
}
placeholder="Buscar cliente..."
className="
p-3
w-full
outline-none
"
/>
</div>
<table className="w-full">
<thead>
<tr
className="
border-b
text-left
text-gray-500
"
>
<th className="p-4">
Cliente
</th>
<th>
WhatsApp
</th>
<th>
Puntos
</th>
</tr>
</thead>
<tbody>
{
filtrados.map(cliente=>(

<tr

key={cliente.id}

onClick={(e)=>{

e.stopPropagation();

setClienteSeleccionado(cliente);

}}

className="
border-b
hover:bg-slate-50
cursor-pointer
"
>
<td className="p-4">
<div
className="
flex
items-center
gap-3
"
>
<div
className="
bg-blue-100
p-2
rounded-full
"
>
<UserRound
className="text-blue-600"
/>
</div>
<b>
{cliente.nombre}
</b>
</div>
</td>
<td>
<button
onClick={(e)=>{
e.stopPropagation();
abrirWhatsApp(
    cliente.whatsapp
);
}}
className="
text-green-600
flex
gap-2
items-center
"
>
<MessageCircle size={18}/>
{cliente.whatsapp}
</button>
</td>
<td>
<span
className="
bg-yellow-100
text-yellow-700
px-3
py-1
rounded-full
flex
gap-1
w-fit
"
>
<Star size={15}/>
{cliente.puntos}
</span>
</td>
</tr>
))
}
</tbody>
</table>
</div>

{
    mostrarNuevo && (
        <NuevoCliente
            cerrar={() => {
                setMostrarNuevo(false);
            }}
            actualizado={async () => {
                setMostrarNuevo(false);
                await cargarClientes();
            }}
        />
    )
}
</div>

);

}
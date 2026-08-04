import {
    Users
} from "lucide-react";

import {
    NavLink
} from "react-router-dom";

import type {
    ReactNode
} from "react";


interface Props {

    children: ReactNode;

}



export default function MainLayout(
{
    children
}: Props
){


return (

<div
className="
flex
min-h-screen
bg-slate-100
"
>


{/* MENU LATERAL */}

<aside

className="
w-72
bg-slate-900
text-white
p-6
shadow-xl
"

>


<h1

className="
text-2xl
font-bold
mb-10
"

>

⭐ CLIENTES

</h1>




<nav>


<NavLink

to="/clientes"

className={({isActive})=>`

flex
items-center
gap-3
p-3
rounded-xl
transition

${
isActive
?
"bg-blue-600"
:
"hover:bg-slate-800"
}

`}

>

<Users size={22}/>

Clientes

</NavLink>


</nav>



</aside>





{/* CONTENIDO */}

<main

className="
flex-1
p-8
overflow-auto
"

>

{children}

</main>



</div>

);


}
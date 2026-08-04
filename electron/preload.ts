import {contextBridge,ipcRenderer} from "electron";

contextBridge.exposeInMainWorld(
"api",
{

clientes:{


listar:()=>ipcRenderer.invoke(
"clientes:listar"
),


crear:(cliente:any)=>
ipcRenderer.invoke(
"clientes:crear",
cliente
),
    

editar:(cliente:any)=>
ipcRenderer.invoke(
"clientes:editar",
cliente
),


actualizarNotas:(data:any)=>
ipcRenderer.invoke(
"clientes:actualizarNotas",
data
),


guardarNotaHistorial:(data:any)=>
ipcRenderer.invoke(
"clientes:guardarNotaHistorial",
data
),


eliminar:(id:number)=>
ipcRenderer.invoke(
"clientes:eliminar",
id
),


actualizarPuntos:(data:any)=>
ipcRenderer.invoke(
"clientes:actualizarPuntos",
data
),


historial:(id:number)=>
ipcRenderer.invoke(
"clientes:historial",
id
),


editarHistorial:(data:any)=>
ipcRenderer.invoke(
"clientes:editarHistorial",
data
),


eliminarHistorial:(id:number)=>
ipcRenderer.invoke(
"clientes:eliminarHistorial",
id
),


agregarNota:(data:any)=>
ipcRenderer.invoke(
"clientes:agregarNota",
data
),


notas:(id:number)=>
ipcRenderer.invoke(
"clientes:notas",
id
)


}

}

);
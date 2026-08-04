export {};

declare global{

interface Window{

api:{

clientes:{

listar:()=>Promise<any[]>;

crear:(cliente:any)=>Promise<number>;

editar:(cliente:any)=>Promise<boolean>;

eliminar:(id:number)=>Promise<boolean>;

actualizarNotas:(data:{
    id:number;
    notas:string;
})=>Promise<boolean>;

actualizarPuntos:(data:{
    id:number;
    puntos:number;
    descripcion?:string;
    cantidad?:number;
    tipo?:string;
})=>Promise<boolean>;

historial:(id:number)=>Promise<any[]>;

guardarNotaHistorial:(data:{
    cliente_id:number;
    descripcion:string;
    cantidad?:number;
    tipo?:string;
})=>Promise<boolean>;

agregarNota:(data:{
    cliente_id:number;
    descripcion:string;
})=>Promise<boolean>;

notas:(id:number)=>Promise<any[]>;

editarHistorial:(data:{
    id:number;
    descripcion:string;
})=>Promise<boolean>;

eliminarHistorial:(id:number)=>Promise<boolean>;

};

};

};

}
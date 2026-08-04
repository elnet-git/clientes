import { contextBridge, ipcRenderer } from "electron";
contextBridge.exposeInMainWorld("api", {
    clientes: {
        listar: () => ipcRenderer.invoke("clientes:listar"),
        crear: (cliente) => ipcRenderer.invoke("clientes:crear", cliente),
        editar: (cliente) => ipcRenderer.invoke("clientes:editar", cliente),
        actualizarNotas: (data) => ipcRenderer.invoke("clientes:actualizarNotas", data),
        guardarNotaHistorial: (data) => ipcRenderer.invoke("clientes:guardarNotaHistorial", data),
        eliminar: (id) => ipcRenderer.invoke("clientes:eliminar", id),
        actualizarPuntos: (data) => ipcRenderer.invoke("clientes:actualizarPuntos", data),
        historial: (id) => ipcRenderer.invoke("clientes:historial", id),
        editarHistorial: (data) => ipcRenderer.invoke("clientes:editarHistorial", data),
        eliminarHistorial: (id) => ipcRenderer.invoke("clientes:eliminarHistorial", id),
        agregarNota: (data) => ipcRenderer.invoke("clientes:agregarNota", data),
        notas: (id) => ipcRenderer.invoke("clientes:notas", id)
    }
});

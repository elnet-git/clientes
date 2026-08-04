import { ipcMain } from "electron";
import db from "../../database/sqlite.js";
/*
====================================
LISTAR CLIENTES
====================================
*/
ipcMain.handle("clientes:listar", () => {
    return db.prepare(`
SELECT *
FROM clientes
ORDER BY id DESC
`).all();
});
/*
====================================
CREAR CLIENTE
====================================
*/
ipcMain.handle("clientes:crear", (_, cliente) => {
    try {
        const r = db.prepare(`

INSERT INTO clientes
(
nombre,
whatsapp,
fecha_registro,
puntos,
notas
)

VALUES (?,?,?,?,?)

`).run(cliente.nombre, cliente.whatsapp, cliente.fecha_registro, 0, cliente.notas ?? "");
        return r.lastInsertRowid;
    }
    catch (error) {
        console.error("Error creando cliente", error);
        throw error;
    }
});
/*
====================================
EDITAR CLIENTE
====================================
*/
ipcMain.handle("clientes:editar", (_, cliente) => {
    db.prepare(`

UPDATE clientes SET

nombre=?,

whatsapp=?,

fecha_registro=?,

notas=?

WHERE id=?

`).run(cliente.nombre, cliente.whatsapp, cliente.fecha_registro, cliente.notas ?? "", cliente.id);
    return true;
});
/*
====================================
ACTUALIZAR NOTAS
====================================
*/
ipcMain.handle("clientes:actualizarNotas", (_, data) => {
    db.prepare(`

UPDATE clientes

SET notas=?

WHERE id=?

`).run(data.notas, data.id);
    return true;
});
/*
====================================
GUARDAR NOTA HISTORIAL
====================================
*/
ipcMain.handle("clientes:guardarNotaHistorial", (_, data) => {
    db.prepare(`

INSERT INTO historial_clientes

(
cliente_id,
descripcion,
cantidad
)

VALUES (?,?,?)

`).run(data.cliente_id, `📝 ${data.descripcion}`, data.cantidad ?? 0);
    return true;
});
/*
====================================
ELIMINAR CLIENTE
====================================
*/
ipcMain.handle("clientes:eliminar", (_, id) => {
    try {
        db.prepare(`

DELETE FROM clientes

WHERE id=?

`).run(id);
        return true;
    }
    catch (error) {
        console.error("Error eliminando cliente", error);
        throw error;
    }
});
/*
====================================
ACTUALIZAR PUNTOS
====================================
*/
ipcMain.handle("clientes:actualizarPuntos", (_, data) => {
    try {
        const actualizarPuntos = db.transaction(() => {
            const cliente = db.prepare(`

SELECT puntos

FROM clientes

WHERE id=?

`).get(data.id);
            const puntosActuales = cliente?.puntos ?? 0;
            const cambio = Number(data.puntos);
            const nuevosPuntos = puntosActuales + cambio;
            /*
            ACTUALIZA TOTAL DE PUNTOS
            */
            db.prepare(`

UPDATE clientes

SET puntos=?

WHERE id=?

`).run(nuevosPuntos, data.id);
            /*
            GUARDA MOVIMIENTO DE PUNTOS
            */
            db.prepare(`

INSERT INTO movimientos_puntos

(
cliente_id,
tipo,
cantidad,
descripcion
)

VALUES (?,?,?,?)

`).run(data.id, cambio >= 0
                ?
                    "SUMA"
                :
                    "RESTA", cambio, data.descripcion ??
                "Movimiento de puntos");
            /*
            GUARDA HISTORIAL CLIENTE
            */
            db.prepare(`

INSERT INTO historial_clientes

(
cliente_id,
descripcion,
cantidad
)

VALUES (?,?,?)

`).run(data.id, cambio >= 0
                ?
                    `⭐ Puntos agregados: ${cambio} pts - ${data.descripcion ?? ""}`
                :
                    `⭐ Puntos descontados: ${Math.abs(cambio)} pts - ${data.descripcion ?? ""}`, cambio);
        });
        actualizarPuntos();
        return true;
    }
    catch (error) {
        console.error("Error actualizando puntos", error);
        throw error;
    }
});
/*
====================================
HISTORIAL CLIENTE
====================================
*/
ipcMain.handle("clientes:historial", (_, id) => {
    return db.prepare(`

SELECT

id,

fecha,

descripcion,

cantidad

FROM historial_clientes

WHERE cliente_id=?

ORDER BY id DESC

`).all(id);
});
/*
====================================
EDITAR HISTORIAL
====================================
*/
ipcMain.handle("clientes:editarHistorial", (_, data) => {
    db.prepare(`

UPDATE historial_clientes

SET descripcion=?

WHERE id=?

`).run(data.descripcion, data.id);
    return true;
});
/*
====================================
ELIMINAR HISTORIAL
====================================
*/
ipcMain.handle("clientes:eliminarHistorial", (_, id) => {
    db.prepare(`

DELETE FROM historial_clientes

WHERE id=?

`).run(id);
    return true;
});
/*
====================================
AGREGAR NOTA
====================================
*/
ipcMain.handle("clientes:agregarNota", (_, data) => {
    db.prepare(`

UPDATE clientes

SET notas=?

WHERE id=?

`).run(data.descripcion, data.cliente_id);
    db.prepare(`

INSERT INTO historial_clientes

(
cliente_id,
descripcion,
cantidad
)

VALUES (?,?,?)

`).run(data.cliente_id, `📝 ${data.descripcion}`, 0);
    return true;
});
/*
====================================
NOTAS / HISTORIAL
====================================
*/
ipcMain.handle("clientes:notas", (_, id) => {
    return db.prepare(`

SELECT *

FROM historial_clientes

WHERE cliente_id=?

ORDER BY id DESC

`).all(id);
});

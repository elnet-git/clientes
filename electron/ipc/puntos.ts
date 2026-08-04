import { ipcMain } from "electron";
import db from "../../database/sqlite.js";



ipcMain.handle(
"puntos:historial",
(_, cliente_id:number)=>{


return db.prepare(`

SELECT *

FROM movimientos_puntos

WHERE cliente_id = ?

ORDER BY id DESC

`).all(cliente_id);


}

);




ipcMain.handle(
"puntos:agregar",
(_, datos)=>{


const fecha =
new Date()
.toISOString()
.substring(0,10);



db.prepare(`

INSERT INTO movimientos_puntos

(
cliente_id,
tipo,
cantidad,
motivo,
fecha
)

VALUES
(?,?,?,?,?)

`).run(

datos.cliente_id,

"+",

datos.cantidad,

datos.motivo,

fecha

);





db.prepare(`

UPDATE clientes

SET puntos = puntos + ?

WHERE id = ?

`).run(

datos.cantidad,

datos.cliente_id

);




return true;


}

);





ipcMain.handle(
"puntos:descontar",
(_, datos)=>{


const fecha =
new Date()
.toISOString()
.substring(0,10);



db.prepare(`

INSERT INTO movimientos_puntos

(
cliente_id,
tipo,
cantidad,
motivo,
fecha
)

VALUES
(?,?,?,?,?)

`).run(

datos.cliente_id,

"-",

datos.cantidad,

datos.motivo,

fecha

);




db.prepare(`

UPDATE clientes

SET puntos = puntos - ?

WHERE id = ?

`).run(

datos.cantidad,

datos.cliente_id

);



return true;


}

);
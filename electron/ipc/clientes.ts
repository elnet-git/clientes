import { ipcMain } from "electron";
import db from "../../database/sqlite.js";


ipcMain.handle(
    "clientes:listar",
    () => {

        return db.prepare(`
            SELECT *
            FROM clientes
            ORDER BY id DESC
        `).all();

    }
);



ipcMain.handle(
    "clientes:crear",
    (_, cliente) => {

        const fecha = new Date()
            .toISOString()
            .substring(0,10);


        const resultado = db.prepare(`
            INSERT INTO clientes
            (
                nombre,
                whatsapp,
                fecha_registro,
                puntos
            )
            VALUES
            (?,?,?,?)
        `)
        .run(
            cliente.nombre,
            cliente.whatsapp,
            fecha,
            0
        );


        return resultado.lastInsertRowid;

    }
);
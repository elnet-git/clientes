import db from "./sqlite.js";
export function initDatabase() {
    /*
    =================================
    TABLA CLIENTES
    =================================
    */
    db.prepare(`
    CREATE TABLE IF NOT EXISTS clientes(

      id INTEGER PRIMARY KEY AUTOINCREMENT,

      nombre TEXT NOT NULL,

      whatsapp TEXT NOT NULL,

      fecha_registro TEXT DEFAULT CURRENT_DATE,

      puntos INTEGER DEFAULT 0,

      notas TEXT DEFAULT ''

    )
  `).run();
    /*
    =================================
    TABLA MOVIMIENTOS DE PUNTOS
    =================================
    */
    db.prepare(`
    CREATE TABLE IF NOT EXISTS movimientos_puntos(

id INTEGER PRIMARY KEY AUTOINCREMENT,

cliente_id INTEGER NOT NULL,

tipo TEXT NOT NULL,

cantidad INTEGER NOT NULL,

descripcion TEXT,

fecha TEXT DEFAULT CURRENT_DATE,

FOREIGN KEY(cliente_id)
REFERENCES clientes(id)
ON DELETE CASCADE

)
  `).run();
    /*
    =================================
    TABLA HISTORIAL CLIENTES
    =================================
    */
    db.prepare(`
    CREATE TABLE IF NOT EXISTS historial_clientes(

      id INTEGER PRIMARY KEY AUTOINCREMENT,

      cliente_id INTEGER NOT NULL,

      descripcion TEXT NOT NULL,

      cantidad INTEGER DEFAULT 0,

      fecha TEXT DEFAULT CURRENT_DATE,

      FOREIGN KEY(cliente_id)
      REFERENCES clientes(id)
      ON DELETE CASCADE

    )
  `).run();
    /*
    =================================
    ÍNDICES
    =================================
    */
    db.prepare(`
    CREATE INDEX IF NOT EXISTS idx_clientes_nombre
    ON clientes(nombre)
  `).run();
    db.prepare(`
    CREATE INDEX IF NOT EXISTS idx_clientes_whatsapp
    ON clientes(whatsapp)
  `).run();
    db.prepare(`
    CREATE INDEX IF NOT EXISTS idx_movimientos_cliente
    ON movimientos_puntos(cliente_id)
  `).run();
    db.prepare(`
    CREATE INDEX IF NOT EXISTS idx_historial_cliente
    ON historial_clientes(cliente_id)
  `).run();
    console.log("✅ Base de datos Programa de Puntos lista");
}

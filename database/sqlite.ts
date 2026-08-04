import Database from "better-sqlite3";
import path from "path";
import { app } from "electron";


const databasePath = path.join(
    app.getPath("userData"),
    "clientes.db"
);


let db: Database.Database;


try {


    db = new Database(databasePath);


    db.pragma(
        "journal_mode=WAL"
    );


    db.pragma(
        "foreign_keys = ON"
    );


    console.log(
        "✅ SQLite conectado:",
        databasePath
    );


}
catch(error){


    console.error(
        "❌ Error conectando SQLite",
        error
    );


    throw error;


}


export default db;
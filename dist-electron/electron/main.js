import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import { initDatabase } from "../database/init.js";
import "./ipc/clientes.ipc.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let mainWindow = null;
function createWindow() {
    const preloadPath = path.join(__dirname, "preload.js");
    console.log("PRELOAD BUSCADO EN:", preloadPath);
    console.log("EXISTE PRELOAD:", fs.existsSync(preloadPath));
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 900,
        minHeight: 600,
        webPreferences: {
            preload: preloadPath,
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false,
            devTools: false
        }
    });
    mainWindow.loadURL("http://localhost:5173");
    // CONSOLA DE ELECTRON DESACTIVADA
    // mainWindow.webContents.openDevTools();
    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}
app.whenReady().then(() => {
    console.log("ELECTRON INICIADO");
    initDatabase();
    createWindow();
});
app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

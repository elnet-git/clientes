import {
    app,
    BrowserWindow
} from "electron";

import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

import { initDatabase } from "../database/init.js";

if (!(global as any).__clientesIPC) {

    (global as any).__clientesIPC = true;

    await import("./ipc/clientes.ipc.js");

}



const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);



let mainWindow: BrowserWindow | null = null;



function createWindow(){


    const preloadPath = path.join(
        __dirname,
        "preload.js"
    );



    console.log(
        "PRELOAD BUSCADO EN:",
        preloadPath
    );


    console.log(
        "EXISTE PRELOAD:",
        fs.existsSync(preloadPath)
    );





    mainWindow = new BrowserWindow({


        width:1200,

        height:800,

        minWidth:900,

        minHeight:600,


        webPreferences:{


            preload: preloadPath,

            contextIsolation:true,

            nodeIntegration:false,

            sandbox:false,

            devTools:true

        }


    });



    mainWindow.show();

    mainWindow.focus();





    mainWindow.webContents.once(
        "did-finish-load",
        ()=>{

            mainWindow?.focus();

        }
    );





    mainWindow.loadURL(
        "http://localhost:5173"
    );





/*
=================================
EVENTOS DE LA VENTANA
=================================
*/



mainWindow.on(
    "ready-to-show",
    ()=>{


        console.log(
            "VENTANA LISTA"
        );


        mainWindow?.show();


        mainWindow?.focus();


    }
);





mainWindow.on(
    "focus",
    ()=>{


        console.log(
            "VENTANA OBTUVO EL FOCO"
        );


    }
);





mainWindow.on(
    "blur",
    ()=>{


        console.log(
            "VENTANA PERDIÓ EL FOCO"
        );


    }
);





mainWindow.on(
    "show",
    ()=>{


        console.log(
            "VENTANA MOSTRADA"
        );


        mainWindow?.focus();


    }
);





mainWindow.on(
    "hide",
    ()=>{


        console.log(
            "VENTANA OCULTA"
        );


    }
);





mainWindow.webContents.on(
    "did-start-loading",
    ()=>{


        console.log(
            "RENDER COMENZÓ A CARGAR"
        );


    }
);





mainWindow.webContents.on(
    "did-stop-loading",
    ()=>{


        console.log(
            "RENDER TERMINÓ DE CARGAR"
        );


    }
);





mainWindow.webContents.on(
    "render-process-gone",
    (_,details)=>{


        console.error(
            "RENDER SE CERRÓ",
            details
        );


    }
);





mainWindow.webContents.on(
    "unresponsive",
    ()=>{


        console.error(
            "RENDER NO RESPONDE"
        );


    }
);





mainWindow.webContents.on(
    "responsive",
    ()=>{


        console.log(
            "RENDER RESPONDE"
        );


    }
);






mainWindow.on(
    "closed",
    ()=>{


        mainWindow=null;


    }
);





}





app.whenReady().then(
()=>{


    console.log(
        "ELECTRON INICIADO"
    );



    initDatabase();



    createWindow();



});









app.on(
    "window-all-closed",
    ()=>{


        if(process.platform !== "darwin"){


            app.quit();


        }


    }
);








app.on(
    "activate",
    ()=>{


        if(
            BrowserWindow.getAllWindows().length === 0
        ){


            createWindow();


        }


    }
);
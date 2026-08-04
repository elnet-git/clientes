import {
    useEffect,
    useRef,
    useState
} from "react";

import {
    Save,
    X
} from "lucide-react";

interface Props {

    cerrar: () => void;

    actualizado: () => void;

}

export default function NuevoCliente({
    cerrar,
    actualizado
}: Props) {

    const nombreRef = useRef<HTMLInputElement>(null);

    const [nombre, setNombre] = useState("");

    const [whatsapp, setWhatsapp] = useState("");

    const [fecha, setFecha] = useState(
        new Date().toISOString().split("T")[0]
    );

    const [notas, setNotas] = useState("");

    const [guardando, setGuardando] = useState(false);

    useEffect(() => {

        setTimeout(() => {

            nombreRef.current?.focus();

        }, 50);

    }, []);

    async function guardar() {

        console.log("CLICK GUARDAR");

        if (!nombre.trim()) {

            alert(
                "Ingrese el nombre del cliente"
            );

            return;

        }

        try {

            setGuardando(true);

            console.log(
                "Enviando cliente:",
                {
                    nombre,
                    whatsapp,
                    fecha_registro: fecha,
                    notas
                }
            );

            if (!window.api?.clientes?.crear) {

                throw new Error(
                    "API clientes no disponible"
                );

            }

            const respuesta = await window.api.clientes.crear({

                nombre: nombre.trim(),

                whatsapp: whatsapp.trim(),

                fecha_registro: fecha,

                notas: notas.trim()

            });

            console.log(
                "Respuesta:",
                respuesta
            );

            alert(
                "Cliente guardado correctamente"
            );

            await actualizado();

            cerrar();

        } catch (error) {

            console.error(
                "ERROR GUARDANDO CLIENTE:",
                error
            );

            alert(
                "Error al guardar cliente\n\n" +
                String(error)
            );

        } finally {

            setGuardando(false);

        }

    }

    return (

        <div
            className="
            fixed
            inset-0
            bg-black/40
            flex
            items-center
            justify-center
            z-50
            "
            onMouseDown={(e) => {
                e.stopPropagation();
            }}
        >

            <div
                className="
                bg-white
                rounded-2xl
                shadow-xl
                p-6
                w-[420px]
                "
                onMouseDown={(e) => {
                    e.stopPropagation();
                }}
            >

                <h2
                    className="
                    text-2xl
                    font-bold
                    mb-6
                    text-slate-800
                    "
                >
                    Nuevo Cliente
                </h2>

                <label className="font-semibold">
                    Nombre
                </label>

                <input
                    ref={nombreRef}
                    autoFocus
                    type="text"
                    className="
                    border
                    rounded-xl
                    p-3
                    w-full
                    mb-4
                    "
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                />

                <label className="font-semibold">
                    WhatsApp
                </label>

                <input
                    type="text"
                    className="
                    border
                    rounded-xl
                    p-3
                    w-full
                    mb-4
                    "
                    placeholder="7712345678"
                    value={whatsapp}
                    onChange={e => setWhatsapp(e.target.value)}
                />

                <label className="font-semibold">
                    Fecha registro
                </label>

                <input
                    type="date"
                    className="
                    border
                    rounded-xl
                    p-3
                    w-full
                    mb-4
                    "
                    value={fecha}
                    onChange={e => setFecha(e.target.value)}
                />

                <label className="font-semibold">
                    Notas
                </label>

                <textarea
                    className="
                    border
                    rounded-xl
                    p-3
                    w-full
                    h-28
                    mb-5
                    "
                    placeholder="
Ejemplo:
Cliente frecuente
Compró casco
Servicio pendiente
"
                    value={notas}
                    onChange={e => setNotas(e.target.value)}
                />

                <div className="
                flex
                gap-3
                ">

                    <button
                        onClick={guardar}
                        disabled={guardando}
                        className="
                        bg-green-600
                        text-white
                        px-5
                        py-3
                        rounded-xl
                        flex
                        items-center
                        gap-2
                        disabled:opacity-50
                        "
                    >

                        <Save size={18} />

                        {
                            guardando
                                ? "Guardando..."
                                : "Guardar"
                        }

                    </button>

                    <button
                        onClick={cerrar}
                        disabled={guardando}
                        className="
                        bg-gray-300
                        px-5
                        py-3
                        rounded-xl
                        flex
                        items-center
                        gap-2
                        "
                    >

                        <X size={18} />

                        Cancelar

                    </button>

                </div>

            </div>

        </div>

    );

}
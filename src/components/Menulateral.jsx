import { useNavigate } from "react-router-dom";

export default function Menulateral() {
    const navigate = useNavigate();

    return (         
    <div className="w-xs text-center bg-neutral-600 p-6 py-10 h-screen">
        <h1 className="text-3xl font-bold mb-10">Menú</h1>
        <ul className="space-y-2">
            <li className="my-5 text-xl p-3 border-2 border-neutral-100 rounded-3xl hover:bg-neutral-100 hover:text-black transition-all cursor-pointer" onClick={() => navigate("/")}>Inicio</li>
            <li className="my-5 text-xl p-3 border-2 border-neutral-100 rounded-3xl hover:bg-neutral-100 hover:text-black transition-all cursor-pointer" onClick={() => navigate("/sumadora")}>Sumadora</li>
            <li className="my-5 text-xl p-3 border-2 border-neutral-100 rounded-3xl hover:bg-neutral-100 hover:text-black transition-all cursor-pointer" onClick={() => navigate("/traductor")}>Traductor</li>
            <li className="my-5 text-xl p-3 border-2 border-neutral-100 rounded-3xl hover:bg-neutral-100 hover:text-black transition-all cursor-pointer" onClick={() => navigate("/tabla")}>Tabla Multiplicar</li>
            <li className="my-5 text-xl p-3 border-2 border-neutral-100 rounded-3xl hover:bg-neutral-100 hover:text-black transition-all cursor-pointer" onClick={() => navigate("/experiencia")}>Experiencia</li>
        </ul>
    </div>
    ); 
}
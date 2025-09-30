import { useState } from "react";
import Menulateral from "../components/Menulateral";

export default function Sumadora() {
  const [n1, setN1] = useState(0);
  const [n2, setN2] = useState(0);
  const [resultado, setResultado] = useState(null);

  return (
    <div className="flex items-center">
      <Menulateral />
      <div className="flex-col text-center p-20 m-auto bg-neutral-600 rounded-4xl w-96">
        <h2 className="text-4xl font-bold mb-10">Sumadora</h2>
        <input className="mb-10 outline-none border-2 border-neutral-100 rounded-3xl p-2" placeholder="Introduce un numero" type="number" onChange={(e) => setN1(Number(e.target.value))} />
        <input className="mb-10 outline-none border-2 border-neutral-100 rounded-3xl p-2" placeholder="Introduce un numero" type="number" onChange={(e) => setN2(Number(e.target.value))} />
        <button className="mb-10 text-2xl outline-none border-2 border-neutral-100 rounded-3xl p-2 px-8 hover:bg-neutral-200 hover:text-black transition-all cursor-pointer" onClick={() => setResultado(n1 + n2)}>Sumar</button>
        {resultado !== null ? <p className="text-xl"><strong>Resultado: </strong>{resultado}</p> : ""}
      </div>
    </div>
  );
}
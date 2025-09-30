import { useState } from "react";
import Menulateral from "../components/Menulateral";

export default function Tabla() {
  const [numero, setNumero] = useState(0);

  const num = () => {
    let elementos = [];
    for (let i = 0; i <= 13; i++) {
      elementos.push(
        <li className="p-1 rounded-2xl bg-neutral-600" key={i}>
          {numero} x {i} = {numero * i}
        </li>
      );
    } 
    return elementos;
  }
  return (
    <div className="flex">
      <Menulateral />
      <div className="text-center p-10 rounded-4xl bg-neutral-700 m-auto">
        <h1 className="m-10 text-2xl font-black">Tabla de Multiplicar</h1>
        <input className="p-2 w-auto text-xl rounded-4xl border-2 border-neutral-200" placeholder="Introduce un numero" type="number" onChange={(e) => setNumero(Number(e.target.value))} />
        <ul className="flex flex-col gap-2 m-10">
          {num()}
        </ul>
      </div>
    </div>
  );
}
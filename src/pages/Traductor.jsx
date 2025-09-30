import { useState } from "react";
import { unidades, especiales, decenas, centenas } from "../data/numerosLetras";
import Menulateral from "../components/Menulateral";

export default function Traductor() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");

  const numeroALetrasCien = (num) =>{
    if (num <= 9) return unidades[num];
    if (num >= 10 && num <= 15) return especiales[num - 10];
    if (num < 100) {
      let docena = decenas[Math.floor(num / 10)];
      let unidad = unidades[num % 10];
      return (unidad != 0 ? docena + " y " + unidad : docena);
    }
  }

    const numeroALetras = (num) => {
    if (num === 100) return "cien";
    if (num === 1000) return "mil";
    if (num >= 1 && num < 100) return numeroALetrasCien(num);
    if (num < 1000) {
      let centena = centenas[Math.floor(num / 100)];
      let unidad = numeroALetrasCien(num % 100);
      return (unidad != 0 ? centena + " " + unidad : centena);
    }
  }

  return(
    <div className="flex items-center bg-neutral-700">
      <Menulateral />
      <div className="flex flex-col items-center m-auto p-20 bg-neutral-600 rounded-4xl w-auto">
        <h2 className="text-4xl font-bold mb-10">Traductor de Números a Letras</h2>
        <input className="mb-4 text-2xl p-2 outline-none border-2 rounded-full" placeholder="Ingrese un número" type="number" onChange={(e) => setNumero(e.target.value)} />
        <button className="mb-10 text-2xl outline-none border-2 border-neutral-100 rounded-3xl p-2 px-8 hover:bg-neutral-200 hover:text-black transition-all cursor-pointer" onClick={() => setResultado(numeroALetras(Number(numero)))}>Traducir</button>
        {resultado && <p className="mt-4 text-2xl"><strong>Resultado: </strong> {resultado}</p>}
      </div>
    </div>
  );
}
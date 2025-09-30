import Menulateral from "../components/Menulateral";

export default function Inicio() {
  return (
    <div className="flex items-center">
      <Menulateral />
      <div className="flex-col text-center p-20 m-auto bg-neutral-600 rounded-4xl w-96">
        <img className="w-52 rounded-4xl mx-auto mb-10" src="./src/assets/Foto 2x2.png" alt="Mi foto" />
        <h2 className="text-2xl font-bold">Nombre</h2>
        <p className="mb-10 text-xl">Jorge Rayber</p>
        <h2 className="text-2xl font-bold">Apellido</h2>
        <p className="mb-10 text-xl">Acosta Carvajal</p>
        <h2 className="text-2xl font-bold">Correo Electronico</h2>
        <p className="mb-10 text-xl">jrayberacarvajal@gmail.com</p>
      </div>
    </div>
  );
}

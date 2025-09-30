import Menulateral from "../components/Menulateral";

export default function Experiencia() {
  return (
    <div className="flex">
      <Menulateral />
      <div className="m-auto p-20 rounded-4xl text-center bg-neutral-700">
        <h2 className="text-2xl font-bold mb-10">Mi Experiencia</h2>
        <iframe 
          className="rounded-4xl"
          width="560" 
          height="315" 
          src="https://www.youtube.com/embed/R3DjznQt-ao"
          title="YouTube video player"
        ></iframe>
      </div>
    </div>
  );
}
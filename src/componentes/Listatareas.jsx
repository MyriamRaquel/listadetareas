import Itemtareas from "./Itemtareas"
const Listatareas = ({tareas, borrarTarea}) => {
  return (
    <ul className="list-group my-4">
      {
      tareas?.map((tarea, indice)=><Itemtareas key={indice} tarea={tarea} borrarTarea={borrarTarea}></Itemtareas>)
      }
    </ul>
  );
};
export default Listatareas



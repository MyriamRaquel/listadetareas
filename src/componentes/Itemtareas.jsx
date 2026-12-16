import { IoTrash } from "react-icons/io5";
const Itemtareas = ({tarea, borrarTarea}) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-item-center">{tarea}
      <button className="btn btn-danger" onClick={()=>borrarTarea(tarea)}>
        <IoTrash />
      </button>
    </li>
  );
};
export default Itemtareas;

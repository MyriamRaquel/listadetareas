import { IoTrash } from "react-icons/io5";
const Itemtareas = () => {
  return (
    <li className="list-group-item d-flex justify-content-between align-item-center">Tarea 1
      <button className="btn btn-danger">
        <IoTrash />
      </button>
    </li>
  );
};
export default Itemtareas;



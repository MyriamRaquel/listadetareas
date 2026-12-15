import { useState } from "react";
import Listatareas from "./Listatareas";
const Formulariotareas = () => {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    //agregar validaciones
    if (tarea.length > 30) {
      return alert("Ingresaste un texto demasiado largo");
    }
    if (tarea.trim().length === 0) {
      return alert("Debes ingresar algún caracter");
    }
    const regExp = /^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ ]+$/;
    if (!regExp.test(tarea.trim())) {
      return alert(
        "No puedes agregar caracteres especiales, solo letras y números",
      );
    }
    setTareas([...tareas, tarea]);
    //limpiar el formulario
    setTarea("");
  };
  return (
      <section className="container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Ingresa tus tareas</label>
            <input
              type="text"
              className="form-control"
              id="tarea"
              onChange={(e) => setTarea(e.target.value)}
              value={tarea}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Enviar
          </button>
        </form>
        <Listatareas></Listatareas>
      </section>
  );
};
export default Formulariotareas;

import { useState } from "react";
import Listatareas from "./Listatareas";
import { useEffect } from "react";
const Formulariotareas = () => {
  const [tarea, setTarea] = useState("");
  
  const tareasLocalStorage = JSON.parse(localStorage.getItem('tareasKey')) || []
  JSON.parse(localStorage.getItem('tareasKey'));
  const [tareas, setTareas] = useState(tareasLocalStorage);
  useEffect(() => {
    
    //guardar en el localstorage
    localStorage.setItem("tareasKey", JSON.stringify(tareas));
  }, [tareas]);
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

    const tareaBuscada = tareas?.find(
      (item) => item.toLowerCase() === tarea.toLowerCase().trim(),
    );
    if (tareaBuscada) {
      return alert("Ya existe una tarea con ese nombre");
    }

    setTareas([...tareas, tarea]);
    //limpiar el formulario
    setTarea("");
  };
  const borrarTarea = (nombreTarea) => {
    const tareasFiltradas = tareas.filter((item) => item !== nombreTarea);
    //actualizar state tareas
    setTareas(tareasFiltradas);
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
      <Listatareas tareas={tareas} borrarTarea={borrarTarea}></Listatareas>
    </section>
  );
};
export default Formulariotareas;

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("nuevaTarea");
  const btnAgregar = document.getElementById("agregarBtn");
  const lista = document.getElementById("listaTareas");

   function agregarTarea() {
    const texto = input.value.trim();
    if (texto === "") return;

    const li = document.createElement("li");

    // span para el texto de la tarea
    const spanTexto = document.createElement("span");
    spanTexto.textContent = texto;
    li.appendChild(spanTexto);

    // Botón eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("eliminar");
    btnEliminar.onclick = () => li.remove();

    // Botón completar
    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = "Completar";
    btnCompletar.classList.add("completar");
    btnCompletar.onclick = () => spanTexto.classList.toggle("completada");

    li.appendChild(btnEliminar);
    li.appendChild(btnCompletar);
    lista.appendChild(li);

    input.value = "";
  }

  // Evento click en "Agregar"
  btnAgregar.addEventListener("click", agregarTarea);

  // Permitir agregar con Enter
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      agregarTarea();
    }
  });
}); 

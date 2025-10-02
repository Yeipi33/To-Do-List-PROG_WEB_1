const boton = document.getElementById("descargar");
const lista = document.getElementById('lista');

boton.addEventListener('click', async() => {
    try{
        //descargar datos
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/todos ');
        const datos = await respuesta.json();

        //seleccionar los primeros 10
        const primerosDiez = datos.slice(0, 10);

        //limpiar lista
        lista.innerHTML = '';

        primerosDiez.forEach(tarea => {
            const li = document.createElement('li');
            li.textContent = tarea.title;
            lista.appendChild(li);
        });

    } catch (error) {
        alert('Error al descargar las tareas');
        console.error("Error al descargar los datos: ", error);
    }
});
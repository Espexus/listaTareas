(function() {

    const contenedor = document.getElementById("contenedor-tareas");

    let tareas = []

    //recopilar las tareas
    document.addEventListener("DOMContentLoaded", () => {
        tareas = JSON.parse(localStorage.getItem("tareas")) || ["juan"]
        
        mostrarTareas(tareas)
    })

    //mostrar las tareas
    function mostrarTareas (tareas) {
        tareas.forEach(tarea => {
            const elemento = `
                <li>
                    <p>${tarea}</p> 
                    <input type="checkbox" name="${tareas.indexOf(tarea)}">
                </li>
                
            `
            contenedor.insertAdjacentHTML("beforeend" ,elemento)
        });

        const check = document.querySelectorAll('input[type="checkbox"]');
        check.forEach(checkeo => {
        checkeo.addEventListener("click", quitarTareas)
    })
    }

    //leer el formulario
    const formulario = document.getElementById("formulario");
    formulario.addEventListener("submit", (e) => {
        e.preventDefault()
        const datos = new FormData(formulario);

        const tareaNueva = datos.get('tareaContenido');
        agregarTarea(tareaNueva)
    })

    //parte de agregar una nueva tarea
    function agregarTarea (tarea) {
        tareas.push(tarea);

        localStorage.setItem("tareas", JSON.stringify(tareas))
        window.location.reload()
    }

    //parte de quitar las tareas
    

    function quitarTareas (e) {
        const idBorrar = e.currentTarget.name;
        tareas.splice(idBorrar, 1);

        localStorage.setItem("tareas", JSON.stringify(tareas));

        setTimeout(() => {
            window.location.reload();
        }, 500);

    }
    

})()
let tareas = [
    { id: 1, descripcion: "Hacer ejercicio", realizada: false },
    { id: 2, descripcion: "Estudiar para la prueba", realizada: false },
    { id: 3, descripcion: "Ordenar la habitacion", realizada: false },

];
const listaTareas = document.getElementById("tareas")
const input = document.getElementById("input1")
const botonAgregar = document.getElementById("botonAgregar")
const total = document.getElementById("total")
const completadas = document.querySelector("#completadas")


const contarTareas = () => {
    total.innerHTML = tareas.length;
    const hechas = tareas.filter((t) => t.realizada).length;
    completadas.innerHTML = hechas;
}

const renderHtml = () => {
    listaTareas.innerHTML = "";
    tareas.forEach((tarea) => {
        listaTareas.innerHTML += `<p style="padding: 5px 10px;">${tarea.id} -
         ${tarea.descripcion} - 
         ${tarea.realizada ? "✅" : "❌"} <button onClick="borrar(${tarea.id})">X</button>
         <input type="checkbox" ${tarea.realizada ? "checked" : ""} onChange="marcar(${tarea.id}, this.checked)"></p>`;
    });
    contarTareas();
};

renderHtml();

botonAgregar.addEventListener("click", () => {
    if (input.value.trim() == "") {
        alert("escribiste vacio")
        return;
    }

    const nuevoId = tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1;

    const nuevaTarea = {
        id: nuevoId,
        descripcion: input.value,
        realizada: false
    }

    tareas.push(nuevaTarea);
    input.value = "";
    renderHtml();
})

const borrar = (id) => {
    // let indexTarea = tareas.findIndex((tarea) => tarea.id === id);
    //  tareas.splice(indexTarea, 1)
    tareas = tareas.filter((tarea) => tarea.id !== id);
    renderHtml()
}



const marcar = (id, estado) => {
    const tarea = tareas.find((t) => t.id === id);
    if (tarea) {
        tarea.realizada = estado;
    }
    renderHtml();
};
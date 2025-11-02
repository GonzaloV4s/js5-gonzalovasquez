
const generarId = () => Math.floor(Math.random() * 99) + 1

let tareas = []

const input = document.querySelector("#nuevaTarea")
const btnAgregar = document.querySelector("#btnAgregar")
const lista = document.querySelector("#listaTareas")
const total = document.querySelector("#totalTareas")
const realizadas = document.querySelector("#tareasRealizadas")
const tareasCompletadas = document.querySelector("#tareasCompletadas")

const renderTareas = () => {
  lista.innerHTML = ""

  for (const tarea of tareas) {
    const li = document.createElement("li")
    li.className = tarea.completada ? "completada" : ""

    li.innerHTML = `
      <label>
        <input type="checkbox" ${tarea.completada ? "checked" : ""} class="check">
        <span><span class="id">#${tarea.id}</span>${tarea.descripcion}</span>
      </label>
      <button class="borrar">Borrar</button>
    `

    li.querySelector(".check").addEventListener("change", () => cambiarEstado(tarea.id))
    li.querySelector(".borrar").addEventListener("click", () => borrarTarea(tarea.id))

    lista.appendChild(li)
  }

  total.textContent = tareas.length
  realizadas.textContent = tareas.filter(t => t.completada).length
  renderTareasCompletadas()
}

const renderTareasCompletadas = () => {
  tareasCompletadas.innerHTML = ""
  const completadas = tareas.filter(t => t.completada)

  if (completadas.length === 0) {
    tareasCompletadas.innerHTML = "<li>No hay tareas completadas aún</li>"
    return
  }

  completadas.forEach(t => {
    const li = document.createElement("li")
    li.textContent = `#${t.id} ${t.descripcion}`
    tareasCompletadas.appendChild(li)
  })
}

const agregarTarea = () => {
  const texto = input.value.trim()
  if (texto === "") return alert("Escribe una tarea antes de agregarla")

  const nuevaTarea = {
    id: generarId(),
    descripcion: texto,
    completada: false
  }

  tareas.unshift(nuevaTarea)
  input.value = ""
  renderTareas()
}

const borrarTarea = id => {
  tareas = tareas.filter(t => t.id !== id)
  renderTareas()
}

const cambiarEstado = id => {
  tareas = tareas.map(t =>
    t.id === id ? { ...t, completada: !t.completada } : t
  )
  renderTareas()
}

btnAgregar.addEventListener("click", agregarTarea)
input.addEventListener("keypress", e => e.key === "Enter" && agregarTarea())

renderTareas()

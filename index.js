//localStore: es una palabra clave de JavaScript s
//localStorage.getItem() Me permite Traer la informacion
//localStorage.setItem() Me permte Ingresar informacion
//JSON (JavaScript Object Notation)
//Parse: Trae el elemento en su forma original
//stringify: manda el elemento con oun string
//Date.now() :genera un id automatico.

let data = []

if (JSON.parse(localStorage.getItem('data'))) { //Traemos la informacion con la  clave data
    data = JSON.parse(localStorage.getItem('data'))
} else {
    localStorage.setItem('data', JSON.stringify([]))
}

let input = document.querySelector('#inputTarea')
let btn = document.querySelector('#btnTarea')
let tareas = document.querySelector('#tareas')

const getNextId = () => {
    return data.length > 0 ? data[data.length - 1].id + 1 : 1;
}

const DibujarElementos = (info = null, i = null) => {

    let div = document.createElement('div')
    div.className = "d-flex w-50 justify-content-between align-items-baseline border-bottom border-warning-subtle p-2"

    let checkbox = document.createElement('input')
    checkbox.setAttribute('type', 'checkbox')
    checkbox.className = " checkbox me-2"

    let label = document.createElement('label')

    let sup = document.createElement('sup')
    sup.textContent = "X"
    sup.className = "eliminar text-danger"

    if (info == null || i == null) {
        checkbox.setAttribute('id', getNextId())
        sup.setAttribute('id', getNextId())
        label.textContent = input.value
    } else {
        checkbox.setAttribute('id', info[i].id)
        sup.setAttribute('id', info[i].id)
        label.textContent = info[i].texto
    }

    div.append(checkbox)
    div.append(label)
    div.append(sup)

    return { div, checkbox, label, sup }
}

const dibujarTodo = () => {
    if (data.length > 0) {
        for (let i = 0; i <= data.length - 1; i++) {
            const { div, checkbox, label, sup } = DibujarElementos(data, i);

            if (data[i].estaCompletado) {
                checkbox.checked = true;
                label.classList.add('text-decoration-line-through')
            } else {
                checkbox.checked = false;
                label.classList.remove('text-decoration-line-through')
            }

            tareas.append(div)

        }
    }
}

btn.addEventListener('click', () => { //Se activa al momento en que hacemos un click, Al activarse agrega el nuevo objeto
    data.push({ id: getNextId(), texto: input.value, estaCompletado: false });
    localStorage.setItem('data', JSON.stringify(data))
    tareas.innerHTML = ""
    dibujarTodo();
    input.value = ""
})

tareas.addEventListener('click', (event) => {
    if (event.target.classList.contains('checkbox')) {
        let TareaABuscar = data.find(item => item.id == event.target.id)
        TareaABuscar.estaCompletado = !TareaABuscar.estaCompletado
        if (TareaABuscar.estaCompletado) {
            event.target.nextSibling.classList.add('text-decoration-line-through')
        } else {
            event.target.nextSibling.classList.remove('text-decoration-line-through')
        }
    } else if (event.target.classList.contains('eliminar')) {
        event.target.parentElement.remove();
        data = data.filter(item => item.id != event.target.id)
    }
})
dibujarTodo()
//target: Propiedad de event. Event es un objeto que se crea a la hora de hacer click en EventListener y se pasa como parametro 
// de la funcion (Devuelve las propiedades, o lo que le indiquemos)

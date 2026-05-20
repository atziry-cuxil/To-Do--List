let input = document.querySelector('#inputTarea')
let btn = document.querySelector('#btnTarea')
let tareas = document.querySelector('#tareas')
let contador = 0;
//Agregar elementos al Div
btn.addEventListener('click', (event) => {

    //Construir todo el div 
    //Dibujando div de tarjeta
    let div = document.createElement('div')
    div.className = "d-flex w-50 justify-content-between align-items-baseline border-bottom  border-warning-subtle p-2"
    //Dibujando checkbox
    let checkbox = document.createElement('input')
    checkbox.setAttribute('type', 'checkbox')
    checkbox.className = "me-2"

    //Dibujando el label
    let label = document.createElement('label')
    //pendiente ... insertar el texto
    checkbox.addEventListener('click', () => {
        label.classList.toggle('text-decoration-line-through')
    })

    //Dibujando el sub
    let sup = document.createElement('sup')
    sup.textContent = "X"
    sup.className = "text-danger"
    //Agregar el div nuevo
    label.textContent = input.value
    div.append(checkbox)
    div.append(label)
    div.append(sup)
    input.value = ''
    tareas.append(div)

    sup.addEventListener('click', () => {
        div.remove()
    })
})






const data = [
    { id: 1, texto: "Ganar en Among us", estaCompletado: true },
    { id: 2, texto: "Destruir a Jochis en Among us", estaCompletado: false }
]

let input = document.querySelector('#inputTarea')
let btn = document.querySelector('#btnTarea')
let tareas = document.querySelector('#tareas')

if (data.length > 0) {
    for (let i = 0; i <= data.length - 1; i++) {

        let div = document.createElement('div')
        div.className = "d-flex w-50 justify-content-between align-items-baseline border-bottom border-warning-subtle p-2"

        let checkbox = document.createElement('input')
        checkbox.setAttribute('type', 'checkbox')
        checkbox.setAttribute('id', data[i].id)
        if(data[i].estaCompletado){
            checkbox.checked = true
        }
        // checkbox.setAttribute('checked', data[i].estaCompletado)
        checkbox.className = "me-2"

        let label = document.createElement('label')
        if (data[i].estaCompletado){
            checkbox.checked = true;
            label.classList.add('text-decoration-line-through')
        }else {
            label.classList.remove('text-decoration-line-through')
        }

        checkbox.addEventListener('click', (event) => {
            let TareaABuscar = data.find(item => item.id == event.target.id)
            TareaABuscar.estaCompletado = !TareaABuscar.estaCompletado
            if (TareaABuscar.estaCompletado){
                checkbox.checked = true;
                label.classList.add('text-decoration-line-through')
            }else {
                label.classList.remove('text-decoration-line-through')
            }

            // label.classList.toggle('text-decoration-line-through')
        })

        let sup = document.createElement('sup')
        sup.textContent = "X"
        sup.className = "text-danger"

        label.textContent = data[i].texto
        div.append(checkbox)
        div.append(label)
        div.append(sup)
        tareas.append(div)

        sup.addEventListener('click', () => {
            div.remove()
        })
    }
}

//Agregar elementos al Div
btn.addEventListener('click', () => {

    //Construir todo el div 
    //Dibujando div de tarjeta
    let div = document.createElement('div')
    div.className = "d-flex w-50 justify-content-between align-items-baseline border-bottom border-warning-subtle p-2"
    //Dibujando checkbox
    let checkbox = document.createElement('input')
    checkbox.setAttribute('type', 'checkbox')
    checkbox.className = "me-2"

    //Dibujando el label
    let label = document.createElement('label')
    //pendiente ... insertar el texto
    checkbox.addEventListener('click', (event) => {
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
    data.push({id: data.length+1, texto: input.value, estaCompletado: false})    

    tareas.append(div)
    input.value = ''
    sup.addEventListener('click', () => {
        div.remove()
    })

})






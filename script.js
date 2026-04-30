let input = document.getElementById("inputTarea");
let botonAgregar = document.getElementById("btnAgregar");
let lista = document.getElementById("lista");

botonAgregar.addEventListener("click", () =>{
    //verifica si el input esta vacio.
    if(input.value == ""){
        alert("valio");
    }else{
    //agregar datos a una lista.
    let tarea = input.value;
    let li = document.createElement("li");
    li.textContent = tarea;
    lista.appendChild(li);
    input.value = "";

    //agregar el boton eliminar a cada elemento de la lista.
    let btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    lista.appendChild(btnEliminar);

    //eliminar elementos de la lista.  
    btnEliminar.addEventListener("click", () => {
        li.remove();
        btnEliminar.remove();
    });

    }
});

/* let input = document.getElementById("inputTarea");
let boton = document.getElementById("btnAgregar");
let lista = document.getElementById("lista");

boton.addEventListener("click", () =>{
    //verifica si el input esta vacio.
    let tarea1 = input.value;
    if(tarea1 == ""){
        alert("esta vacio");
    }else{
    //agregar datos a una lista.
    let tarea = input.value;
    let li = document.createElement("li");
    li.textContent = tarea;
    lista.appendChild(li);
    input.value = "";

    //agregar el boton eliminar a cada elemento de la lista.
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    lista.appendChild(botonEliminar); 

    //eliminar elementos de la lista.
    botonEliminar.addEventListener("click", () =>{
    li.remove();
    botonEliminar.remove();
    });

    }
}); */




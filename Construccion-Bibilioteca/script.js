// PARTE YA PREPARADA: consultar, mostrar y buscar libros.
const lista = document.getElementById("catalogo");
const contador = document.getElementById("contador");
const buscador = document.getElementById("buscador");
let libros = [];

function mostrarLibros(libros) {
    lista.replaceChildren();
    libros.forEach(function (libro) {
        const articulo = document.createElement("article");
        articulo.classList.add("libro");
        const titulo = document.createElement("h3");
        const descripcion = document.createElement("p");
        titulo.textContent = libro.Titulo;
        descripcion.textContent = libro.Autor;

        //Boton de editar
        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";
        botonEditar.classList.add("btn-editar");

       

        //Boton de eliminar
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("btn-eliminar");

         //11 Evento boton editar
        botonEditar.addEventListener("click", function () {
            editarLibro(libro);
        });

        //12 Evento boton eliminar
        botonEliminar.addEventListener("click", function () {
            eliminarLibro(libro.id);
        });

        articulo.append(titulo, descripcion, botonEditar, botonEliminar);
        lista.appendChild(articulo);


    });
    contador.textContent = "Libros disponibles: " + libros.length;
}

buscador.addEventListener("input", function () {
    const texto = buscador.value.toLowerCase();
    const filtrados = libros.filter(function (libro) {
        return libro.Titulo.toLowerCase().includes(texto) ||
            libro.Autor.toLowerCase().includes(texto);
    });
    mostrarLibros(filtrados);
});

async function cargarLibros() {
    try {
        contador.textContent = "Cargando libros...";
        const respuesta = await fetch("/libros");
        if (!respuesta.ok) {
            throw new Error("HTTP " + respuesta.status);
        }
        const datos = await respuesta.json();
        libros = datos.Libros;
        mostrarLibros(libros);
    } catch (error) {
        contador.textContent = "No se pudieron cargar los libros.";
        console.log(error);
    }
}
cargarLibros();

// ÚNICA PARTE DE JAVASCRIPT QUE VAMOS A COMPLETAR EN CLASE.
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    // 01. Recoger los datos del formulario.
    // Declara tres constantes: id, titulo y autor.
    // IDs del HTML: "id", "titulo", "autor".
    // Recuerda document.getElementById(...) y .value.
    const id = document.getElementById("id").value;
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;


    // 02. Agrupar los datos en un objeto JavaScript llamado nuevo_libro.
    // Propiedades: id, titulo, autor (en minúsculas, como la clase Libro).
    // Cada propiedad debe recibir la variable del paso 01, sin comillas.

    const nuevo_libro = {
        id: id,
        titulo: titulo,
        autor: autor
    }
    // 03. Realizar el fetch con POST y guardar el resultado en respuesta.
    // Recuerda await y ruta relativa "/libros".
    // Opciones: method "POST", headers con "Content-Type": "application/json",
    // body con JSON.stringify(nuevo_libro).

    const respuesta = await fetch("/libros", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevo_libro) //Lo interpleta como en JAVA

    });


    // 04. Recibir la respuesta del backend.
    // Declara datos y convierte respuesta a JSON con await y .json().
    // No hagas un segundo fetch.

    const datos = await respuesta.json();


    // 05. Comprobar el resultado y actualizar el catálogo.

    // Si !respuesta.ok, mostrar un mensaje de error con alert y salir (return).

    if (!respuesta.ok) {
        alert("Error al registrar el libro")
        return;
    }
    // Si datos.mensaje existe, mostrarlo con alert y salir (return).

    if (datos.mensaje) {
        alert(datos.mensaje);
        return;
    }

    // Si todo está bien: guardar datos.Libros en la variable global libros,
    libros = datos.Libros;


    // limpiar el buscador y llamar a mostrarLibros(libros).

    buscador.value = "";
    mostrarLibros(libros);

    // Opcional: limpiar el formulario con formulario.reset().

    formulario.reset();


});




//13 DELETE Funcion para eliminar un libro
async function eliminarLibro(id) {
    if (!confirm("¿Estás seguro de eliminar este libro?")) {
        return;
    }
    //Encode me da la informacion de enrutamiento
    const respuesta = await fetch("/libros/" + encodeURIComponent(id), { method: "DELETE" });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        alert("Error al eliminar el libro");
        return;
    }

    if (datos.mensaje) {
        alert(datos.mensaje);
        return;
    }
    libros = datos.Libros;
    buscador.value = "";
    mostrarLibros(libros);
}

//14 PUT Funcion para editar un libro
//PUT Funcion para editar un libro
async function editarLibro(libro) {
    const nuevoTitulo = prompt("Nuevo título:", libro.Titulo);
    if (nuevoTitulo === null) {
        return;
    }
    const nuevoAutor = prompt("Nuevo autor:", libro.Autor);
    if (nuevoAutor === null) {
        return;
    }

    const respuesta = await fetch("/libros/" + encodeURIComponent(libro.id), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: libro.id,
            titulo: nuevoTitulo,
            autor: nuevoAutor
        })
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        alert("Error al editar el libro");
        return;
    }

    if (datos.mensaje) {
        alert(datos.mensaje);
        return;
    }
    libros = datos.Libros;
    buscador.value = "";
    mostrarLibros(libros);
}
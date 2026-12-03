/*const libros = [
    {
        "id": 1,
        "titulo": "Fundamentos de programación",
        "descripcion": "Introducción a la programación"
    },
    {
        "id": 2,
        "titulo": "Aprendiendo programación Python",
        "descripcion": "Fundamentos del lenguaje Python"
    },
    {
        "id": 3,
        "titulo": "Desarrollo web",
        "descripcion": "HTML y CSS y JavaScript"
    }
]
console.log(libros)

const lista =document.getElementById("listaLibros")
const contador = document.getElementById("contador")

function mostrarLibros(libros) {
    lista.replaceChildren();
    libros.forEach(function(libro) {
        const articulo = document.createElement("article");
        articulo.classList.add("libro");
        const titulo = document.createElement("h3");
        const descripcion = document.createElement("p");

        titulo.textContent = libro.titulo;
        descripcion.textContent = libro.descripcion;
        articulo.append(titulo, descripcion);
        lista.appendChild(articulo);
    });
    contador.textContent = "Libros disponible: " + libros.length;
}
mostrarLibros(libros);
*/

/*const lista = document.getElementById("listaLibros");
const contador = document.getElementById("contador");

function mostrarLibros(libros) {
    lista.replaceChildren();
    libros.forEach(function (libro) {
        const articulo = document.createElement("article");
        const titulo = document.createElement("h3");
        const descripcion = document.createElement("p");
        titulo.textContent = libro.titulo;
        descripcion.textContent = libro.descripcion;
        articulo.append(titulo, descripcion);
        lista.appendChild(articulo);
    });
    contador.textContent = "Libros disponibles: " + libros.length;
}

async function cargarLibros() {
    try {
        contador.textContent = "Cargando libros...";
        const respuesta = await fetch("/libros");
        if (!respuesta.ok) {
            throw new Error("Error al cargar los libros");
        }
        const libros = await respuesta.json();
        mostrarLibros(libros);
    } catch (error) {
        contador.textContent = "No se pudieron cargar los libros";
        console.error(error);
    }
}

*/
const buscar = document.getElementById("buscar");
let catalogo = [];
function filtrarLibros() {
    const texto = buscar.value.trim().toLowerCase();
    const resultados = catalogo.filter(function (libro) {
        return libro.titulo.toLowerCase().includes(texto);
    });
    mostrarLibros(resultados);
    if (resultados.length === 0) {
        contador.textContent = "Sin coincidencias";
    }
}
buscar.addEventListener("input", filtrarLibros);
catalogo = await respuesta.json();
filtrarLibros();
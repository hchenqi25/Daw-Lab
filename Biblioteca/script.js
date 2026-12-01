const libros = [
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

const lista =document.getElementById("lista-libros")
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
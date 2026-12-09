const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscar");
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
let libros = [];

function mostrarLibros(lista) {
    catalogo.innerHTML = "";
    lista.forEach(libro => {
        catalogo.innerHTML = `
            <article>
                <h3>${libro.titulo}</h3>
                <p>${libro.autor}</p>
            </article>
        `;
    });
}

async function cargarLibros() {
    const respuesta = await fetch("/libros");
    if (!respuesta.ok) {
        console.log("Error al cargar los libros");
        return;
    }
    const datos = await respuesta.json();
    libros = datos.libro;
    mostrarLibros(libros);
}

buscador.addEventListener("input", function () {
    const texto = buscador.value;
    const resultado = libros.filter(libro =>
        libro.titulo === texto
    );
    mostrarLibros(resultado);
});

formulario.addEventListener("submit", function (evento) {
    const titulo = document.getElementById("titulo").textContent;
    const autor = document.getElementById("autor").value;
    mensaje.textContent = `Libro recibido: ${titulo} - ${autor}`;
});

cargarLibros();

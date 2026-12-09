const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador"); //Correcion del id antes ponia buscar
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
let libros = [];

/*Añado el + para que agregue todos los libros y no solo el ultimo*/
function mostrarLibros(lista) {
    catalogo.innerHTML = "";
    lista.forEach(libro => {
        catalogo.innerHTML += ` 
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
    libros = datos.libros; /*Estaba devolviendo libro no libros*/
    mostrarLibros(libros);
}

buscador.addEventListener("input", function () {
    const texto = buscador.value;
    const resultado = libros.filter(libro =>
        libro.titulo.toLowerCase().includes(texto.toLowerCase()) //Igualaba sin distinguir mayuscula o minuscula
    );
    mostrarLibros(resultado);
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); //Agrego preventDefault para que no se recargue la pagina al enviar el formulario
    const titulo = document.getElementById("titulo").value; //Cambio a value para obtener el valor del input
    const autor = document.getElementById("autor").value;
    mensaje.textContent = `Libro recibido: ${titulo} - ${autor}`;
});

cargarLibros();
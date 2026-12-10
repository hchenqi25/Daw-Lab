/* ANTIGUO: array local, ahora los datos vienen del servidor
const articulos = [
    {
        "id": 1,
        "nombre": "Llave de seguridad USB",
        "descripcion": "Autenticación física de doble factor.",
        "precio": 45,
        "imagen": "img/Llave-de-seguridad-USB.jpg",
        "disponible": true
    },
    {
        "id": 2,
        "nombre": "Antivirus",
        "descripcion": "Licencia anual de protección antimalware.",
        "precio": 39,
        "imagen": "img/Antivirus.jpg",
        "disponible": true
    },
    {
        "id": 3,
        "nombre": "Gestor de contraseñas",
        "descripcion": "Licencia anual para gestionar credenciales.",
        "precio": 30,
        "imagen": "img/Gestor-de-contrasena.jpg",
        "disponible": true
    },
    {
        "id": 4,
        "nombre": "Router seguro",
        "descripcion": "Router con funciones de firewall.",
        "precio": 110,
        "imagen": "img/Router.avif",
        "disponible": false
    },
    {
        "id": 5,
        "nombre": "Disco cifrado",
        "descripcion": "Unidad externa con cifrado de datos.",
        "precio": 95,
        "imagen": "img/Disco-cifrado.webp",
        "disponible": true
    },
    {
        "id": 6,
        "nombre": "Filtro de privacidad",
        "descripcion": "Protector visual para pantalla de portátil.",
        "precio": 25,
        "imagen": "img/Filtro.jpg",
        "disponible": false
    }
]
*/
//Array vacio para que se llene con los datos del servidor mediante fetch
let articulos = [];
//Agarra los elementos con el id de la pagina html
const lista = document.getElementById("listaArticulos")
const contador = document.getElementById("contador")
const buscar = document.getElementById("buscar")
const formulario = document.getElementById("formulario")
const mensaje = document.getElementById("mensaje")
const resultado = document.getElementById("resultado")

//Funcion la cual crea la peticion al servidor para que traiga al html los articulos y los muestre en la pagina
async function cargarArticulos() {
    try {
        contador.textContent = "Cargando productos...";
        const respuesta = await fetch("/productos");
        if (!respuesta.ok) {
            throw new Error("Error al cargar los productos");
        }
        articulos = await respuesta.json();
        filtrarArticulos();
    } catch (error) {
        contador.textContent = "No se pudieron cargar los productos";
        console.error(error);
    }
}
//Creacion de las tarjetas de los articulos del DOM
function mostrarArticulos(articulos) {
    lista.replaceChildren();
    articulos.forEach(function (articulo) {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("articulo");

        const estado = document.createElement("span");
        if (articulo.disponible) {
            estado.classList.add("en-stock");
            estado.textContent = "Disponible";
        } else {
            estado.classList.add("agotado");
            estado.textContent = "Agotado";
        }

        const imagen = document.createElement("img");
        imagen.classList.add("imagen-articulo");
        imagen.src = articulo.imagen;
        imagen.alt = articulo.nombre;

        const titulo = document.createElement("h2");
        const descripcion = document.createElement("p");
        const precio = document.createElement("p");
        const boton = document.createElement("button");

        titulo.textContent = articulo.nombre;
        descripcion.textContent = articulo.descripcion;
        precio.classList.add("precio");
        precio.textContent = "Precio: " + articulo.precio + " €";
        boton.classList.add("agregar-carrito");
        boton.textContent = "Agregar al carrito";

        tarjeta.append(estado, imagen, titulo, descripcion, precio, boton);
        lista.appendChild(tarjeta);
    });
    contador.textContent = "Productos disponible: " + articulos.length;
}


//Filtra los productos sin tener en cuenta mayusculas o minusculas
function filtrarArticulos() {
    const texto = buscar.value.trim().toLowerCase();
    const resultados = articulos.filter(function (articulo) {
        return articulo.nombre.toLowerCase().includes(texto);
    });
    mostrarArticulos(resultados);
    if (resultados.length === 0) {
        contador.textContent = "Sin coincidencias";
    }
}

//Si existe ese articulo en el catalogo, se ejecuta la funcion de filtrar y cargar los articulos
if (lista) {
    buscar.addEventListener("input", filtrarArticulos);
    cargarArticulos();       
}



//Si en esta pagina hay formulario prepaaro para que se ejecute la funcion de enviar los datos del formulario y crear la tarjeta con los datos ingresados
if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault(); // Evita que se recargue la página al enviar el formulario

        const nombre = document.getElementById("nombre").value.trim();
        const descripcion = document.getElementById("descripcion").value.trim();
        const precioTexto = document.getElementById("precio").value.trim();
        const precio = Number(precioTexto);

        if (nombre === "" || descripcion === "" || precioTexto === "" || isNaN(precio)) {
            mensaje.textContent = "Todos los campos son obligatorios y el precio debe ser numérico.";
            resultado.replaceChildren();
            return;
        }

        mensaje.textContent = "Datos recibidos:";

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("articulo");

        const titulo = document.createElement("h2");
        const descripcionTarjeta = document.createElement("p");
        const precioTarjeta = document.createElement("p");

        titulo.textContent = nombre;
        descripcionTarjeta.textContent = descripcion;
        precioTarjeta.classList.add("precio");
        precioTarjeta.textContent = "Precio: " + precio + " €";

        tarjeta.append(titulo, descripcionTarjeta, precioTarjeta);
        resultado.replaceChildren(tarjeta);

        formulario.reset();
    });
}
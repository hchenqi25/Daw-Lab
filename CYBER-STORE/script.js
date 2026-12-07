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
console.log(articulos)

const lista = document.getElementById("listaArticulos")
const contador = document.getElementById("contador")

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
    contador.textContent = "Productos disponibles: " + articulos.length;
}
mostrarArticulos(articulos);

const buscar = document.getElementById("buscar")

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
buscar.addEventListener("input", filtrarArticulos);

filtrarArticulos();


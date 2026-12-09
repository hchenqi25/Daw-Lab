from fastapi import FastAPI
from fastapi.responses import FileResponse
from pathlib import Path

app = FastAPI()
Base_DIR = Path(__file__).resolve().parent

productos = [
    {
        "id": 1,
        "nombre": "Llave de seguridad USB",
        "descripcion": "Autenticación física de doble factor.",
        "precio": 45,
        "imagen": "img/Llave-de-seguridad-USB.jpg",
        "disponible": True
    },
    {
        "id": 2,
        "nombre": "Antivirus",
        "descripcion": "Licencia anual de protección antimalware.",
        "precio": 39,
        "imagen": "img/Antivirus.jpg",
        "disponible": True
    },
    {
        "id": 3,
        "nombre": "Gestor de contraseñas",
        "descripcion": "Licencia anual para gestionar credenciales.",
        "precio": 30,
        "imagen": "img/Gestor-de-contrasena.jpg",
        "disponible": True
    },
    {
        "id": 4,
        "nombre": "Router seguro",
        "descripcion": "Router con funciones de firewall.",
        "precio": 110,
        "imagen": "img/Router.avif",
        "disponible": False
    },
    {
        "id": 5,
        "nombre": "Disco cifrado",
        "descripcion": "Unidad externa con cifrado de datos.",
        "precio": 95,
        "imagen": "img/Disco-cifrado.webp",
        "disponible": True
    },
    {
        "id": 6,
        "nombre": "Filtro de privacidad",
        "descripcion": "Protector visual para pantalla de portátil.",
        "precio": 25,
        "imagen": "img/Filtro.jpg",
        "disponible": False
    }
]

@app.get("/productos")
def obtener_productos():
    return productos

@app.get("/")
def inicio():
    return FileResponse(Base_DIR / "index.html")

@app.get("/style.css")
def estilo():
    return FileResponse(Base_DIR / "style.css", media_type="text/css")

@app.get("/script.js")
def script():
    return FileResponse(Base_DIR / "script.js", media_type="application/javascript")

@app.get("/registro")
def registro():
    return FileResponse(Base_DIR / "registro.html")

@app.get("/img/{nombre_imagen}")
def imagen(nombre_imagen: str):
    return FileResponse(Base_DIR / "img" / nombre_imagen)
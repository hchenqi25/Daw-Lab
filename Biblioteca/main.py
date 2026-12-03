from fastapi import FastAPI
from fastapi.responses import FileResponse
from pathlib import Path

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent

libros = [
 {
 "id": 1,
 "titulo": "Fundamentos de programación",
 "descripcion": "Introducción a la programación."
 },
 {
 "id": 2,
 "titulo": "Aprendiendo Python",
 "descripcion": "Fundamentos del lenguaje Python."
 },
 {
 "id": 3,
 "titulo": "Desarrollo web",
 "descripcion": "HTML, CSS y JavaScript."
 }
]

@app.get("/libros")
def obtener_libros():
    return libros

@app.get("/")
def inicio():
 return FileResponse(BASE_DIR / "index.html")
@app.get("/style.css")
def estilos():
 return FileResponse(BASE_DIR / "style.css", media_type="text/css")
@app.get("/script.js")
def javascript():
 return FileResponse(BASE_DIR / "script.js", media_type="application/javascript")

@app.get("/registro")
def registro():
    return FileResponse(BASE_DIR / "registro.html")
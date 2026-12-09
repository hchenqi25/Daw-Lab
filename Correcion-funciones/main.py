from fastapi import FastAPI
from fastapi.responses import FileResponse
from pathlib import Path

app = FastAPI()
BASE_DIR = Path(__file__).resolve().parent

libros = [
    {"titulo": "Don Quijote", "autor": "Miguel de Cervantes"},
    {"titulo": "El principito", "autor": "Antoine de Saint-Exupéry"},
    {"titulo": "1984", "autor": "George Orwell"}
]

@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html")

@app.get("/script.js")
def javascript():
    return FileResponse(BASE_DIR / "script.js")

"""Faltaba la s en libro """
@app.get("/libros")
def obtener_libros():
    return {"libros": libros}


"""Escribo la funcion para que agarre los estilos del css y los muestre en la pagina web"""
@app.get("/styles.css")
def estilos():
    return FileResponse(BASE_DIR / "styles.css")
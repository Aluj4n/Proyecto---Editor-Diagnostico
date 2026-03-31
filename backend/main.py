from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database.database import engine, Base
from database import models

# 1. Importamos todos los routers
from routers.generate_pdf import router_reports
from routers.templates import router_templates
from routers.ai import router_transcription # <--- Importamos tu código de IA

# Creamos las tablas de la base de datos
Base.metadata.create_all(bind=engine)

app = FastAPI(title="LEES API - Inteligencia Médica")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Registramos las rutas con sus prefijos
app.include_router(router_reports, prefix="/reports")
app.include_router(router_templates, prefix="/templates")
app.include_router(router_transcription, prefix="/ai") # <--- Aquí queda conectado el micrófono

@app.get("/")
def read_root():
    return {"mensaje": "Servidor LEES con IA Activo"}
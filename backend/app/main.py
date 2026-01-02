from fastapi import FastAPI
from pydantic import BaseModel
from app.queue import ambil_antrian

app = FastAPI()

class AntrianRequest(BaseModel):
    nama: str
    poli: str

@app.post("/antrian")
def buat_antrian(data: AntrianRequest):
    nomor = ambil_antrian(data.poli)
    return {
        "nama": data.nama,
        "poli": data.poli,
        "nomor_antrian": nomor
    }
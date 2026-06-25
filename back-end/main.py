from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI(title="Minha API de Clima")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CONFIGURAÇÃO DA NOVA API (WeatherAPI) ---
API_KEY = "53191c62899041fdadf11944262506" 
BASE_URL = "http://api.weatherapi.com/v1/current.json" # <-- Link novo!

@app.get("/clima/{cidade}")
def obter_previsao_tempo(cidade: str):
    # Parâmetros específicos do WeatherAPI
    parametros = {
        "key": API_KEY,  # WeatherAPI usa 'key' em vez de 'appid'
       # Antes estava assim:
    # "q": cidade,

    # Mude para isso:
    "q": f"{cidade}, Brazil",
        "lang": "pt"     # WeatherAPI usa 'pt' para português
    }

    resposta = requests.get(BASE_URL, params=parametros)

    if resposta.status_code == 200:
        dados_brutos = resposta.json()
        
        # O formato de resposta deles é diferente, já ajustei para o seu front-end!
        return {
            "cidade": dados_brutos["location"]["name"],
            "temperatura_atual": dados_brutos["current"]["temp_c"],
            "sensacao_termica": dados_brutos["current"]["feelslike_c"],
            "descricao": dados_brutos["current"]["condition"]["text"].capitalize(),
            "umidade": f"{dados_brutos['current']['humidity']}%"
        }
        
    elif resposta.status_code == 400: # WeatherAPI retorna 400 quando não acha a cidade
        raise HTTPException(status_code=404, detail="Cidade não encontrada na base de dados.")
    else:
        print(f"\n--- ERRO DA API EXTERNA --- \n{resposta.text}\n")
        raise HTTPException(status_code=500, detail="Erro ao se comunicar com a API de clima externa.")
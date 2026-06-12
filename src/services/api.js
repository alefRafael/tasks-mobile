import axios from 'axios';

// ATENÇÃO: Altere para o IP da sua máquina na rede local
// Use o IP, não "localhost", para funcionar no celular/emulador.
// Exemplo: const BASE_URL = 'http://192.168.0.10:3000';

const BASE_URL = 'http://192.168.1.101:3000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

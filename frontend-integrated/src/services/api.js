import axios from 'axios'

// Configuração base do Axios
// Altere a URL base quando o backend estiver rodando
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// ============ ARTISTAS ============
export const artistasService = {
  listar: () => api.get('/artistas'),
  buscarPorId: (id) => api.get(`/artistas/${id}`),
  criar: (artista) => api.post('/artistas', artista),
  atualizar: (id, artista) => api.put(`/artistas/${id}`, artista),
  excluir: (id) => api.delete(`/artistas/${id}`)
}

// ============ ÁLBUNS ============
export const albunsService = {
  listar: () => api.get('/albuns'),
  buscarPorId: (id) => api.get(`/albuns/${id}`),
  criar: (album) => api.post('/albuns', album),
  atualizar: (id, album) => api.put(`/albuns/${id}`, album),
  excluir: (id) => api.delete(`/albuns/${id}`)
}

// ============ MÚSICAS ============
export const musicasService = {
  listar: () => api.get('/musicas'),
  buscarPorId: (id) => api.get(`/musicas/${id}`),
  criar: (musica) => api.post('/musicas', musica),
  atualizar: (id, musica) => api.put(`/musicas/${id}`, musica),
  excluir: (id) => api.delete(`/musicas/${id}`)
}

export default api

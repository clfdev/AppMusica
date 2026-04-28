import { useState, useEffect, useCallback } from 'react'
import { artistasService, albunsService, musicasService } from './services/api'
import Artistas from './components/Artistas'
import Albuns from './components/Albuns'
import Musicas from './components/Musicas'
import './styles/App.css'

function App() {
  const [artistas, setArtistas] = useState([])
  const [albuns, setAlbuns] = useState([])
  const [musicas, setMusicas] = useState([])
  // Status do backend: 'checking' | 'online' | 'offline'
  const [backendStatus, setBackendStatus] = useState('checking')
  const [erro, setErro] = useState(null)

  // ============ Funções de carregamento ============
  const carregarArtistas = useCallback(async () => {
    try {
      const res = await artistasService.listar()
      setArtistas(res.data)
      return true
    } catch (err) {
      console.error('Erro ao carregar artistas:', err)
      return false
    }
  }, [])

  const carregarAlbuns = useCallback(async () => {
    try {
      const res = await albunsService.listar()
      setAlbuns(res.data)
      return true
    } catch (err) {
      console.error('Erro ao carregar álbuns:', err)
      return false
    }
  }, [])

  const carregarMusicas = useCallback(async () => {
    try {
      const res = await musicasService.listar()
      setMusicas(res.data)
      return true
    } catch (err) {
      console.error('Erro ao carregar músicas:', err)
      return false
    }
  }, [])

  // Recarrega todos os dados (usado após operações que possam afetar várias entidades,
  // como excluir um artista que cascateia em álbuns e músicas)
  const recarregarTudo = useCallback(async () => {
    const [a, b, c] = await Promise.all([
      carregarArtistas(),
      carregarAlbuns(),
      carregarMusicas()
    ])
    if (a && b && c) {
      setBackendStatus('online')
      setErro(null)
    } else {
      setBackendStatus('offline')
      setErro('Não foi possível conectar ao backend. Verifique se ele está rodando em http://localhost:8080.')
    }
  }, [carregarArtistas, carregarAlbuns, carregarMusicas])

  // Carrega tudo ao montar a aplicação
  useEffect(() => {
    recarregarTudo()
  }, [recarregarTudo])

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-block">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2"/>
                <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <div className="logo-text">
              <h1>Music Manager</h1>
              <span className="tagline">Sistema de gerenciamento musical</span>
            </div>
          </div>

          <div className={`status-pill status-${backendStatus}`}>
            <span className="status-dot"></span>
            <span>
              {backendStatus === 'online' && 'Backend conectado'}
              {backendStatus === 'offline' && 'Backend desconectado'}
              {backendStatus === 'checking' && 'Conectando...'}
            </span>
          </div>
        </div>
      </header>

      {/* Banner de erro de conexão */}
      {erro && (
        <div className="error-banner">
          <span>⚠️ {erro}</span>
          <button onClick={recarregarTudo} className="btn-retry">Tentar novamente</button>
        </div>
      )}

      {/* Main */}
      <main className="app-main">
        <div className="grid">
          <Artistas
            artistas={artistas}
            recarregarTudo={recarregarTudo}
            backendOnline={backendStatus === 'online'}
          />
          <Albuns
            albuns={albuns}
            artistas={artistas}
            recarregarTudo={recarregarTudo}
            backendOnline={backendStatus === 'online'}
          />
          <Musicas
            musicas={musicas}
            albuns={albuns}
            recarregarTudo={recarregarTudo}
            backendOnline={backendStatus === 'online'}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <span>Frontend React · Backend Java Spring Boot · {artistas.length} artistas · {albuns.length} álbuns · {musicas.length} músicas</span>
      </footer>
    </div>
  )
}

export default App

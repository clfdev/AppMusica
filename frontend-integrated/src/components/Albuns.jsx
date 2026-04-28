import { useState } from 'react'
import { albunsService } from '../services/api'
import '../styles/Card.css'

function Albuns({ albuns, artistas, recarregarTudo, backendOnline }) {
  const [nome, setNome] = useState('')
  const [ano, setAno] = useState('')
  const [artistaId, setArtistaId] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [carregando, setCarregando] = useState(false)

  const limparFormulario = () => {
    setNome('')
    setAno('')
    setArtistaId('')
    setSelectedId(null)
  }

  const tratarErro = (err, acao) => {
    console.error(`Erro ao ${acao}:`, err)
    const msg = err.response?.data?.message
              || err.response?.data?.fields
              || err.message
              || 'Erro desconhecido'
    alert(`Erro ao ${acao}: ${typeof msg === 'string' ? msg : JSON.stringify(msg)}`)
  }

  // Monta o payload (DTO) que o backend espera
  const montarPayload = () => ({
    nome: nome.trim(),
    ano: parseInt(ano, 10),
    artistaId: artistaId ? parseInt(artistaId, 10) : null
  })

  const adicionar = async () => {
    if (!nome.trim()) {
      alert('Digite o nome do álbum.')
      return
    }
    if (!ano.trim() || isNaN(parseInt(ano))) {
      alert('Digite um ano válido.')
      return
    }
    setCarregando(true)
    try {
      await albunsService.criar(montarPayload())
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'adicionar álbum')
    } finally {
      setCarregando(false)
    }
  }

  const alterar = async () => {
    if (!selectedId) {
      alert('Selecione um álbum para alterar.')
      return
    }
    if (!nome.trim() || !ano.trim()) {
      alert('Preencha todos os campos obrigatórios.')
      return
    }
    setCarregando(true)
    try {
      await albunsService.atualizar(selectedId, montarPayload())
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'alterar álbum')
    } finally {
      setCarregando(false)
    }
  }

  const excluir = async () => {
    if (!selectedId) {
      alert('Selecione um álbum para excluir.')
      return
    }
    if (!confirm('Tem certeza? As músicas vinculadas a este álbum também serão excluídas.')) return
    setCarregando(true)
    try {
      await albunsService.excluir(selectedId)
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'excluir álbum')
    } finally {
      setCarregando(false)
    }
  }

  const selecionar = (album) => {
    if (selectedId === album.id) {
      limparFormulario()
    } else {
      setSelectedId(album.id)
      setNome(album.nome)
      setAno(String(album.ano))
      setArtistaId(album.artista?.id ? String(album.artista.id) : '')
    }
  }

  const getArtistaNome = (album) => {
    // O backend devolve o objeto artista aninhado dentro do álbum
    if (album.artista?.nome) return album.artista.nome
    return 'Sem artista'
  }

  const desabilitado = !backendOnline || carregando

  return (
    <section className="section-card">
      <div className="section-header">
        <div className="section-title-block">
          <div className="section-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="12" r="0.5" fill="currentColor"/>
            </svg>
          </div>
          <h2 className="section-title">Álbuns</h2>
        </div>
        <span className="section-counter">{albuns.length}</span>
      </div>

      <div className="form-block">
        <div className="form-field">
          <label className="form-label" htmlFor="album-nome">Nome do Álbum</label>
          <input
            id="album-nome"
            type="text"
            className="form-input"
            placeholder="Digite o nome do álbum"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={desabilitado}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="album-ano">Ano de Lançamento</label>
          <input
            id="album-ano"
            type="number"
            className="form-input"
            placeholder="Digite o ano do álbum"
            value={ano}
            onChange={(e) => setAno(e.target.value)}
            disabled={desabilitado}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="album-artista">Artista (opcional)</label>
          <select
            id="album-artista"
            className="form-select"
            value={artistaId}
            onChange={(e) => setArtistaId(e.target.value)}
            disabled={desabilitado}
          >
            <option value="">Selecione um artista</option>
            {artistas.map(a => (
              <option key={a.id} value={a.id}>{a.nome}</option>
            ))}
          </select>
        </div>

        <div className="button-row">
          <button className="btn btn-primary" onClick={adicionar} disabled={desabilitado}>
            {carregando ? '...' : 'Adicionar'}
          </button>
          <button className="btn btn-warning" onClick={alterar} disabled={desabilitado || !selectedId}>
            Alterar
          </button>
          <button className="btn btn-danger" onClick={excluir} disabled={desabilitado || !selectedId}>
            Excluir
          </button>
        </div>
      </div>

      <div className="list-block">
        {albuns.length === 0 ? (
          <div className="list-empty">
            {backendOnline ? 'Nenhum álbum cadastrado' : 'Aguardando conexão com o backend...'}
          </div>
        ) : (
          albuns.map(album => (
            <div
              key={album.id}
              className={`list-item ${selectedId === album.id ? 'selected' : ''}`}
              onClick={() => selecionar(album)}
            >
              <span className="item-name">{album.nome}</span>
              <span className="item-meta">
                {album.ano} · {getArtistaNome(album)}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Albuns

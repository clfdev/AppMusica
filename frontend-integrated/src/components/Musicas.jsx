import { useState } from 'react'
import { musicasService } from '../services/api'
import '../styles/Card.css'

function Musicas({ musicas, albuns, recarregarTudo, backendOnline }) {
  const [nome, setNome] = useState('')
  const [duracao, setDuracao] = useState('')
  const [albumId, setAlbumId] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [carregando, setCarregando] = useState(false)

  const limparFormulario = () => {
    setNome('')
    setDuracao('')
    setAlbumId('')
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

  const montarPayload = () => ({
    nome: nome.trim(),
    duracao: duracao.trim(),
    albumId: albumId ? parseInt(albumId, 10) : null
  })

  const validarDuracao = (d) => /^\d{1,3}:[0-5]\d$/.test(d.trim())

  const adicionar = async () => {
    if (!nome.trim()) {
      alert('Digite o nome da música.')
      return
    }
    if (!validarDuracao(duracao)) {
      alert('A duração deve estar no formato mm:ss (ex: 3:45).')
      return
    }
    setCarregando(true)
    try {
      await musicasService.criar(montarPayload())
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'adicionar música')
    } finally {
      setCarregando(false)
    }
  }

  const alterar = async () => {
    if (!selectedId) {
      alert('Selecione uma música para alterar.')
      return
    }
    if (!nome.trim() || !validarDuracao(duracao)) {
      alert('Preencha todos os campos. Duração no formato mm:ss.')
      return
    }
    setCarregando(true)
    try {
      await musicasService.atualizar(selectedId, montarPayload())
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'alterar música')
    } finally {
      setCarregando(false)
    }
  }

  const excluir = async () => {
    if (!selectedId) {
      alert('Selecione uma música para excluir.')
      return
    }
    if (!confirm('Tem certeza que deseja excluir esta música?')) return
    setCarregando(true)
    try {
      await musicasService.excluir(selectedId)
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'excluir música')
    } finally {
      setCarregando(false)
    }
  }

  const selecionar = (musica) => {
    if (selectedId === musica.id) {
      limparFormulario()
    } else {
      setSelectedId(musica.id)
      setNome(musica.nome)
      setDuracao(musica.duracao)
      setAlbumId(musica.album?.id ? String(musica.album.id) : '')
    }
  }

  const getAlbumNome = (musica) => {
    if (musica.album?.nome) return musica.album.nome
    return 'Sem álbum'
  }

  const desabilitado = !backendOnline || carregando

  return (
    <section className="section-card">
      <div className="section-header">
        <div className="section-title-block">
          <div className="section-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="2"/>
              <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <h2 className="section-title">Músicas</h2>
        </div>
        <span className="section-counter">{musicas.length}</span>
      </div>

      <div className="form-block">
        <div className="form-field">
          <label className="form-label" htmlFor="musica-nome">Nome da Música</label>
          <input
            id="musica-nome"
            type="text"
            className="form-input"
            placeholder="Digite o nome da música"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={desabilitado}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="musica-duracao">Duração (mm:ss)</label>
          <input
            id="musica-duracao"
            type="text"
            className="form-input"
            placeholder="Ex: 3:45"
            value={duracao}
            onChange={(e) => setDuracao(e.target.value)}
            disabled={desabilitado}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="musica-album">Álbum (opcional)</label>
          <select
            id="musica-album"
            className="form-select"
            value={albumId}
            onChange={(e) => setAlbumId(e.target.value)}
            disabled={desabilitado}
          >
            <option value="">Selecione um álbum</option>
            {albuns.map(a => (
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
        {musicas.length === 0 ? (
          <div className="list-empty">
            {backendOnline ? 'Nenhuma música cadastrada' : 'Aguardando conexão com o backend...'}
          </div>
        ) : (
          musicas.map(musica => (
            <div
              key={musica.id}
              className={`list-item ${selectedId === musica.id ? 'selected' : ''}`}
              onClick={() => selecionar(musica)}
            >
              <span className="item-name">{musica.nome}</span>
              <span className="item-meta">
                {musica.duracao} · {getAlbumNome(musica)}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Musicas

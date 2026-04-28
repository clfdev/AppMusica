import { useState } from 'react'
import { artistasService } from '../services/api'
import '../styles/Card.css'

function Artistas({ artistas, recarregarTudo, backendOnline }) {
  const [nome, setNome] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [carregando, setCarregando] = useState(false)

  const limparFormulario = () => {
    setNome('')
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

  const adicionar = async () => {
    if (!nome.trim()) {
      alert('Digite o nome do artista.')
      return
    }
    setCarregando(true)
    try {
      await artistasService.criar({ nome: nome.trim() })
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'adicionar artista')
    } finally {
      setCarregando(false)
    }
  }

  const alterar = async () => {
    if (!selectedId) {
      alert('Selecione um artista para alterar.')
      return
    }
    if (!nome.trim()) {
      alert('Digite o novo nome do artista.')
      return
    }
    setCarregando(true)
    try {
      await artistasService.atualizar(selectedId, { nome: nome.trim() })
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'alterar artista')
    } finally {
      setCarregando(false)
    }
  }

  const excluir = async () => {
    if (!selectedId) {
      alert('Selecione um artista para excluir.')
      return
    }
    if (!confirm('Tem certeza? Os álbuns e músicas vinculados a este artista também serão excluídos.')) return
    setCarregando(true)
    try {
      await artistasService.excluir(selectedId)
      limparFormulario()
      await recarregarTudo()
    } catch (err) {
      tratarErro(err, 'excluir artista')
    } finally {
      setCarregando(false)
    }
  }

  const selecionar = (artista) => {
    if (selectedId === artista.id) {
      limparFormulario()
    } else {
      setSelectedId(artista.id)
      setNome(artista.nome)
    }
  }

  const desabilitado = !backendOnline || carregando

  return (
    <section className="section-card">
      <div className="section-header">
        <div className="section-title-block">
          <div className="section-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
          <h2 className="section-title">Artistas</h2>
        </div>
        <span className="section-counter">{artistas.length}</span>
      </div>

      <div className="form-block">
        <div className="form-field">
          <label className="form-label" htmlFor="artista-nome">Nome do Artista</label>
          <input
            id="artista-nome"
            type="text"
            className="form-input"
            placeholder="Digite o nome do artista"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            disabled={desabilitado}
          />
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
        {artistas.length === 0 ? (
          <div className="list-empty">
            {backendOnline ? 'Nenhum artista cadastrado' : 'Aguardando conexão com o backend...'}
          </div>
        ) : (
          artistas.map(artista => (
            <div
              key={artista.id}
              className={`list-item ${selectedId === artista.id ? 'selected' : ''}`}
              onClick={() => selecionar(artista)}
            >
              <span className="item-name">{artista.nome}</span>
              <span className="item-meta">ID #{artista.id}</span>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Artistas

package com.musicmanager.service;

import com.musicmanager.dto.ArtistaDTO;
import com.musicmanager.exception.ResourceNotFoundException;
import com.musicmanager.model.Artista;
import com.musicmanager.repository.ArtistaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ArtistaService {

    @Autowired
    private ArtistaRepository artistaRepository;

    public List<Artista> listarTodos() {
        return artistaRepository.findAll();
    }

    public Artista buscarPorId(Long id) {
        return artistaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Artista", id));
    }

    public Artista criar(ArtistaDTO dto) {
        Artista artista = new Artista(dto.getNome());
        return artistaRepository.save(artista);
    }

    public Artista atualizar(Long id, ArtistaDTO dto) {
        Artista artista = buscarPorId(id);
        artista.setNome(dto.getNome());
        return artistaRepository.save(artista);
    }

    public void excluir(Long id) {
        Artista artista = buscarPorId(id);
        artistaRepository.delete(artista);
    }
}

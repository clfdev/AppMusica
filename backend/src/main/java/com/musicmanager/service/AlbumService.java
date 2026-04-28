package com.musicmanager.service;

import com.musicmanager.dto.AlbumDTO;
import com.musicmanager.exception.ResourceNotFoundException;
import com.musicmanager.model.Album;
import com.musicmanager.model.Artista;
import com.musicmanager.repository.AlbumRepository;
import com.musicmanager.repository.ArtistaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlbumService {

    @Autowired
    private AlbumRepository albumRepository;

    @Autowired
    private ArtistaRepository artistaRepository;

    public List<Album> listarTodos() {
        return albumRepository.findAll();
    }

    public Album buscarPorId(Long id) {
        return albumRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Álbum", id));
    }

    public List<Album> listarPorArtista(Long artistaId) {
        return albumRepository.findByArtistaId(artistaId);
    }

    public Album criar(AlbumDTO dto) {
        Album album = new Album(dto.getNome(), dto.getAno());
        if (dto.getArtistaId() != null) {
            Artista artista = artistaRepository.findById(dto.getArtistaId())
                    .orElseThrow(() -> new ResourceNotFoundException("Artista", dto.getArtistaId()));
            album.setArtista(artista);
        }
        return albumRepository.save(album);
    }

    public Album atualizar(Long id, AlbumDTO dto) {
        Album album = buscarPorId(id);
        album.setNome(dto.getNome());
        album.setAno(dto.getAno());

        if (dto.getArtistaId() != null) {
            Artista artista = artistaRepository.findById(dto.getArtistaId())
                    .orElseThrow(() -> new ResourceNotFoundException("Artista", dto.getArtistaId()));
            album.setArtista(artista);
        } else {
            album.setArtista(null);
        }
        return albumRepository.save(album);
    }

    public void excluir(Long id) {
        Album album = buscarPorId(id);
        albumRepository.delete(album);
    }
}

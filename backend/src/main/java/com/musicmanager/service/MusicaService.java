package com.musicmanager.service;

import com.musicmanager.dto.MusicaDTO;
import com.musicmanager.exception.ResourceNotFoundException;
import com.musicmanager.model.Album;
import com.musicmanager.model.Musica;
import com.musicmanager.repository.AlbumRepository;
import com.musicmanager.repository.MusicaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MusicaService {

    @Autowired
    private MusicaRepository musicaRepository;

    @Autowired
    private AlbumRepository albumRepository;

    public List<Musica> listarTodas() {
        return musicaRepository.findAll();
    }

    public Musica buscarPorId(Long id) {
        return musicaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Música", id));
    }

    public List<Musica> listarPorAlbum(Long albumId) {
        return musicaRepository.findByAlbumId(albumId);
    }

    public Musica criar(MusicaDTO dto) {
        Musica musica = new Musica(dto.getNome(), dto.getDuracao());
        if (dto.getAlbumId() != null) {
            Album album = albumRepository.findById(dto.getAlbumId())
                    .orElseThrow(() -> new ResourceNotFoundException("Álbum", dto.getAlbumId()));
            musica.setAlbum(album);
        }
        return musicaRepository.save(musica);
    }

    public Musica atualizar(Long id, MusicaDTO dto) {
        Musica musica = buscarPorId(id);
        musica.setNome(dto.getNome());
        musica.setDuracao(dto.getDuracao());

        if (dto.getAlbumId() != null) {
            Album album = albumRepository.findById(dto.getAlbumId())
                    .orElseThrow(() -> new ResourceNotFoundException("Álbum", dto.getAlbumId()));
            musica.setAlbum(album);
        } else {
            musica.setAlbum(null);
        }
        return musicaRepository.save(musica);
    }

    public void excluir(Long id) {
        Musica musica = buscarPorId(id);
        musicaRepository.delete(musica);
    }
}

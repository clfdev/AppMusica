package com.musicmanager.controller;

import com.musicmanager.dto.MusicaDTO;
import com.musicmanager.model.Musica;
import com.musicmanager.service.MusicaService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/musicas")
public class MusicaController {

    @Autowired
    private MusicaService musicaService;

    @GetMapping
    public ResponseEntity<List<Musica>> listar(@RequestParam(required = false) Long albumId) {
        if (albumId != null) {
            return ResponseEntity.ok(musicaService.listarPorAlbum(albumId));
        }
        return ResponseEntity.ok(musicaService.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Musica> buscar(@PathVariable Long id) {
        return ResponseEntity.ok(musicaService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<Musica> criar(@Valid @RequestBody MusicaDTO dto) {
        Musica criada = musicaService.criar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(criada);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Musica> atualizar(@PathVariable Long id, @Valid @RequestBody MusicaDTO dto) {
        return ResponseEntity.ok(musicaService.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        musicaService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}

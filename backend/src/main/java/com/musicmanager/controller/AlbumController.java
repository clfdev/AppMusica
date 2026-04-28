package com.musicmanager.controller;

import com.musicmanager.dto.AlbumDTO;
import com.musicmanager.model.Album;
import com.musicmanager.service.AlbumService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/albuns")
public class AlbumController {

    @Autowired
    private AlbumService albumService;

    @GetMapping
    public ResponseEntity<List<Album>> listar(@RequestParam(required = false) Long artistaId) {
        if (artistaId != null) {
            return ResponseEntity.ok(albumService.listarPorArtista(artistaId));
        }
        return ResponseEntity.ok(albumService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Album> buscar(@PathVariable Long id) {
        return ResponseEntity.ok(albumService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<Album> criar(@Valid @RequestBody AlbumDTO dto) {
        Album criado = albumService.criar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(criado);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Album> atualizar(@PathVariable Long id, @Valid @RequestBody AlbumDTO dto) {
        return ResponseEntity.ok(albumService.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        albumService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}

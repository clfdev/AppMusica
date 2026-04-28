package com.musicmanager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class MusicaDTO {

    @NotBlank(message = "O nome da música é obrigatório")
    @Size(max = 200, message = "O nome deve ter no máximo 200 caracteres")
    private String nome;

    @NotBlank(message = "A duração é obrigatória")
    @Pattern(regexp = "^\\d{1,3}:[0-5]\\d$", message = "A duração deve estar no formato mm:ss (ex: 3:45)")
    private String duracao;

    private Long albumId;

    public MusicaDTO() {}

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getDuracao() { return duracao; }
    public void setDuracao(String duracao) { this.duracao = duracao; }

    public Long getAlbumId() { return albumId; }
    public void setAlbumId(Long albumId) { this.albumId = albumId; }
}

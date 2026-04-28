package com.musicmanager.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "musicas")
public class Musica {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "O nome da música é obrigatório")
    @Size(max = 200, message = "O nome deve ter no máximo 200 caracteres")
    @Column(nullable = false, length = 200)
    private String nome;

    @NotBlank(message = "A duração é obrigatória")
    @Pattern(regexp = "^\\d{1,3}:[0-5]\\d$", message = "A duração deve estar no formato mm:ss (ex: 3:45)")
    @Column(nullable = false, length = 10)
    private String duracao;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "album_id")
    private Album album;

    public Musica() {}

    public Musica(String nome, String duracao) {
        this.nome = nome;
        this.duracao = duracao;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getDuracao() { return duracao; }
    public void setDuracao(String duracao) { this.duracao = duracao; }

    public Album getAlbum() { return album; }
    public void setAlbum(Album album) { this.album = album; }
}

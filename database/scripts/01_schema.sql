-- ============================================================
-- 01_schema.sql
-- Script DDL: criação das tabelas do Music Manager
-- ------------------------------------------------------------
-- Banco: MySQL 8.0+
-- Compatível com: db4free.net, MySQL local, Aiven, Railway, etc.
-- ============================================================
--
-- IMPORTANTE p/ db4free.net:
-- O banco já é criado automaticamente no momento do cadastro
-- (com o nome que você definiu no signup). Não execute
-- "CREATE DATABASE" — basta selecionar o seu banco no phpMyAdmin
-- e rodar este script.
-- ============================================================

-- Garante encoding correto (acentos, caracteres especiais)
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- ============================================================
-- TABELA: artistas
-- ============================================================
CREATE TABLE IF NOT EXISTS artistas (
    id    BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome  VARCHAR(150) NOT NULL,

    INDEX idx_artistas_nome (nome)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABELA: albuns
-- ============================================================
CREATE TABLE IF NOT EXISTS albuns (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome        VARCHAR(200) NOT NULL,
    ano         INT          NOT NULL,
    artista_id  BIGINT       NULL,

    -- Validação: ano não pode ser anterior a 1900
    CONSTRAINT chk_album_ano CHECK (ano >= 1900),

    -- Relacionamento com artistas
    CONSTRAINT fk_album_artista
        FOREIGN KEY (artista_id) REFERENCES artistas(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    INDEX idx_albuns_nome       (nome),
    INDEX idx_albuns_artista_id (artista_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- TABELA: musicas
-- ============================================================
CREATE TABLE IF NOT EXISTS musicas (
    id        BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome      VARCHAR(200) NOT NULL,
    duracao   VARCHAR(10)  NOT NULL,
    album_id  BIGINT       NULL,

    -- Relacionamento com albuns
    CONSTRAINT fk_musica_album
        FOREIGN KEY (album_id) REFERENCES albuns(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    INDEX idx_musicas_nome     (nome),
    INDEX idx_musicas_album_id (album_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- VERIFICAÇÃO
-- ============================================================
SHOW TABLES;

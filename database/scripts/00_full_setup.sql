-- ============================================================
-- 00_full_setup.sql
-- Script ÚNICO: schema + dados de exemplo
-- ------------------------------------------------------------
-- Use este arquivo se quiser configurar tudo de uma vez.
-- É a junção dos arquivos 01_schema.sql + 02_seed_data.sql.
--
-- Para db4free.net:
-- 1. Cadastre-se em https://www.db4free.net/signup.php
-- 2. Faça login no phpMyAdmin: https://www.db4free.net/phpMyAdmin/
-- 3. Selecione o seu banco no menu lateral esquerdo
-- 4. Vá na aba "SQL" e cole TODO este script
-- 5. Clique em "Executar" / "Go"
-- ============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Limpa tabelas antigas (se existirem)
DROP TABLE IF EXISTS musicas;
DROP TABLE IF EXISTS albuns;
DROP TABLE IF EXISTS artistas;

-- ============================================================
-- SCHEMA
-- ============================================================
CREATE TABLE artistas (
    id    BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome  VARCHAR(150) NOT NULL,
    INDEX idx_artistas_nome (nome)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE albuns (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome        VARCHAR(200) NOT NULL,
    ano         INT          NOT NULL,
    artista_id  BIGINT       NULL,
    CONSTRAINT chk_album_ano CHECK (ano >= 1900),
    CONSTRAINT fk_album_artista
        FOREIGN KEY (artista_id) REFERENCES artistas(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_albuns_nome       (nome),
    INDEX idx_albuns_artista_id (artista_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE musicas (
    id        BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome      VARCHAR(200) NOT NULL,
    duracao   VARCHAR(10)  NOT NULL,
    album_id  BIGINT       NULL,
    CONSTRAINT fk_musica_album
        FOREIGN KEY (album_id) REFERENCES albuns(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_musicas_nome     (nome),
    INDEX idx_musicas_album_id (album_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- DADOS DE EXEMPLO
-- ============================================================
INSERT INTO artistas (id, nome) VALUES
    (1, 'Pink Floyd'),
    (2, 'Queen'),
    (3, 'Radiohead'),
    (4, 'The Beatles'),
    (5, 'Led Zeppelin'),
    (6, 'Daft Punk'),
    (7, 'Caetano Veloso');

INSERT INTO albuns (id, nome, ano, artista_id) VALUES
    (1,  'The Dark Side of the Moon', 1973, 1),
    (2,  'The Wall',                  1979, 1),
    (3,  'Wish You Were Here',        1975, 1),
    (4,  'A Night at the Opera',      1975, 2),
    (5,  'News of the World',         1977, 2),
    (6,  'OK Computer',               1997, 3),
    (7,  'In Rainbows',               2007, 3),
    (8,  'Abbey Road',                1969, 4),
    (9,  'Sgt. Pepper''s Lonely Hearts Club Band', 1967, 4),
    (10, 'Led Zeppelin IV',           1971, 5),
    (11, 'Random Access Memories',    2013, 6),
    (12, 'Transa',                    1972, 7);

INSERT INTO musicas (nome, duracao, album_id) VALUES
    ('Time',                       '7:01', 1),
    ('Money',                      '6:23', 1),
    ('Us and Them',                '7:49', 1),
    ('Another Brick in the Wall',  '3:59', 2),
    ('Comfortably Numb',           '6:23', 2),
    ('Wish You Were Here',         '5:34', 3),
    ('Shine On You Crazy Diamond', '13:31', 3),
    ('Bohemian Rhapsody',          '5:55', 4),
    ('Love of My Life',            '3:38', 4),
    ('We Will Rock You',           '2:01', 5),
    ('We Are the Champions',       '2:59', 5),
    ('Paranoid Android',           '6:23', 6),
    ('Karma Police',                '4:21', 6),
    ('No Surprises',                '3:48', 6),
    ('15 Step',                     '3:57', 7),
    ('Weird Fishes/Arpeggi',        '5:18', 7),
    ('Come Together',              '4:19', 8),
    ('Something',                  '3:03', 8),
    ('Here Comes the Sun',         '3:05', 8),
    ('Lucy in the Sky with Diamonds', '3:28', 9),
    ('A Day in the Life',          '5:39', 9),
    ('Stairway to Heaven',         '8:02', 10),
    ('Black Dog',                  '4:55', 10),
    ('Get Lucky',                  '6:07', 11),
    ('Instant Crush',              '5:37', 11),
    ('You Don''t Know Me',         '3:55', 12),
    ('Triste Bahia',               '6:08', 12);

-- ============================================================
-- RESULTADO
-- ============================================================
SELECT 'Setup concluído!' AS status,
       (SELECT COUNT(*) FROM artistas) AS artistas,
       (SELECT COUNT(*) FROM albuns)   AS albuns,
       (SELECT COUNT(*) FROM musicas)  AS musicas;

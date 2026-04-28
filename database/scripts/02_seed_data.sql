-- ============================================================
-- 02_seed_data.sql
-- Script DML: inserção de dados de exemplo
-- ------------------------------------------------------------
-- Execute APÓS o 01_schema.sql.
-- Pode ser rodado mais de uma vez (limpa antes de inserir).
-- ============================================================

SET NAMES utf8mb4;

-- Desativa checagem temporária de FK para limpar com segurança
SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE musicas;
TRUNCATE TABLE albuns;
TRUNCATE TABLE artistas;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- ARTISTAS
-- ============================================================
INSERT INTO artistas (id, nome) VALUES
    (1, 'Pink Floyd'),
    (2, 'Queen'),
    (3, 'Radiohead'),
    (4, 'The Beatles'),
    (5, 'Led Zeppelin'),
    (6, 'Daft Punk'),
    (7, 'Caetano Veloso');

-- ============================================================
-- ÁLBUNS
-- ============================================================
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

-- ============================================================
-- MÚSICAS
-- ============================================================
INSERT INTO musicas (nome, duracao, album_id) VALUES
    -- The Dark Side of the Moon
    ('Time',                       '7:01', 1),
    ('Money',                      '6:23', 1),
    ('Us and Them',                '7:49', 1),
    -- The Wall
    ('Another Brick in the Wall',  '3:59', 2),
    ('Comfortably Numb',           '6:23', 2),
    -- Wish You Were Here
    ('Wish You Were Here',         '5:34', 3),
    ('Shine On You Crazy Diamond', '13:31', 3),
    -- A Night at the Opera
    ('Bohemian Rhapsody',          '5:55', 4),
    ('Love of My Life',            '3:38', 4),
    -- News of the World
    ('We Will Rock You',           '2:01', 5),
    ('We Are the Champions',       '2:59', 5),
    -- OK Computer
    ('Paranoid Android',           '6:23', 6),
    ('Karma Police',                '4:21', 6),
    ('No Surprises',                '3:48', 6),
    -- In Rainbows
    ('15 Step',                     '3:57', 7),
    ('Weird Fishes/Arpeggi',        '5:18', 7),
    -- Abbey Road
    ('Come Together',              '4:19', 8),
    ('Something',                  '3:03', 8),
    ('Here Comes the Sun',         '3:05', 8),
    -- Sgt. Pepper's
    ('Lucy in the Sky with Diamonds', '3:28', 9),
    ('A Day in the Life',          '5:39', 9),
    -- Led Zeppelin IV
    ('Stairway to Heaven',         '8:02', 10),
    ('Black Dog',                  '4:55', 10),
    -- Random Access Memories
    ('Get Lucky',                  '6:07', 11),
    ('Instant Crush',              '5:37', 11),
    -- Transa
    ('You Don''t Know Me',         '3:55', 12),
    ('Triste Bahia',               '6:08', 12);

-- ============================================================
-- VERIFICAÇÃO
-- ============================================================
SELECT 'Artistas inseridos:' AS info, COUNT(*) AS total FROM artistas
UNION ALL
SELECT 'Álbuns inseridos:',   COUNT(*) FROM albuns
UNION ALL
SELECT 'Músicas inseridas:',  COUNT(*) FROM musicas;

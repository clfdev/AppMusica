-- ============================================================
-- 04_queries_examples.sql
-- Consultas SQL úteis para testar e explorar o banco
-- ------------------------------------------------------------
-- Cole essas queries no phpMyAdmin (aba SQL) ou MySQL Workbench
-- para validar o estado do banco a qualquer momento.
-- ============================================================

-- 1. Listar todos os artistas em ordem alfabética
SELECT id, nome
FROM artistas
ORDER BY nome;


-- 2. Listar todos os álbuns com o nome do artista
SELECT
    a.id,
    a.nome  AS album,
    a.ano,
    ar.nome AS artista
FROM albuns a
LEFT JOIN artistas ar ON a.artista_id = ar.id
ORDER BY a.ano DESC;


-- 3. Listar todas as músicas com álbum e artista
SELECT
    m.id,
    m.nome    AS musica,
    m.duracao,
    al.nome   AS album,
    ar.nome   AS artista
FROM musicas m
LEFT JOIN albuns   al ON m.album_id = al.id
LEFT JOIN artistas ar ON al.artista_id = ar.id
ORDER BY ar.nome, al.ano, m.id;


-- 4. Quantos álbuns cada artista tem?
SELECT
    ar.nome                   AS artista,
    COUNT(al.id)              AS total_albuns
FROM artistas ar
LEFT JOIN albuns al ON al.artista_id = ar.id
GROUP BY ar.id, ar.nome
ORDER BY total_albuns DESC, ar.nome;


-- 5. Quantas músicas cada álbum tem?
SELECT
    al.nome              AS album,
    al.ano,
    ar.nome              AS artista,
    COUNT(m.id)          AS total_musicas
FROM albuns al
LEFT JOIN artistas ar ON al.artista_id = ar.id
LEFT JOIN musicas  m  ON m.album_id    = al.id
GROUP BY al.id, al.nome, al.ano, ar.nome
ORDER BY total_musicas DESC, al.nome;


-- 6. Buscar todas as músicas de um artista específico
SELECT
    m.nome    AS musica,
    m.duracao,
    al.nome   AS album,
    al.ano
FROM musicas m
JOIN albuns   al ON m.album_id    = al.id
JOIN artistas ar ON al.artista_id = ar.id
WHERE ar.nome = 'Pink Floyd'
ORDER BY al.ano, m.id;


-- 7. Álbuns lançados antes dos anos 80
SELECT nome, ano
FROM albuns
WHERE ano < 1980
ORDER BY ano;


-- 8. Música mais longa por álbum (curiosidade)
SELECT
    al.nome AS album,
    m.nome  AS musica_mais_longa,
    m.duracao
FROM albuns al
JOIN musicas m ON m.album_id = al.id
WHERE m.duracao = (
    SELECT MAX(m2.duracao)
    FROM musicas m2
    WHERE m2.album_id = al.id
)
ORDER BY al.nome;


-- 9. Resumo geral do banco
SELECT
    (SELECT COUNT(*) FROM artistas) AS total_artistas,
    (SELECT COUNT(*) FROM albuns)   AS total_albuns,
    (SELECT COUNT(*) FROM musicas)  AS total_musicas;


-- 10. Estrutura das tabelas (para conferir colunas e tipos)
DESCRIBE artistas;
DESCRIBE albuns;
DESCRIBE musicas;

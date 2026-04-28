-- Dados iniciais carregados automaticamente no perfil H2
-- (apenas para facilitar testes durante o desenvolvimento)

INSERT INTO artistas (nome) VALUES ('Pink Floyd');
INSERT INTO artistas (nome) VALUES ('Queen');
INSERT INTO artistas (nome) VALUES ('Radiohead');

INSERT INTO albuns (nome, ano, artista_id) VALUES ('The Dark Side of the Moon', 1973, 1);
INSERT INTO albuns (nome, ano, artista_id) VALUES ('The Wall', 1979, 1);
INSERT INTO albuns (nome, ano, artista_id) VALUES ('A Night at the Opera', 1975, 2);
INSERT INTO albuns (nome, ano, artista_id) VALUES ('OK Computer', 1997, 3);

INSERT INTO musicas (nome, duracao, album_id) VALUES ('Time', '7:01', 1);
INSERT INTO musicas (nome, duracao, album_id) VALUES ('Money', '6:23', 1);
INSERT INTO musicas (nome, duracao, album_id) VALUES ('Another Brick in the Wall', '3:59', 2);
INSERT INTO musicas (nome, duracao, album_id) VALUES ('Bohemian Rhapsody', '5:55', 3);
INSERT INTO musicas (nome, duracao, album_id) VALUES ('Paranoid Android', '6:23', 4);

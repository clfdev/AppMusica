-- ============================================================
-- 03_drop_all.sql
-- Script de limpeza: remove todas as tabelas do projeto
-- ------------------------------------------------------------
-- ATENÇÃO: este script APAGA todas as tabelas e seus dados.
-- Use somente quando quiser recomeçar do zero.
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS musicas;
DROP TABLE IF EXISTS albuns;
DROP TABLE IF EXISTS artistas;

SET FOREIGN_KEY_CHECKS = 1;

-- Verifica que tudo foi removido
SHOW TABLES;

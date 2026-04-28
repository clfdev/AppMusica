# 🗄️ Music Manager - Database (MySQL)

Scripts SQL (DDL + DML) do banco de dados MySQL para o projeto Music Manager,
preparados para uso no **db4free.net** (servidor MySQL gratuito na nuvem).

> ⚠️ **Aviso (abril/2026):** o `db4free.net` está enfrentando instabilidades
> e o domínio aparece em status de "redemption period" no WHOIS. Se ele estiver
> indisponível quando você tentar usar, veja a seção **"Alternativas gratuitas"**
> no final deste README — os mesmos scripts funcionam em qualquer MySQL 8.0+.

---

## 📁 Estrutura da pasta

```
database/
├── README.md
├── ER_diagram.txt                                  → diagrama ER em ASCII
├── application-mysql-db4free.example.properties    → modelo de configuração p/ o backend
└── scripts/
    ├── 00_full_setup.sql       → DDL + DML em um só arquivo (mais prático)
    ├── 01_schema.sql           → apenas DDL (criação de tabelas)
    ├── 02_seed_data.sql        → apenas DML (inserção de dados)
    ├── 03_drop_all.sql         → apaga todas as tabelas (reset)
    └── 04_queries_examples.sql → consultas SQL úteis para teste
```

---

## 🚀 Passo a passo: usando o db4free.net

### 1️⃣ Criar conta no db4free.net

1. Acesse https://www.db4free.net/signup.php
2. Preencha o formulário:
   - **Database name** → escolha um nome (ex: `musicdb_caio`)
   - **Username** → escolha um nome de usuário (ex: `caio_user`)
   - **Password** → uma senha forte (anote!)
   - **Email** → seu e-mail (precisa confirmar)
3. Clique em **Signup**
4. Verifique sua caixa de entrada e clique no link de confirmação

> 💡 O **database** já é criado automaticamente — você não precisa rodar `CREATE DATABASE`.

### 2️⃣ Criar as tabelas via phpMyAdmin

1. Acesse https://www.db4free.net/phpMyAdmin/
2. Faça login com seu **usuário** e **senha**
3. No menu lateral esquerdo, clique no nome do seu **banco**
4. Clique na aba **SQL** no topo da página
5. Abra o arquivo `scripts/00_full_setup.sql` em um editor de texto
6. **Copie todo o conteúdo** e cole na caixa de texto SQL do phpMyAdmin
7. Clique em **Executar** (ou **Go**)

✅ Pronto! As 3 tabelas (`artistas`, `albuns`, `musicas`) foram criadas e populadas.

### 3️⃣ Conferir se deu certo

Ainda no phpMyAdmin, na aba **SQL**, cole e execute:

```sql
SELECT 'Artistas' AS tabela, COUNT(*) AS total FROM artistas
UNION ALL
SELECT 'Álbuns',   COUNT(*) FROM albuns
UNION ALL
SELECT 'Músicas',  COUNT(*) FROM musicas;
```

Você deve ver 7 artistas, 12 álbuns e 27 músicas.

### 4️⃣ Configurar o backend para apontar para o db4free.net

Edite `backend/src/main/resources/application-mysql.properties` e troque:

```properties
spring.datasource.url=jdbc:mysql://db4free.net:3306/SEU_BANCO?useSSL=false&serverTimezone=America/Sao_Paulo&allowPublicKeyRetrieval=true&characterEncoding=utf8&useUnicode=true
spring.datasource.username=SEU_USUARIO
spring.datasource.password=SUA_SENHA
```

(O arquivo `application-mysql-db4free.example.properties` nesta pasta tem
um modelo completo pronto pra copiar.)

Depois, em `backend/src/main/resources/application.properties`, mude:

```properties
spring.profiles.active=h2
```

para:

```properties
spring.profiles.active=mysql
```

### 5️⃣ Rodar o backend

No Eclipse, botão direito em `MusicManagerApplication.java` → **Run As → Java Application**.

No console você deve ver algo como:
```
HikariPool-1 - Added connection com.mysql.cj.jdbc.ConnectionImpl@...
Tomcat started on port 8080
```

Acesse http://localhost:8080/api/artistas — os dados que você inseriu via phpMyAdmin
agora vêm direto do db4free!

---

## 🛠️ Outros scripts disponíveis

### Resetar o banco do zero
Se quiser limpar tudo e começar de novo:

1. No phpMyAdmin → aba **SQL**
2. Cole o conteúdo de `03_drop_all.sql` → executar
3. Cole o conteúdo de `00_full_setup.sql` → executar

### Explorar com queries de exemplo
O arquivo `04_queries_examples.sql` tem 10 consultas úteis: contagem de álbuns
por artista, músicas mais longas por álbum, busca por artista específico, etc.
Cole no phpMyAdmin uma a uma para testar.

### Rodar DDL e DML separadamente
Se preferir: primeiro `01_schema.sql`, depois `02_seed_data.sql`.
O resultado é idêntico ao `00_full_setup.sql`.

---

## 🆘 Problemas comuns

**❌ "Access denied for user '...'@'...'"**
→ Confira que usuário/senha estão corretos. No db4free, o nome do banco e o nome
do usuário podem ser diferentes — não confunda.

**❌ "Communications link failure"**
→ O servidor db4free pode estar fora do ar (acontece com frequência). Tente novamente
em alguns minutos ou use uma alternativa (ver abaixo).

**❌ "Public Key Retrieval is not allowed"**
→ Adicione `allowPublicKeyRetrieval=true` na URL JDBC (já incluído no nosso modelo).

**❌ "The server time zone value 'XYZ' is unrecognized"**
→ Adicione `serverTimezone=America/Sao_Paulo` na URL JDBC (já incluído).

**❌ Backend conecta mas não enxerga as tabelas**
→ A URL JDBC está apontando para o banco errado. O nome do banco no db4free
é o que você definiu no signup, não o nome do projeto.

**❌ "Loading local data is disabled"**
→ Esse erro é do `LOAD DATA LOCAL INFILE`, que o db4free bloqueia. Nossos scripts
não usam isso, então não deve aparecer. Se aparecer, use só os `INSERT` normais.

---

## 🌐 Alternativas gratuitas (se o db4free.net estiver fora)

Caso o db4free.net não esteja funcionando, qualquer um destes serve — os scripts
deste projeto funcionam sem alteração em todos eles:

| Serviço | Free tier | Observações |
|---|---|---|
| **Aiven** (`aiven.io`) | 1 mês grátis com $300 de crédito | MySQL/PostgreSQL gerenciado |
| **FreeSQLDatabase** (`freesqldatabase.com`) | 5 MB grátis | Limite muito pequeno, só p/ teste |
| **Railway** (`railway.app`) | $5/mês de crédito grátis | Deploy fácil de MySQL |
| **PlanetScale** (`planetscale.com`) | Hobby tier grátis | MySQL serverless |
| **MySQL local** | grátis | Instalar localmente é o mais confiável |

Em qualquer um deles, o procedimento é o mesmo:
1. Cadastre-se e crie um banco
2. Pegue: **host**, **porta**, **database**, **usuário**, **senha**
3. Cole esses dados no `application-mysql.properties` do backend
4. Rode os scripts SQL via phpMyAdmin/MySQL Workbench/CLI

---

## 📊 Diagrama do banco

Veja o arquivo `ER_diagram.txt` para o diagrama de entidade-relacionamento
em formato texto. Resumo:

- **artistas (1)** ── tem ──> **(N) álbuns**
- **álbuns (1)** ── tem ──> **(N) músicas**
- Exclusão em cascata: apagar um artista apaga seus álbuns e músicas

---

**Próxima etapa:** trocar o profile do backend para `mysql` e rodar o frontend
(`npm run dev`) para validar a stack completa rodando ponta a ponta. 🎵

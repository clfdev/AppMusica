# 📚 Guia completo: usando o MySQL com db4free.net

Vou te guiar em **6 fases** detalhadas, do zero até o backend salvando dados no servidor remoto. Reserve uns 30 minutos para tudo.

---

## 🎯 FASE 1 — Cadastrar conta no db4free.net

### Passo 1.1 — Acessar o site de cadastro

Abra o navegador e vá para:
```
https://www.db4free.net/signup.php
```

Se a página não carregar ou der erro de "site não encontrado", o serviço pode estar fora do ar. Nesse caso, pule para a seção de alternativas no final deste guia.

### Passo 1.2 — Preencher o formulário

Você vai ver 5 campos:

| Campo | O que preencher | Exemplo |
|---|---|---|
| **Database name** | Nome do seu banco. Use letras minúsculas, números e underscore. Geralmente o sistema exige um nome único globalmente, então adicione algo pessoal. | `musicdb_caiof` |
| **Username** | Seu usuário do MySQL. Pode ser igual ao nome do banco. **Limite: 16 caracteres.** | `caiof_user` |
| **Password** | Senha forte, pelo menos 8 caracteres. **ANOTE EM ALGUM LUGAR!** | `MinhaSenh@123` |
| **Confirm password** | Repita a senha | `MinhaSenh@123` |
| **Email address** | E-mail real (você precisa confirmar) | `caio@email.com` |

**⚠️ MUITO IMPORTANTE:** anote em um arquivo de texto ou no Bloco de Notas estas 4 informações antes de prosseguir:
```
Host:      db4free.net
Port:      3306
Database:  musicdb_caiof    ← o que você escolheu
Username:  caiof_user       ← o que você escolheu
Password:  MinhaSenh@123    ← a senha que você definiu
```

Sem isso você não conseguirá conectar nem o phpMyAdmin nem o backend.

### Passo 1.3 — Aceitar termos e cadastrar

- Marque a caixa "I have read and understood..." (li e entendi os termos)
- Clique no botão **Signup**
- Se aparecer um erro tipo "username already exists" ou "database already exists", escolha um nome diferente (mais único) e tente novamente

### Passo 1.4 — Confirmar o e-mail

- Abra sua caixa de entrada (verifique também a pasta de spam)
- Procure um e-mail do **db4free.net** com assunto sobre "account activation"
- Clique no link de ativação dentro do e-mail
- Você verá uma mensagem de confirmação no navegador

🎉 Pronto, sua conta está ativa e o seu banco já existe (vazio) no servidor.

---

## 🎯 FASE 2 — Acessar o phpMyAdmin

O phpMyAdmin é a interface web oficial do db4free para gerenciar o banco. É lá que você vai rodar os scripts SQL.

### Passo 2.1 — Abrir o phpMyAdmin

Acesse no navegador:
```
https://www.db4free.net/phpMyAdmin/
```

Você verá uma tela de login com dois campos: **Username** e **Password**.

### Passo 2.2 — Fazer login

- **Username:** o usuário que você criou (ex: `caiof_user`)
- **Password:** a senha que você definiu (ex: `MinhaSenh@123`)
- Clique em **Go** (ou **Entrar**, se estiver em português)

### Passo 2.3 — Selecionar seu banco

Após o login, no **menu lateral esquerdo**, você verá uma lista de bancos. Clique no nome do **seu banco** (ex: `musicdb_caiof`).

A área central da página vai mudar para mostrar as informações desse banco. Como ele está vazio, deve aparecer uma mensagem do tipo "No tables found in database".

---

## 🎯 FASE 3 — Criar as tabelas e popular com dados

### Passo 3.1 — Abrir a aba SQL

No phpMyAdmin, com seu banco selecionado, no topo da área central você verá várias abas: **Structure**, **SQL**, **Search**, **Query**, **Export**, **Import**, **Operations**, etc.

Clique na aba **SQL**.

Vai abrir uma caixa de texto grande onde você pode digitar/colar comandos SQL.

### Passo 3.2 — Abrir o script no seu computador

No seu computador, navegue até a pasta onde extraiu o `database-mysql.zip`:
```
database/scripts/00_full_setup.sql
```

Abra esse arquivo no **Bloco de Notas**, **VS Code**, **Notepad++** ou qualquer editor de texto.

### Passo 3.3 — Copiar e colar todo o conteúdo

- No editor de texto: pressione `Ctrl+A` (selecionar tudo) → `Ctrl+C` (copiar)
- Volte para o navegador, na aba SQL do phpMyAdmin
- Clique dentro da caixa de texto SQL → pressione `Ctrl+V` (colar)

Você verá todo o script aparecer na caixa.

### Passo 3.4 — Executar o script

- Role a página para baixo até encontrar o botão **Go** (ou **Executar**)
- Clique no botão

O servidor vai processar o script. Em alguns segundos você verá:

✅ Mensagens verdes de sucesso para cada comando
✅ Uma tabela final com 4 colunas:
```
status              artistas    albuns    musicas
Setup concluído!    7           12        27
```

Se aparecer **algum erro vermelho**, me avise qual mensagem e eu te ajudo a interpretar.

### Passo 3.5 — Conferir as tabelas criadas

No menu lateral esquerdo, clique de novo no nome do seu banco (para "atualizar"). Agora deve aparecer 3 sub-itens debaixo dele:
- `albuns`
- `artistas`
- `musicas`

Clique em **artistas** → você vê a estrutura. Clique na aba **Browse** (ou **Mostrar**) → vê os 7 artistas cadastrados (Pink Floyd, Queen, etc.).

🎉 Banco de dados configurado!

---

## 🎯 FASE 4 — Configurar o backend para usar o MySQL

Agora você precisa dizer ao backend Java para parar de usar o H2 (em memória) e passar a usar o MySQL no db4free.

### Passo 4.1 — Abrir o backend no Eclipse

Abra o Eclipse com o projeto `music-manager-backend` que você já importou.

### Passo 4.2 — Editar o arquivo de configuração do MySQL

No **Project Explorer** do Eclipse, navegue até:
```
music-manager-backend
└── src/main/resources
    └── application-mysql.properties
```

Dê duplo clique para abrir.

O arquivo está com configuração para MySQL local. Você vai **substituir o conteúdo todo** pela configuração do db4free.

### Passo 4.3 — Substituir o conteúdo

**Apague tudo** o que está no arquivo (`Ctrl+A`, depois `Delete`) e cole isto, **trocando os valores** com os SEUS dados:

```properties
# =====================================================
# CONFIGURAÇÃO MYSQL - db4free.net
# =====================================================

spring.datasource.url=jdbc:mysql://db4free.net:3306/SEU_BANCO?useSSL=false&serverTimezone=America/Sao_Paulo&allowPublicKeyRetrieval=true&characterEncoding=utf8&useUnicode=true
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.username=SEU_USUARIO
spring.datasource.password=SUA_SENHA

# JPA / Hibernate
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
spring.jpa.hibernate.ddl-auto=update

# Pool de conexões reduzido (db4free é compartilhado)
spring.datasource.hikari.maximum-pool-size=3
spring.datasource.hikari.minimum-idle=1
spring.datasource.hikari.connection-timeout=30000

# Mostra SQL no console
spring.jpa.show-sql=true
```

**Agora substitua os 3 placeholders** pelas suas informações:

| Placeholder | Substitua por | Exemplo |
|---|---|---|
| `SEU_BANCO` (na URL) | nome do seu banco | `musicdb_caiof` |
| `SEU_USUARIO` | seu username | `caiof_user` |
| `SUA_SENHA` | sua senha | `MinhaSenh@123` |

Resultado de exemplo (NÃO use estes valores, são fictícios):
```properties
spring.datasource.url=jdbc:mysql://db4free.net:3306/musicdb_caiof?useSSL=false&serverTimezone=America/Sao_Paulo&allowPublicKeyRetrieval=true&characterEncoding=utf8&useUnicode=true
spring.datasource.username=caiof_user
spring.datasource.password=MinhaSenh@123
```

Salve o arquivo: `Ctrl+S`.

### Passo 4.4 — Trocar o profile ativo de H2 para MySQL

Ainda no `src/main/resources`, abra o arquivo:
```
application.properties
```

Procure a linha:
```properties
spring.profiles.active=h2
```

E **troque para**:
```properties
spring.profiles.active=mysql
```

Salve com `Ctrl+S`.

---

## 🎯 FASE 5 — Rodar o backend conectado ao MySQL

### Passo 5.1 — Parar o backend (se estiver rodando)

Se o backend ainda estiver rodando da execução anterior (com H2), pare ele:

- No Eclipse, abra a aba **Console** (no painel inferior)
- Clique no **quadrado vermelho** (ícone Terminate) no canto superior direito da aba Console

### Passo 5.2 — Executar com a nova configuração

- No Project Explorer, navegue até `src/main/java/com.musicmanager/MusicManagerApplication.java`
- Botão direito → **Run As → Java Application**

### Passo 5.3 — Acompanhar o log no Console

Você deve ver o log do Spring Boot. Procure por estas linhas-chave:

```
The following 1 profile is active: "mysql"     ← mostra que está usando MySQL
HikariPool-1 - Starting...
HikariPool-1 - Added connection com.mysql.cj.jdbc.ConnectionImpl@xxx   ← conectou!
Tomcat started on port 8080 (http)
Started MusicManagerApplication in X.XXX seconds
```

⏱️ **Demora um pouco mais** que o H2 (uns 15-30 segundos), porque está conectando a um servidor remoto.

### Passo 5.4 — Possíveis erros e soluções

Se aparecer um erro **vermelho** no console, identifique pela mensagem:

**❌ `Communications link failure`**
→ O servidor db4free está fora do ar ou sua internet bloqueou. Tente novamente em 5 minutos.

**❌ `Access denied for user 'xxx'@'yyy'`**
→ Username ou senha errados. Confira o `application-mysql.properties`.

**❌ `Unknown database 'xxx'`**
→ Nome do banco errado na URL JDBC. Confira se digitou exatamente como cadastrou no db4free.

**❌ `Public Key Retrieval is not allowed`**
→ Faltou `allowPublicKeyRetrieval=true` na URL (já está no modelo acima).

**❌ `The driver could not establish a secure connection`**
→ Faltou `useSSL=false` na URL (já está no modelo).

---

## 🎯 FASE 6 — Testar se está funcionando ponta a ponta

### Passo 6.1 — Testar a API no navegador

Com o backend rodando, abra o navegador e acesse:

```
http://localhost:8080/api/artistas
```

Você deve ver um JSON com os artistas que estão **no servidor remoto**:
```json
[
  {"id":1,"nome":"Pink Floyd"},
  {"id":2,"nome":"Queen"},
  {"id":3,"nome":"Radiohead"},
  {"id":4,"nome":"The Beatles"},
  {"id":5,"nome":"Led Zeppelin"},
  {"id":6,"nome":"Daft Punk"},
  {"id":7,"nome":"Caetano Veloso"}
]
```

Teste também:
- http://localhost:8080/api/albuns (12 álbuns)
- http://localhost:8080/api/musicas (27 músicas)

### Passo 6.2 — Testar pelo frontend React

Abra um terminal/CMD na pasta `frontend/` e rode:

```bash
npm install
npm run dev
```

Acesse http://localhost:3000 — você verá os artistas, álbuns e músicas aparecendo na interface, vindos do db4free!

### Passo 6.3 — Validar que está realmente persistindo no servidor

O teste definitivo: **adicione um artista pelo frontend** e veja ele aparecer no phpMyAdmin.

1. No frontend (porta 3000), digite no campo "Nome do Artista": `Teste Persistência`
2. Clique em **Adicionar**
3. Volte para o phpMyAdmin no navegador (https://www.db4free.net/phpMyAdmin/)
4. Clique em **artistas** no menu lateral → aba **Browse**
5. Você verá o artista que acabou de cadastrar no frontend ali na lista! 🎉

Isso prova que: **frontend → backend → MySQL remoto** está funcionando ponta a ponta.

### Passo 6.4 — Verificar persistência após reiniciar

A grande diferença em relação ao H2: agora os dados **NÃO somem** quando você reinicia o backend.

1. No Eclipse, pare o backend (quadrado vermelho)
2. Rode novamente: botão direito em `MusicManagerApplication.java` → **Run As → Java Application**
3. Acesse http://localhost:8080/api/artistas
4. O artista "Teste Persistência" continua lá ✨

---

## 🌐 E se o db4free.net estiver fora do ar?

Se você não conseguir nem cadastrar nem acessar o site, use uma alternativa. Recomendo **FreeSQLDatabase** por ser o mais simples:

**Alternativa rápida: FreeSQLDatabase**
1. Acesse https://www.freesqldatabase.com/
2. Cadastre-se com e-mail (gratuito, 5MB de espaço — suficiente para este projeto)
3. Você receberá por e-mail: **host**, **database**, **username**, **password**, **port**
4. No `application-mysql.properties`, troque `db4free.net:3306` por `<host>:<port>` que vieram no e-mail
5. Continue do **Passo 4.3** acima

Os scripts SQL são idênticos — funcionam em qualquer MySQL 8.

---

## 📌 Checklist final

Confirme que você fez tudo:

- [ ] Cadastrei conta no db4free.net e confirmei e-mail
- [ ] Anotei: host, port, database, username, password
- [ ] Acessei phpMyAdmin e fiz login
- [ ] Rodei o script `00_full_setup.sql` na aba SQL
- [ ] Confirmei que apareceram 3 tabelas (artistas, albuns, musicas)
- [ ] Editei `application-mysql.properties` com minhas credenciais
- [ ] Troquei `spring.profiles.active=h2` por `mysql` no `application.properties`
- [ ] Rodei o backend e vi `profile is active: "mysql"` no console
- [ ] Acessei `http://localhost:8080/api/artistas` e vi os dados
- [ ] Adicionei algo pelo frontend e confirmei no phpMyAdmin

Quando terminar, me conte como foi! Se travou em algum passo, copia a mensagem de erro que apareceu e te ajudo a destravar. 🎵

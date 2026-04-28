# 🎵 Music Manager - Backend

Backend REST em **Java + Spring Boot** para o sistema de gerenciamento musical.
Suporta dois bancos de dados via *profiles*: **H2** (em memória, padrão) e **MySQL**.

## 🛠️ Tecnologias

- **Java 17**
- **Spring Boot 3.3.5**
- **Spring Web** (REST API)
- **Spring Data JPA** (ORM)
- **Spring Validation** (Bean Validation)
- **H2 Database** (banco em memória)
- **MySQL 8** (banco relacional)
- **Maven** (gerenciamento de dependências)

## 📦 Importando no Eclipse IDE

1. Abra o Eclipse IDE
2. `File` → `Import...` → `Maven` → `Existing Maven Projects`
3. Selecione a pasta `backend/`
4. Clique em `Finish`
5. Aguarde o Maven baixar todas as dependências (a primeira vez demora alguns minutos)
6. Clique com o botão direito em `MusicManagerApplication.java` → `Run As` → `Spring Boot App` (ou `Java Application`)

## 🚀 Executando a aplicação

### Opção 1: Pelo Eclipse
Botão direito em `MusicManagerApplication.java` → `Run As` → `Spring Boot App`

### Opção 2: Via terminal (Maven)
```bash
# Perfil padrão (H2 - banco em memória)
./mvnw spring-boot:run

# Forçando perfil MySQL
./mvnw spring-boot:run -Dspring-boot.run.profiles=mysql
```

A API ficará disponível em: **http://localhost:8080**

## 🗄️ Configuração dos bancos de dados

### 🟢 H2 (perfil padrão - desenvolvimento)
Banco em memória, **não precisa instalar nada**. Já vem populado com dados de exemplo (`data.sql`).

- **Console web**: http://localhost:8080/h2-console
- **JDBC URL**: `jdbc:h2:mem:musicdb`
- **Usuário**: `sa`
- **Senha**: *(vazia)*

### 🔵 MySQL (perfil de produção)

1. Instale o MySQL Server 8.0+
2. Crie o banco de dados:
   ```sql
   CREATE DATABASE musicdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Ajuste o usuário e senha em `src/main/resources/application-mysql.properties`
4. Para ativar o MySQL como padrão, edite `src/main/resources/application.properties`:
   ```properties
   spring.profiles.active=mysql
   ```

> 💡 As tabelas são criadas automaticamente pelo Hibernate (`ddl-auto=update`).

## 📋 Endpoints REST

Base URL: `http://localhost:8080/api`

### 👤 Artistas
| Método | Endpoint              | Descrição                |
|--------|-----------------------|--------------------------|
| GET    | `/api/artistas`       | Listar todos os artistas |
| GET    | `/api/artistas/{id}`  | Buscar artista por ID    |
| POST   | `/api/artistas`       | Criar novo artista       |
| PUT    | `/api/artistas/{id}`  | Atualizar artista        |
| DELETE | `/api/artistas/{id}`  | Excluir artista          |

### 💿 Álbuns
| Método | Endpoint                              | Descrição                       |
|--------|---------------------------------------|---------------------------------|
| GET    | `/api/albuns`                         | Listar todos os álbuns          |
| GET    | `/api/albuns?artistaId={id}`          | Listar álbuns por artista       |
| GET    | `/api/albuns/{id}`                    | Buscar álbum por ID             |
| POST   | `/api/albuns`                         | Criar novo álbum                |
| PUT    | `/api/albuns/{id}`                    | Atualizar álbum                 |
| DELETE | `/api/albuns/{id}`                    | Excluir álbum                   |

### 🎵 Músicas
| Método | Endpoint                            | Descrição                       |
|--------|-------------------------------------|---------------------------------|
| GET    | `/api/musicas`                      | Listar todas as músicas         |
| GET    | `/api/musicas?albumId={id}`         | Listar músicas por álbum        |
| GET    | `/api/musicas/{id}`                 | Buscar música por ID            |
| POST   | `/api/musicas`                      | Criar nova música               |
| PUT    | `/api/musicas/{id}`                 | Atualizar música                |
| DELETE | `/api/musicas/{id}`                 | Excluir música                  |

### 📝 Exemplos de payload (JSON)

**POST /api/artistas**
```json
{ "nome": "The Beatles" }
```

**POST /api/albuns**
```json
{ "nome": "Abbey Road", "ano": 1969, "artistaId": 1 }
```

**POST /api/musicas**
```json
{ "nome": "Come Together", "duracao": "4:19", "albumId": 1 }
```

## 📁 Estrutura do projeto

```
backend/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/com/musicmanager/
│   │   │   ├── MusicManagerApplication.java
│   │   │   ├── config/
│   │   │   │   └── CorsConfig.java          (CORS p/ frontend)
│   │   │   ├── controller/                  (Endpoints REST)
│   │   │   │   ├── ArtistaController.java
│   │   │   │   ├── AlbumController.java
│   │   │   │   └── MusicaController.java
│   │   │   ├── dto/                         (Data Transfer Objects)
│   │   │   ├── exception/                   (Tratamento de erros)
│   │   │   ├── model/                       (Entidades JPA)
│   │   │   ├── repository/                  (Interfaces JPA)
│   │   │   └── service/                     (Regras de negócio)
│   │   └── resources/
│   │       ├── application.properties             (config principal)
│   │       ├── application-h2.properties          (perfil H2)
│   │       ├── application-mysql.properties       (perfil MySQL)
│   │       └── data.sql                           (dados iniciais p/ H2)
│   └── test/
│       └── java/com/musicmanager/
│           └── MusicManagerApplicationTests.java
└── README.md
```

## 🔗 Integração com o frontend

O frontend React (em `frontend/`) já está configurado para consumir esta API.
O CORS está liberado para as portas `3000` (Vite/React padrão) e `5173`.

---

**Próxima etapa:** criar a pasta `database/` com os scripts SQL (DDL) do MySQL.

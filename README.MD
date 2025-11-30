# Gerenciador de Produtos - ADO

Projeto desenvolvido por **Gabriel** e **Nicolas** para a disciplina de Desenvolvimento de Sistemas Web (4º Semestre ADS - Senac).

## 🛠 Tecnologias Utilizadas

* **Back-end:** Java 21, Spring Boot 3.4.12, H2 Database (Banco em memória).
* **Front-end:** HTML5, CSS3, JavaScript (Vanilla/Fetch API), Bootstrap 5.

---

## 🚀 Como rodar o projeto

### 1. Banco de Dados
Não é necessário instalar nenhum banco de dados. O projeto utiliza o **H2 Database**, que roda em memória e inicia automaticamente junto com a aplicação Java.

### 2. Rodando o Back-end (API)
1.  Abra o terminal na pasta `gerenciador-produtos`.
2.  Execute o comando para iniciar o servidor:
    ```bash
    mvn spring-boot:run
    ```
    *(Ou execute a classe `GerenciadorProdutosApplication` pela sua IDE)*.
3.  Aguarde a mensagem de confirmação: `Tomcat started on port 8080`.

### 3. Rodando o Front-end (Tela)
1.  Entre na pasta `front-end-produtos-v2`.
2.  Como o projeto utiliza requisições via Fetch API, recomenda-se usar o **Live Server** (extensão do VS Code) para abrir o arquivo `index.html`.
    * *Isso evitará bloqueios de segurança (CORS) do navegador.*

---

## 🔍 Como acessar o Banco de Dados (H2 Console)
Para visualizar os dados cadastrados durante a execução (conforme roteiro de correção):

1.  Com o Back-end rodando, acesse no navegador: `http://localhost:8080/h2-console`
2.  Preencha os dados de conexão:
    * **Driver Class:** `org.h2.Driver`
    * **JDBC URL:** `jdbc:h2:mem:testdb`
    * **User Name:** `sa`
    * **Password:** *(deixar em branco)*
3.  Clique em **Connect**.
4.  Para ver os produtos, execute o SQL: `SELECT * FROM tb_produtos;`
# Suporte do Nico

Ajustes no seu site WordPress, sempre com a aprovação de uma pessoa.

> 🚧 **Em construção.** O plano está pronto, e o código está começando. O andamento está em [docs/passo-a-passo.md](docs/passo-a-passo.md).

## A ideia

1. O cliente pede um ajuste no chat, como "troca o telefone do rodapé".
2. O **Nico**, o agente de IA, prepara a mudança.
3. O desenvolvedor confere o antes e depois e aprova.
4. O site é atualizado, e o cliente recebe o link.

**O que este projeto quer provar:** dá para usar IA num site de verdade sem entregar o site para ela. A IA só propõe. Quem confere e executa é o código, depois da aprovação.

## O que está planejado

| Parte | Tecnologia |
|---|---|
| Site e painel | Angular 22, TypeScript e Angular Material |
| Servidor | Java 25 e Spring Boot 4.2 |
| Banco e fila | PostgreSQL, Spring Data JPA e Flyway |
| Login | Spring Security |
| Inteligência artificial | Spring AI, com Ollama ou um serviço online |
| Plugin do WordPress | PHP |
| Testes | JUnit, Testcontainers, Vitest, Playwright e PHPUnit |

## Ligar no computador

Você precisa do Java 25 e do Docker aberto.

1. Copie o arquivo `.env.example` com o nome `.env` e troque a senha.
2. Na raiz do projeto, ligue o banco: `docker compose up -d --wait`
3. Na pasta `backend`, ligue o servidor: `./mvnw spring-boot:run`
4. Abra http://localhost:8080/health. A resposta deve ser `{"status":"ok"}`.

## Documentos

- [Plano e regras do sistema](docs/plano.md)
- [Passo a passo](docs/passo-a-passo.md)
- [Por que Angular e Java](docs/decisoes/0001-angular-e-java.md)
- [Skills usadas para programar com IA](docs/skills.md)

## Licença

O sistema usa a licença [MIT](LICENSE). O plugin, na pasta `plugin`, usa a [GPL, versão 2 ou mais nova](plugin/LICENSE), que é o padrão do WordPress. As skills em `.claude/skills` são de outras pessoas e têm licenças próprias, listadas em [docs/skills.md](docs/skills.md).

Projeto independente, sem ligação com a WordPress Foundation. Todos os dados de exemplo são fictícios.

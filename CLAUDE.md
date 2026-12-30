# Instruções do projeto para a IA

O sistema se chama **Suporte do Nico**, e o agente, **Nico**. Não use "WordPress" no nome, no endereço ou no logo: só para explicar o serviço.

Suporte em que o cliente pede um ajuste no site WordPress, a IA prepara, uma pessoa aprova e o cliente recebe o link.
Antes de mudar algo, leia `docs/plano.md`. As skills instaladas estão explicadas em `docs/skills.md`.

## Do pedido até o código (Superpowers)

| Momento | Skill |
|---|---|
| Ideia ou mudança nova | `brainstorming` |
| Plano aprovado, antes do código | `writing-plans` |
| Fazer o que está no plano | `executing-plans` |
| Escrever código | `test-driven-development` |
| Apareceu um erro | `systematic-debugging` |
| Antes de dizer "pronto" | `verification-before-completion` |
| Revisar | `requesting-code-review` e `receiving-code-review` |
| Terminar uma parte | `finishing-a-development-branch` |

Onde estas regras e uma skill discordarem, valem estas:

- Os textos das skills citam `superpowers:nome`. Aqui o nome é só `nome`.
- O desenho do projeto é `docs/plano.md`. Os planos de cada etapa ficam em `docs/etapas/`.
- Quem aprova pedido é só o desenvolvedor. Dia de atendimento e próximo dia útil são calculados no código, nunca pela IA. As regras estão em `docs/plano.md`, parte 3.
- Peça um "ok" por etapa. Com ele, faça a etapa inteira e explique em palavras simples.
- Use `executing-plans`. Só use `subagent-driven-development` ou `dispatching-parallel-agents` se a Renata pedir: gastam mais.
- `brainstorming` é o caminho normal para uma ideia. `grilling` entra só quando a Renata pedir perguntas difíceis: no máximo três por vez, em português.
- Nomes do sistema ficam em `docs/glossario.md`, e decisões em `docs/decisoes/`, em vez dos lugares que `domain-modeling` sugere.
- As aulas do `/teach` ficam todas em `aprender/`, em português, nunca na raiz.
- Fatos você mesmo procura, sem abrir outro agente, mesmo que `grilling` ou `codebase-design` sugira.
- Trabalhe numa branch comum. Worktree, só se ela pedir.
- Toda mudança chega à `main` por Pull Request.
- Ao abrir os desenhos do `brainstorming` no navegador, ligue `SUPERPOWERS_DISABLE_TELEMETRY=1`.

## Tecnologias

| Pasta | O que é |
|---|---|
| `backend/` | Java 25 e Spring Boot 4.2, com Maven (`mvnw`), Spring Data JPA, Flyway, Spring Security e Spring AI |
| `frontend/` | Angular 22, Angular Material e SCSS. Sem Tailwind |
| `plugin/` | Plugin do WordPress, em PHP |

Banco: `docker compose up -d --wait`, na raiz, com o `.env` criado a partir do `.env.example`. Porta 5433. Os testes ligam um PostgreSQL próprio (`TestDatabase`), então o Docker precisa estar aberto.

Comandos, dentro de `backend`: `./mvnw spring-boot:run` liga com os dados de exemplo (perfil `dev`, que nunca vai para o ar), `./mvnw spotless:apply` formata e `./mvnw verify` testa e confere a formatação. Rode o `verify` antes de cada Pull Request.

- Os exemplos das skills de Java e Angular são ponto de partida. Não traga Spring Modulith, Thymeleaf, TSID nem uma camada nova só porque a skill mostra: primeiro diga que problema resolve.
- Tabela só muda por migração do Flyway. O Hibernate confere (`validate`), nunca cria. Migração que já está na `main` não se edita.
- O que chega numa rota é um `record` com validação. Campo desconhecido é recusado: o Jackson aceita por padrão, então a configuração precisa ligar isso.
- No Angular: `signal`, `computed` e `@if`/`@for`. Nada de `NgModule`.
- O login usa cookie de sessão, com proteção CSRF ligada. Nada de token no `localStorage`.
- O servidor precisa caber em 512 MB. Dependência nova que pese na memória, meça antes.
- Java, Angular e PHP são novos para a Renata. Na primeira vez que algo aparecer, compare com o que há em JavaScript.

## A Renata quer entender o código

- Divida cada etapa em partes pequenas: um Pull Request por parte, que dê para ler de uma vez.
- Prefira o código simples ao esperto. Um arquivo tem um assunto só, com nome que diz o que ele faz.
- Ao fim de cada etapa, escreva `docs/entenda/NN-nome.md`: o caminho de um clique até o banco, os arquivos principais e "quero mudar X, abro Y".
- Mantenha `docs/onde-mexer.md` atualizado, com o arquivo de cada ajuste comum.
- `docs/passo-a-passo.md` é a lista de verdade. Terminou e conferiu um subpasso, marque `[x]` com ✅ na hora, atualize a tabela Andamento e avise em uma linha no chat.
- A explicação é dada durante cada passo, no chat, antes de fazer. `docs/aprender-programando.md` é o roteiro de quem ensina: não peça para a Renata ler.
- Siga o ciclo de `docs/aprender-programando.md`: entender, prever, ver, quebrar e explicar. Mudou o código de um exemplo de lá, atualize o exemplo.
- Explique com exemplo do dia a dia, em texto curto. Ofereça uma mudança pequena para fazerem juntas; é opcional, nunca lição de casa.

## Nunca

- Dar à IA do produto a chave de um site, ou deixar que ela publique sem aprovação.
- Colocar chave ou segredo no código, no log ou em qualquer arquivo do `frontend`: tudo o que está nele chega ao navegador.
- Confiar em regra conferida só na tela. O servidor confere de novo.
- Usar dados de clientes reais em exemplos, testes, prints ou vídeo.
- Adicionar uma dependência sem explicar o motivo.

## Como escrever

- Interface e documentos em português simples. Código e nomes de tabelas em inglês.
- Respostas curtas, com o que mudou e como conferir.
- Commits no formato Conventional Commits.

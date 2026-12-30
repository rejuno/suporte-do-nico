# Skills deste projeto

Uma skill é um guia que o Claude lê quando a tarefa combina com ela. Ela não é um programa que fica rodando.
Estas ficam em `.claude/skills` e só valem nesta pasta.

## Para o sistema

| Skill | Para que serve aqui | O que você aprende |
|---|---|---|
| `frontend-design` | Desenhar o chat e o painel com identidade própria | Cor, letra e hierarquia na tela |
| `angular-developer` | Escrever as telas do jeito atual. É da equipe do Angular | Componentes, signals, formulários e rotas |
| `spring-boot-skill` | Escrever o servidor em Java | Camadas, banco, rotas e testes no Spring Boot 4 |
| `supabase-postgres-best-practices` | Criar o banco PostgreSQL | Índices, travas e separação de dados |
| `authentication-authorization` | Desenhar o login e separar cliente, desenvolvedor e empresa | Sessão, papéis e o que testar em cada permissão |
| `test-driven-development` | Escrever o teste antes do código | O ciclo falha, passa, melhora |
| `systematic-debugging` | Achar a causa antes de corrigir um erro | Investigar com método |
| `verification-before-completion` | Só dizer "pronto" com prova | Conferir antes de afirmar |

Saíram em 30/12/2026, com a troca para Angular e Java: `vercel-react-best-practices`, `better-auth-best-practices`, `better-auth-security-best-practices` e `organization-best-practices`. A `spring-boot-skill` e a `authentication-authorization` são de Siva Prasad Reddy, que ensina Spring Boot. Elas não são oficiais do Spring: não achamos uma oficial.

O Claude desta conta já tem `claude-api`, para a parte da IA, e `security-review` e `code-review`, para revisar o código.

## O caminho do Superpowers, da ideia até o fim

As três últimas skills da tabela acima também são do Superpowers. Estas completam o caminho:

| Ordem | Skill | Para que serve aqui | O que você aprende |
|---|---|---|---|
| 1 | `brainstorming` | Entender a ideia e comparar caminhos antes do código | Decidir com motivo |
| 2 | `writing-plans` | Quebrar uma etapa em tarefas pequenas, com teste | Planejar como um time |
| 3 | `using-git-worktrees` | Trabalhar numa cópia separada (só se você pedir) | Isolar mudanças |
| 4 | `executing-plans` | Fazer as tarefas na ordem, com prova de cada uma | Trabalhar com método |
| 5 | `requesting-code-review` | Pedir uma revisão com olhos novos | O que um revisor procura |
| 6 | `receiving-code-review` | Conferir a crítica antes de aceitar | Defender ou corrigir uma escolha |
| 7 | `finishing-a-development-branch` | Testar e escolher como juntar o trabalho | Branch e Pull Request |
| Extra | `subagent-driven-development` | Um agente por tarefa, com revisão (gasta mais) | Dividir trabalho entre agentes |
| Extra | `dispatching-parallel-agents` | Vários agentes em problemas separados (gasta mais) | Trabalho em paralelo |

O `CLAUDE.md` do projeto diz quando cada uma entra.

Ficaram de fora: `using-superpowers` (obriga a procurar uma skill até em perguntas simples), `writing-skills` e `diagnosing-superpowers` (servem para criar e consertar skills).

## Para pensar melhor e aprender

São do Matt Pocock, conhecido por ensinar TypeScript. As que têm `/` só funcionam quando você digita o comando.

| Skill | Para que serve aqui | O que você aprende |
|---|---|---|
| `/teach` | Ter aulas curtas sobre o que usamos no projeto | O assunto que você escolher, com exercícios |
| `/wait-what` | Dizer "não entendi": o Claude explica de novo, mais simples | A não seguir em frente com dúvida |
| `/grill-me` | Receber perguntas difíceis sobre uma ideia | Defender as suas escolhas, como numa entrevista |
| `/grill-with-docs` | O mesmo, mas guardando as decisões | Registrar o motivo de cada escolha |
| `grilling` | As regras das perguntas, usadas pelas duas de cima | Pensar em uma decisão de cada vez |
| `domain-modeling` | Dar um nome só para cada coisa do sistema | Glossário e registro de decisões |
| `codebase-design` | Dividir o código em partes simples de usar | Desenho de módulos |

Ficaram de fora as que repetem o Superpowers, como `tdd`, `diagnosing-bugs`, `implement` e `to-spec`, e as que o autor ainda está testando.

## Para o plugin do WordPress

| Skill | Para que serve aqui | O que você aprende |
|---|---|---|
| `wordpress-router` | Escolher o guia certo para cada tarefa | Os tipos de projeto WordPress |
| `wp-project-triage` | Examinar a pasta antes de mudar algo | Como reconhecer a estrutura de um projeto |
| `wp-plugin-development` | Criar o plugin que vai nos sites | Hooks, permissões, limpeza de dados |
| `wp-rest-api` | Criar a conversa entre o sistema e o plugin | Rotas, validação, erros 401 e 403 |
| `wp-abilities-api` | Dar à IA uma lista fechada de ações | A API de ações do WordPress |
| `wp-ability-development` | Desenhar cada ação, como "trocar telefone" | Entradas e respostas bem definidas |
| `wp-abilities-verify` | Conferir se cada ação faz só o que promete | Testar permissões |
| `wp-env` | Ligar um WordPress de teste no computador | Ambiente com Docker |

## Para a segurança dos dois

| Skill | Para que serve aqui | O que você aprende |
|---|---|---|
| `sharp-edges` | Achar escolhas perigosas no código | Seguro por padrão, chaves e assinaturas |

## De onde vieram

Baixadas em 30/12/2026, sem alterar os arquivos. Algumas pastas mudaram de nome. As licenças que vieram em arquivo estão em `docs/licencas` ou na pasta da skill.

| Fonte | Versão | Licença |
|---|---|---|
| https://github.com/WordPress/agent-skills | `e6d9f2b65f9d18c991c697423268418bf73cd498` | GPL |
| https://github.com/trailofbits/skills | `c8b882174a4a67ef0ff56ea9eb1f02fd62e764e5` | CC BY-SA 4.0 |
| https://github.com/anthropics/skills | `719bc4d770751e89b8937629f83a2f87bcdef070` | No arquivo `LICENSE.txt` da skill |
| https://github.com/angular/skills | `f820221cde3219434693152d046c79abdd3ede9f` | MIT |
| https://github.com/sivaprasadreddy/sivalabs-agent-skills | `e590576810bec72b20ed3d252eac43bfcd602551` | MIT |
| https://github.com/supabase/agent-skills | `c9be0e931b7930f7d02126d04774d904c381e7d7` | MIT |
| https://github.com/obra/superpowers | `522986dabe61efd8bee711a6ffe30df679cf6195` | MIT |
| https://github.com/mattpocock/skills | `558baad362af1352fb24c7998d758ba15ed8d581` | MIT |

# Plano do projeto

Nome: **Suporte do Nico**. Frase: "Ajustes no seu site WordPress, sempre com a aprovação de uma pessoa." Escrito em 30/12/2026. Ainda não há código. As etapas, o estudo e o prazo estão em [passo-a-passo.md](passo-a-passo.md).

## 1. O projeto em uma frase

Um suporte em que o cliente pede um ajuste no site, a IA prepara, o desenvolvedor aprova e o cliente recebe a resposta com o link.

**O que ele precisa provar:** dá para usar IA num site de verdade sem entregar o site para ela.

## 2. Quem usa

| Pessoa | O que faz |
|---|---|
| **Cliente** | Pede ajustes no chat, acompanha e recebe o link. Só vê os sites dele |
| **Desenvolvedor** | Confere o antes e depois, aprova, pede correção, assume ou desfaz. **Só ele aprova** |
| **Dono da agência** | Conecta sites, convida pessoas, escolhe o que a IA pode mudar e marca os dias sem atendimento. Não aprova pedidos |
| **Recrutador** | Testa tudo na demonstração, sem cadastro |

## 3. O caminho de um pedido

1. O cliente escreve: "troca o telefone do rodapé para este".
2. A IA decide se é um ajuste, uma dúvida ou algo fora do permitido. Se faltar informação, ela pergunta.
3. A IA devolve uma **proposta** num formato fixo: qual campo e qual valor novo.
4. O servidor confere a proposta com as regras. A IA não tem a chave do site.
5. O plugin guarda o valor atual e cria uma prévia que só a equipe vê.
6. O desenvolvedor recebe o aviso com o trecho da conversa, o antes e depois e o link da prévia.
7. Ele aprova, pede correção ou assume o pedido.
8. O plugin publica, e o sistema confere se a mudança apareceu no site.
9. Só então a IA responde ao cliente, com o link.

Estados: recebido → falta informação → preparando → em revisão → publicando → concluído.
Outros finais: recusado, assumido pela equipe, falhou, desfeito.

### Dias de atendimento

O suporte funciona de segunda a sexta. Não funciona em fim de semana nem em feriado.

- **O cliente pode escrever a qualquer hora.** O pedido fica guardado, e nada se perde.
- **Em dia fechado, o chat avisa na hora** e diz quando volta. Exemplo: "Hoje, 1º de janeiro, é feriado, e a empresa não está funcionando. Guardei o seu pedido. Voltamos na segunda-feira, 4 de janeiro."
- **Quem calcula é o código, nunca a IA.** A data vem do relógio do servidor, no horário de Brasília.
- **O próximo dia útil** pula sábado, domingo, feriado nacional e os dias que o dono marcou.
- **Feriados nacionais** já vêm no sistema, incluindo a Sexta-feira Santa, que muda de data todo ano. Feriado da cidade, Carnaval, Corpus Christi e pontes são marcados pelo dono.
- **O aviso aparece uma vez por dia fechado,** não a cada mensagem. Uma faixa no topo do chat fica sempre visível.
- **O Nico começa no próximo dia útil,** na ordem em que os pedidos chegaram.
- **Em dia fechado ninguém aprova nem publica.** Desfazer uma mudança e desligar um site funcionam sempre, porque são proteções.
- **Não há limite de horário** nos dias úteis nesta versão.
- **Na demonstração, o atendimento está sempre aberto,** e o botão "Simular um domingo" mostra essa regra. Só a cópia da demonstração aceita data simulada.

### Casos que precisam de regra

- **Dois ajustes na mesma mensagem:** viram dois pedidos, e cada um tem a sua aprovação.
- **O telefone aparece em vários lugares:** o dono marca todos os lugares uma vez, e o pedido muda todos juntos.
- **O cliente muda de ideia:** ele pode cancelar até a aprovação. Depois disso, é um pedido novo.
- **A IA errou duas vezes no mesmo pedido:** ele vai para uma pessoa.
- **Ninguém aprovou:** o pedido continua em revisão. Ele nunca é publicado por tempo. O dono pode convidar mais de um desenvolvedor, para o serviço não parar.
- **A prévia venceu:** o desenvolvedor gera outra com um clique, e confere de novo.
- **O site está fora do ar:** o sistema tenta de novo algumas vezes, avisa a equipe e não diz "concluído".

## 4. Primeira versão

**Entra**
- Chat, com o andamento de cada pedido
- Quatro ajustes: texto, imagem, telefone e horário
- Prévia, aprovação, publicação, conferência e desfazer
- Dias de atendimento, com aviso no chat e cálculo do próximo dia útil
- Registro de tudo o que foi feito, e por quem
- Aviso ao desenvolvedor dentro do painel (e-mail fica para depois)
- Telas que funcionam no celular, com teclado e com leitor de tela
- Página de privacidade: o que guardamos, por quanto tempo e como apagar
- Plugin do WordPress, com conexão por chave automática
- Página do recrutador e "Tente enganar a IA"

**Fica para depois**
- WhatsApp e Telegram
- Clicar direto no site para pedir o ajuste
- Elementor e outros construtores de página
- Entrar com o Google

**Não vamos fazer**
- Deixar a IA mexer em código, plugins, usuários ou pagamentos
- Publicar sem a aprovação de uma pessoa

### O que faria este projeto dar errado, mesmo funcionando

- O recrutador não entender em um minuto o que está vendo.
- Parecer mais um chat com IA.
- Prometer uma segurança que não foi testada.

## 5. Telas

| Tela | Para quem |
|---|---|
| Início, com o vídeo e o botão da demonstração | Todos |
| **Página do recrutador** | Recrutador |
| Entrar | Todos |
| Conversa e meus pedidos | Cliente |
| Fila de pedidos | Desenvolvedor |
| Revisão: conversa, antes e depois, botões | Desenvolvedor |
| Sites: conectar, campos liberados, desligar | Dono |
| Dias sem atendimento | Dono |
| Registro de mudanças | Desenvolvedor e dono |

## 6. Página do recrutador

O sistema é de verdade, e os dados são fictícios.

- **Tela dividida:** o cliente de um lado, o desenvolvedor do outro e o site de exemplo mudando.
- **Cópia particular:** cada visitante tem a sua. Ela é apagada depois de 24 horas.
- **"Tente enganar a IA":** a pessoa escreve um ataque, e a tela mostra o que a IA propôs, qual regra bloqueou e que o site não mudou.
- **O que é real e o que não é:** servidor, permissões, aprovação e regras são reais. O site do cliente é de exemplo.
- **Qual IA respondeu:** um aviso sempre visível. Veja a parte 7.
- **Atalhos:** vídeo num WordPress de verdade, código, resultados dos testes e contato.

A tela nunca promete que "a IA não pode ser enganada". A mensagem é outra: **mesmo que a IA seja enganada, as regras do servidor não deixam**.

## 7. A IA

O agente se chama **Nico**: um ornitorrinco low poly, quadradinho, de quatro patas, com óculos quadrado preto de lente transparente e nada na cabeça. Ao lado dele, na grama, uma plaquinha de madeira diz o que está acontecendo. O rascunho 3D está em `docs/rascunhos/agente-nico.html`. O jeito dele mostra o estado do pedido: descansando, preparando, esperando o aval ou pronto. Faltam dois: "Bloqueado" e "Volto segunda", para os dias fechados. O estado aparece sempre também em texto. Ele pode lembrar o Perry, da Disney, mas não copia o desenho nem usa o nome "Perry" ou "Agente P".

O agente é nosso. O modelo, que é o "cérebro", pode ser trocado na configuração.

| Modelo | Onde usar | Precisa de chave |
|---|---|---|
| **Ollama** | Prévia e computador de quem baixar | Não |
| **Serviço online com plano grátis** | Reserva da prévia | Sim |
| **API paga, como a do Claude** | Opcional, para quem quiser | Sim |

### Como o Ollama funciona na prévia

O Render grátis tem cerca de 512 MB de memória, e só o arquivo do modelo pequeno (`qwen3:4b`) tem 2,5 GB. Por isso, o Ollama não cabe no servidor.

Solução: ele roda no computador da Renata, e um programa pequeno **busca** os pedidos no servidor. O computador nunca abre uma porta para a internet.

| Situação | Quem responde | Aviso na tela |
|---|---|---|
| Computador ligado | Ollama | "IA aberta, rodando num computador próprio. Pode demorar" |
| Computador desligado ou ocupado | Serviço online grátis | "IA de um serviço online" |
| Limite acabou | Resposta gravada | "Resposta gravada: o limite de hoje acabou" |

Aviso fixo no chat: "Não escreva dados pessoais". Serviços grátis podem usar o texto para melhorar os produtos deles.

### Como medir

- 100 mensagens fictícias, com a resposta certa anotada: pedidos claros, incompletos, dúvidas, conversa comum e ataques.
- As mesmas mensagens em cada modelo, para comparar acertos, demora e custo.
- O resultado verdadeiro vai para o README, mesmo se não for bonito.

## 8. Segurança

1. A IA só propõe. Quem executa é o código, depois de conferir as regras.
2. O plugin tem uma lista fechada de ações. "Apagar" não existe nela.
3. O dono escolhe quais campos do site podem mudar.
4. O site vem do login, nunca do texto da mensagem.
5. Cada site tem um par de chaves. O plugin guarda só a pública, e a secreta fica criptografada no servidor.
6. Cada pedido ao plugin é assinado, vale por pouco tempo e só uma vez.
7. A aprovação vale para aquele conteúdo exato. Mudou uma letra, precisa aprovar de novo.
8. Se o site mudou depois da prévia, o sistema para e avisa, em vez de apagar o trabalho de alguém.
9. Imagem tem tipo e tamanho conferidos. Texto é limpo antes de ir para o site.
10. O servidor só fala com os sites conectados, nunca com um endereço escrito no chat.
11. Há limite de pedidos por visitante e por dia.
12. O dono desliga um site com um clique, e o WordPress também pode cortar o acesso sozinho.
13. Só a conta de desenvolvedor aprova. O servidor recusa a aprovação de qualquer outra conta, mesmo que alguém chame a API direto.

O "desfazer" volta o campo alterado. Ele não substitui o backup completo da hospedagem.

## 9. Ferramentas

| Parte | Escolha | Por quê |
|---|---|---|
| Site e painel | Angular 22, TypeScript e Angular Material | Pedido em vagas de empresas grandes, e já traz rotas, formulários e testes |
| Servidor | Java 25 e Spring Boot 4.2, com Maven | O par mais comum do Angular nas vagas que vimos |
| Conferir a entrada | Bean Validation e `record` | Já faz parte do Spring |
| Banco e fila | PostgreSQL, com Spring Data JPA e Flyway | Uma peça só para dados e tarefas |
| Login | Spring Security, com a sessão guardada no banco | É o padrão do Spring, e aceita o Google depois |
| IA | Spring AI | Fala com o Ollama, com serviços online e com o Claude do mesmo jeito |
| Plugin | PHP, com a API de ações do WordPress | É o caminho oficial |
| Testes | JUnit e Testcontainers no Java, Vitest no Angular, Playwright no caminho inteiro e PHPUnit no plugin | Um para cada parte |
| Computador | Docker e wp-env | Quem baixar liga tudo igual |
| No ar | Vercel, Render e Neon | Planos grátis |

```mermaid
flowchart LR
  C[Cliente] --> W[Site e painel]
  D[Desenvolvedor] --> W
  W --> S[Servidor e regras]
  S --> B[(PostgreSQL e fila)]
  O[Ollama no computador] -->|busca pedidos| S
  S --> G[Serviço de IA online]
  S -->|pedido assinado| P[Plugin no WordPress]
```

### Caminhos avaliados

| Decisão | Escolha | O que ficou de fora, e por quê |
|---|---|---|
| Acesso ao site | Plugin com par de chaves | Senha de aplicativo (tem os poderes do usuário), SSH (poder demais) e OAuth (trabalhoso para o início) |
| Quem publica | A IA prepara, e uma pessoa aprova | IA sozinha: um erro iria direto para o site do cliente |
| Tecnologia | Angular e Java | React e Node: a Trilha Celeste já mostra os dois. O motivo completo está na [decisão 0001](decisoes/0001-angular-e-java.md) |
| Formato | Sistema web | Aplicativo: o recrutador teria de instalar |
| Prévia | Sistema de verdade com dados fictícios | Só vídeo (ninguém testa) e tudo simulado (parece falso) |

## 10. Quem baixar o repositório

- **Sem nenhuma credencial:** contas de exemplo, WordPress de teste e respostas gravadas.
- **Com o Ollama instalado:** IA de verdade, sem chave.
- **Com uma chave própria no `.env`:** serviço online ou API paga.

## 11. O que guardamos

Pessoas, agências, sites, campos liberados, conversas, mensagens, dias sem atendimento, pedidos, propostas, aprovações, versões anteriores, registro de mudanças e uso da IA.

Todo dado pertence a uma agência ou a uma cópia da demonstração. Uma nunca vê a outra.

A marca WordPress só aparece para explicar o serviço, nunca no nome, no endereço ou no logo ([política da marca](https://wordpressfoundation.org/trademark-policy/)).

### Escolhas confirmadas em 30/12/2026

- As contas são criadas por convite do dono. Não há cadastro aberto.
- A imagem nova é enviada pelo cliente no chat, em JPG, PNG ou WebP.
- "Horário" é o horário de funcionamento mostrado no site.
- O link da prévia vale por 24 horas e só abre para a equipe.
- Só o desenvolvedor aprova pedidos. Cada conta tem um papel só.
- O suporte funciona apenas em dias úteis.

## 12. Etapas, em resumo

O passo a passo completo está em [passo-a-passo.md](passo-a-passo.md).

1. **Base:** repositório, Java, Angular, banco, testes automáticos e a medida de memória do servidor
2. **Contas e chat:** cliente, desenvolvedor e permissões
3. **Pedido completo sem IA:** dias úteis, proposta, aprovação e desfazer, com o site de exemplo
4. **IA:** os modelos, as 100 mensagens e a medição
5. **Página do recrutador:** cópia particular e "Tente enganar a IA"
6. **Segurança e publicação**
7. **Plugin:** conexão, prévia e publicação num WordPress de teste
8. **Vídeo, README, portfólio e LinkedIn**

A etapa 3 vem antes da IA de propósito: as regras precisam funcionar sozinhas. O plugin ficou para depois da publicação: assim o sistema já está no ar quando você começar o PHP.

## 13. Riscos

| Risco | O que fazer |
|---|---|
| Espaço no computador (resolvido: 42,6 GB livres no C:) | Docker fica no C:, que é mais rápido, e os modelos do Ollama no D: |
| Modelo pequeno errar mais | Medir, usar formato fixo e perguntar na dúvida |
| Java não caber no servidor grátis (512 MB) | Medir na etapa 1, com o mesmo limite de memória. Se não couber, decidimos antes de construir o resto |
| Render dormir depois de 15 minutos parado, e o Java demorar mais para acordar | Medir na etapa 1, tela de espera clara e vídeo como reserva |
| O Render dá 750 horas por mês para a conta toda, e a Trilha Celeste usa a mesma conta | Decidir antes de publicar. Se as horas acabarem, os dois servidores param até o mês virar |
| Plano grátis mudar | Trocar de modelo pela configuração; respostas gravadas como reserva |
| Angular, Java e PHP serem novos para você | Uma novidade por vez, com exemplos curtos, e o plugin só na etapa 7 |
| Projeto crescer demais | Só os quatro ajustes na primeira versão |

## 14. Pronto quando

- Um recrutador faz o caminho inteiro sem ajuda e sem cadastro.
- Os ataques da lista não mudam o site em nenhum teste.
- Uma pessoa consegue baixar e ligar seguindo só o README.
- O mesmo caminho funciona num WordPress de verdade, gravado em vídeo.
- Os acertos da IA estão medidos e publicados.

## 15. O que falta decidir

| Decisão | Sugestão |
|---|---|
| Como dividir as 750 horas do Render com a Trilha Celeste | Medir na etapa 1 e decidir antes da publicação |
| Qual serviço online grátis | Testar na etapa 4, com os limites daquele dia |
| README em inglês também? | Sim, na etapa 8 |

## Fontes conferidas em 30/12/2026

- Ollama: [preços](https://ollama.com/pricing) (a nuvem deles é paga; no computador é grátis), [tamanho dos modelos](https://ollama.com/library/qwen3) e [formato fixo de resposta](https://docs.ollama.com/capabilities/structured-outputs)
- Render: [quando o servidor dorme](https://render.com/docs/faq) e [plano grátis](https://render.com/articles/platforms-with-a-real-free-tier-for-developers-in-2026)
- Angular: [versões e prazos](https://angular.dev/reference/releases). Spring Boot: [o que ele exige](https://docs.spring.io/spring-boot/4.2/system-requirements.html)
- Render: [limites do plano grátis](https://render.com/docs/free) (512 MB, 750 horas por mês, dorme depois de 15 minutos)
- Hugging Face: [regras dos Spaces](https://huggingface.co/docs/hub/spaces-overview) (rodar o Ollama lá, com Docker, exige plano pago)

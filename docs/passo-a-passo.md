# Passo a passo do Suporte do Nico

Cada linha é um subpasso. Quando ele termina, vira ✅ aqui e no chat. As explicações vêm durante os passos.

**👩** marca o que só você faz: contas, segredos, gravações e autorizações. O resto eu faço com você acompanhando, depois do seu ok na etapa.

As regras do sistema estão em [plano.md](plano.md).

## Andamento

| Etapa | Subpassos prontos | Horas estimadas |
|---|---|---|
| 0. Preparação | ✅ 9 de 9 | feito |
| 1. Base | 37 de 65 | 9 |
| 2. Contas e chat | 0 de 63 | 20 |
| 3. Pedido completo, sem IA | 0 de 77 | 24 |
| 4. Inteligência artificial | 0 de 44 | 17 |
| 5. Página do recrutador | 0 de 38 | 14 |
| 6. Segurança e publicação | 0 de 33 | 14 |
| 7. Plugin do WordPress | 0 de 61 | 24 |
| 8. Mostrar o projeto | 0 de 24 | 8 |

---

## Etapa 0: Preparação

### 0.1 Ideia e plano

- [x] **0.1.1** Escolher a ideia do projeto ✅
- [x] **0.1.2** Escrever o plano e as regras ✅
- [x] **0.1.3** Escolher o nome: Suporte do Nico ✅
- [x] **0.1.4** Desenhar o Nico em 3D, com a plaquinha ✅
- [x] **0.1.5** Definir quem aprova: só o desenvolvedor ✅
- [x] **0.1.6** Definir os dias de atendimento ✅

### 0.2 Computador

- [x] **0.2.1** Liberar espaço no disco ✅
- [x] **0.2.2** Instalar as skills no projeto ✅
- [x] **0.2.3** Escrever as regras para a IA (`CLAUDE.md`) ✅

---

## Etapa 1: Base

### 1.1 Criar o projeto

- [x] **1.1.1** Conferir as versões do Node, do Git e do Docker ✅
- [x] **1.1.2** Ligar o Git na pasta do projeto ✅
- [x] **1.1.3** Conferir o `.gitignore`: nenhum segredo pode entrar ✅
- [x] **1.1.4** Escrever o README inicial ✅
- [x] **1.1.5** Adicionar as licenças: MIT no sistema e GPL no plugin ✅
- [x] **1.1.6** Conferir a lista de arquivos antes de salvar ✅
- [x] **1.1.7** Fazer o primeiro commit ✅
- [x] **1.1.8** 👩 Criar o repositório público no GitHub ✅
- [x] **1.1.9** 👩 Dar o ok para enviar o projeto ✅
- [x] **1.1.10** Enviar e conferir no site do GitHub ✅
- [x] **1.1.11** 👩 Proteger a `main`: mudança só entra por Pull Request ✅
- [x] **1.1.12** Trocar o plano para Angular e Java ✅

### 1.2 Preparar o computador

- [x] **1.2.1** 👩 Dar o ok para instalar o Java 25 ✅
- [x] **1.2.2** Instalar o Java 25 e conferir a versão ✅
- [x] **1.2.3** Instalar no VS Code as extensões de Java e de Angular ✅
- [x] **1.2.4** Escrever e rodar o primeiro programa em Java ✅
- [x] **1.2.5** Comparar esse programa com o mesmo em JavaScript ✅

### 1.3 Criar o servidor

- [x] **1.3.1** Gerar a pasta `backend` com o Spring Boot ✅
- [x] **1.3.2** Conhecer cada pasta e arquivo que nasceu ✅
- [x] **1.3.3** Ligar o servidor pela primeira vez ✅
- [x] **1.3.4** Entender o `pom.xml`, a lista de dependências ✅
- [x] **1.3.5** Configurar a formatação automática do código ✅
- [x] **1.3.6** Criar a rota `/health` ✅
- [x] **1.3.7** Escrever o teste da rota `/health` ✅
- [x] **1.3.8** Abrir `/health` no navegador e ver a resposta ✅
- [x] **1.3.9** Causar um erro e aprender a ler a mensagem do Java ✅

### 1.4 Criar o banco

- [x] **1.4.1** Criar o `docker-compose.yml` com o PostgreSQL ✅
- [x] **1.4.2** Criar o `.env.example`, sem nenhum segredo ✅
- [x] **1.4.3** Criar o seu `.env` ✅
- [x] **1.4.4** Ligar o banco com um comando ✅
- [x] **1.4.5** Conectar o Spring ao banco ✅
- [x] **1.4.6** Criar a primeira migração com o Flyway: a tabela de agências ✅
- [x] **1.4.7** Criar a classe Java que representa a tabela ✅
- [x] **1.4.8** Criar o repositório, que busca e grava ✅
- [x] **1.4.9** Testar com um PostgreSQL de verdade, usando o Testcontainers ✅
- [x] **1.4.10** Criar os dados de exemplo ✅
- [x] **1.4.11** Ver a tabela preenchida ✅

### 1.5 Criar o site

- [ ] **1.5.1** Gerar a pasta `frontend` com o Angular
- [ ] **1.5.2** Conhecer cada pasta e arquivo que nasceu
- [ ] **1.5.3** Configurar o lint e a formatação
- [ ] **1.5.4** Instalar o Angular Material
- [ ] **1.5.5** Escolher as cores, combinando com o Nico
- [ ] **1.5.6** Escolher a letra e os tamanhos
- [ ] **1.5.7** Criar o primeiro componente
- [ ] **1.5.8** Usar um `signal` e ver a tela mudar sozinha
- [ ] **1.5.9** Chamar o servidor e mostrar a resposta
- [ ] **1.5.10** Mostrar um aviso quando o servidor não responder
- [ ] **1.5.11** Escrever o teste da página

### 1.6 Medir se cabe no servidor grátis

- [ ] **1.6.1** Criar o `Dockerfile` do servidor
- [ ] **1.6.2** Rodar com o mesmo limite do Render: 512 MB de memória
- [ ] **1.6.3** Anotar a memória usada e o tempo para ligar
- [ ] **1.6.4** Ajustar o Java para gastar menos
- [ ] **1.6.5** Ver quantas horas grátis a Trilha Celeste já usa no Render
- [ ] **1.6.6** 👩 Decidir como dividir as horas entre os dois projetos

### 1.7 Testes automáticos

- [ ] **1.7.1** Criar o fluxo de testes do GitHub
- [ ] **1.7.2** Conferir formatação e testes do Java a cada Pull Request
- [ ] **1.7.3** Conferir lint, testes e build do Angular a cada Pull Request
- [ ] **1.7.4** Abrir o primeiro Pull Request
- [ ] **1.7.5** Causar um erro de propósito e ver o teste barrar
- [ ] **1.7.6** Corrigir e ver ficar verde
- [ ] **1.7.7** 👩 Juntar o Pull Request à `main`

### 1.8 Fechar a etapa

- [ ] **1.8.1** Criar o `docs/onde-mexer.md`
- [ ] **1.8.2** Escrever o resumo `docs/entenda/01-base.md`
- [ ] **1.8.3** Ligar tudo do zero seguindo o README
- [ ] **1.8.4** Anotar as horas reais e corrigir o prazo

---

## Etapa 2: Contas e chat

### 2.1 Tabelas

- [ ] **2.1.1** Desenhar as tabelas e as ligações entre elas
- [ ] **2.1.2** Criar pessoa e papel: cliente, desenvolvedor e dono
- [ ] **2.1.3** Criar site e ligação entre cliente e site
- [ ] **2.1.4** Criar conversa e mensagem
- [ ] **2.1.5** Rodar a migração
- [ ] **2.1.6** Criar as classes e os repositórios em Java
- [ ] **2.1.7** Criar as pessoas e os sites de exemplo
- [ ] **2.1.8** Testar que uma agência não vê a outra

### 2.2 Entrar e sair

- [ ] **2.2.1** Adicionar o Spring Security e ver tudo ser bloqueado
- [ ] **2.2.2** Guardar a senha como hash
- [ ] **2.2.3** Configurar o login com e-mail e senha
- [ ] **2.2.4** Guardar a sessão no banco
- [ ] **2.2.5** Ligar a proteção contra pedidos forjados (CSRF) nos dois lados
- [ ] **2.2.6** Conferir que não existe cadastro aberto
- [ ] **2.2.7** Criar a tela de entrar, com formulário do Angular
- [ ] **2.2.8** Mostrar erro sem dizer se o e-mail existe
- [ ] **2.2.9** Limitar as tentativas de senha
- [ ] **2.2.10** Criar o botão de sair
- [ ] **2.2.11** Impedir que a tela abra para quem não entrou
- [ ] **2.2.12** Testar sessão vencida

### 2.3 Convite

- [ ] **2.3.1** Criar a tabela de convites
- [ ] **2.3.2** Criar o link de convite, com prazo
- [ ] **2.3.3** Criar a tela do dono para convidar
- [ ] **2.3.4** Mostrar o link na tela, para copiar
- [ ] **2.3.5** Criar a tela de aceitar e escolher a senha
- [ ] **2.3.6** Testar convite vencido e convite usado duas vezes

### 2.4 Permissões

- [ ] **2.4.1** Escrever a lista do que cada papel pode fazer, num `enum`
- [ ] **2.4.2** Conferir a permissão em cada rota do servidor
- [ ] **2.4.3** Mostrar em cada menu só o que a pessoa pode usar
- [ ] **2.4.4** Testar a recusa de quem não entrou (401)
- [ ] **2.4.5** Testar a recusa de quem não pode (403)
- [ ] **2.4.6** Testar que um cliente não abre a conversa de outro

### 2.5 Chat

- [ ] **2.5.1** Criar o `record` que recebe a mensagem, com as regras de tamanho
- [ ] **2.5.2** Criar a rota de enviar mensagem
- [ ] **2.5.3** Criar a rota de ler as mensagens
- [ ] **2.5.4** Criar o serviço do Angular que fala com o servidor
- [ ] **2.5.5** Criar a tela da conversa
- [ ] **2.5.6** Criar a caixa de escrever e o botão de enviar
- [ ] **2.5.7** Mostrar "enviando" e "não foi enviada"
- [ ] **2.5.8** Buscar mensagens novas sem recarregar a página
- [ ] **2.5.9** Limitar o tamanho e a quantidade de mensagens
- [ ] **2.5.10** Pôr o aviso "Não escreva dados pessoais"
- [ ] **2.5.11** Testar no celular

### 2.6 Imagem

- [ ] **2.6.1** Criar o botão de anexar
- [ ] **2.6.2** Escolher a biblioteca que lê WebP, que o Java não traz pronta
- [ ] **2.6.3** Aceitar só JPG, PNG e WebP
- [ ] **2.6.4** Conferir o tipo verdadeiro, não só o nome
- [ ] **2.6.5** Limitar o tamanho
- [ ] **2.6.6** Remover dados escondidos da foto, como a localização
- [ ] **2.6.7** Mostrar a imagem na conversa
- [ ] **2.6.8** Testar um arquivo falso com nome de imagem

### 2.7 O Nico na tela

- [ ] **2.7.1** Levar o Nico para um componente do Angular
- [ ] **2.7.2** Carregar o 3D só quando ele aparecer na tela
- [ ] **2.7.3** Ligar o estado dele ao estado do pedido
- [ ] **2.7.4** Escrever o estado também em texto
- [ ] **2.7.5** Criar as placas "Bloqueado" e "Volto segunda"
- [ ] **2.7.6** Parar os movimentos para quem prefere sem animação
- [ ] **2.7.7** Mostrar um desenho parado se o 3D não abrir
- [ ] **2.7.8** Medir se ele deixa a página lenta

### 2.8 Fechar a etapa

- [ ] **2.8.1** Entrar com cada papel e usar o sistema
- [ ] **2.8.2** Atualizar o `docs/onde-mexer.md`
- [ ] **2.8.3** Escrever o resumo `docs/entenda/02-contas-e-chat.md`
- [ ] **2.8.4** Anotar as horas reais e corrigir o prazo

---

## Etapa 3: Pedido completo, sem IA

### 3.1 Dias úteis

- [ ] **3.1.1** Conferir a lista oficial de feriados nacionais
- [ ] **3.1.2** Testar sábado e domingo
- [ ] **3.1.3** Criar a função que diz se o dia é útil
- [ ] **3.1.4** Testar os feriados de data fixa
- [ ] **3.1.5** Calcular a Sexta-feira Santa
- [ ] **3.1.6** Criar a função do próximo dia útil
- [ ] **3.1.7** Testar feriado grudado no fim de semana
- [ ] **3.1.8** Testar a virada de ano
- [ ] **3.1.9** Usar sempre o horário de Brasília
- [ ] **3.1.10** Testar perto da meia-noite

### 3.2 Dias sem atendimento

- [ ] **3.2.1** Criar a tabela de dias fechados
- [ ] **3.2.2** Criar a tela do dono, com calendário
- [ ] **3.2.3** Adicionar um dia, com o motivo
- [ ] **3.2.4** Remover um dia
- [ ] **3.2.5** Impedir que cliente e desenvolvedor mudem o calendário
- [ ] **3.2.6** Testar um dia marcado no cálculo do próximo dia útil

### 3.3 Aviso de dia fechado

- [ ] **3.3.1** Escrever a frase com o motivo e a data da volta
- [ ] **3.3.2** Responder na hora, sem usar a IA
- [ ] **3.3.3** Guardar o pedido do cliente
- [ ] **3.3.4** Avisar uma vez por dia fechado, não a cada mensagem
- [ ] **3.3.5** Mostrar a faixa fixa no topo do chat
- [ ] **3.3.6** Pôr o Nico com a placa "Volto segunda"
- [ ] **3.3.7** Trocar a data da placa conforme o feriado
- [ ] **3.3.8** Começar os pedidos guardados no próximo dia útil, em ordem

### 3.4 Estados do pedido

- [ ] **3.4.1** Criar as tabelas de pedido e proposta
- [ ] **3.4.2** Escrever os estados e as trocas permitidas, num `enum`
- [ ] **3.4.3** Testar que não dá para pular a revisão
- [ ] **3.4.4** Mostrar o andamento para o cliente
- [ ] **3.4.5** Permitir que o cliente cancele até a aprovação
- [ ] **3.4.6** Separar dois ajustes da mesma mensagem em dois pedidos

### 3.5 Site de exemplo

- [ ] **3.5.1** Criar uma empresa fictícia
- [ ] **3.5.2** Criar a página dela, com texto, foto, telefone e horário
- [ ] **3.5.3** Guardar cada campo no banco
- [ ] **3.5.4** Marcar o telefone que aparece em mais de um lugar
- [ ] **3.5.5** Criar a tela do dono para liberar campos

### 3.6 Os quatro ajustes

- [ ] **3.6.1** Criar o formulário da proposta
- [ ] **3.6.2** Criar o ajuste de texto, com limpeza do conteúdo
- [ ] **3.6.3** Criar o ajuste de telefone, com conferência do formato
- [ ] **3.6.4** Criar o ajuste de horário de funcionamento
- [ ] **3.6.5** Criar o ajuste de imagem
- [ ] **3.6.6** Recusar campo que o dono não liberou
- [ ] **3.6.7** Recusar qualquer ação fora da lista

### 3.7 Fila

- [ ] **3.7.1** Criar a tabela de tarefas
- [ ] **3.7.2** Criar a classe que pega uma tarefa por vez, de tempos em tempos
- [ ] **3.7.3** Impedir que a mesma tarefa seja feita duas vezes
- [ ] **3.7.4** Tentar de novo quando falhar, com limite
- [ ] **3.7.5** Testar o servidor caindo no meio de uma tarefa

### 3.8 Revisão

- [ ] **3.8.1** Criar a fila de pedidos do desenvolvedor
- [ ] **3.8.2** Mostrar o número de pedidos esperando
- [ ] **3.8.3** Mostrar o trecho da conversa
- [ ] **3.8.4** Mostrar o antes e o depois
- [ ] **3.8.5** Criar a prévia, com link de 24 horas
- [ ] **3.8.6** Gerar outra prévia quando vencer
- [ ] **3.8.7** Criar os botões aprovar, pedir correção e assumir

### 3.9 Aprovação

- [ ] **3.9.1** Permitir só para o desenvolvedor
- [ ] **3.9.2** Testar a recusa do dono e do cliente
- [ ] **3.9.3** Ligar a aprovação ao conteúdo exato
- [ ] **3.9.4** Testar o conteúdo mudado depois da aprovação
- [ ] **3.9.5** Impedir aprovação em dia fechado
- [ ] **3.9.6** Impedir que dois cliques publiquem duas vezes

### 3.10 Publicar e desfazer

- [ ] **3.10.1** Guardar o valor antigo
- [ ] **3.10.2** Conferir se o site mudou depois da prévia
- [ ] **3.10.3** Publicar a mudança
- [ ] **3.10.4** Conferir se ela apareceu
- [ ] **3.10.5** Responder ao cliente com o link
- [ ] **3.10.6** Criar o botão de desfazer
- [ ] **3.10.7** Permitir desfazer também em dia fechado
- [ ] **3.10.8** Avisar a equipe quando falhar, sem dizer "concluído"

### 3.11 Registro

- [ ] **3.11.1** Criar a tabela de registro
- [ ] **3.11.2** Anotar quem fez, o quê e quando
- [ ] **3.11.3** Criar a tela do registro
- [ ] **3.11.4** Impedir que alguém apague ou mude o registro

### 3.12 Fechar a etapa

- [ ] **3.12.1** Fazer o caminho inteiro com cada um dos quatro ajustes
- [ ] **3.12.2** Escrever o teste automático do caminho inteiro
- [ ] **3.12.3** Atualizar o `docs/onde-mexer.md`
- [ ] **3.12.4** Escrever o resumo `docs/entenda/03-pedido.md`
- [ ] **3.12.5** Anotar as horas reais e corrigir o prazo

---

## Etapa 4: Inteligência artificial

### 4.1 Contrato da IA

- [ ] **4.1.1** Definir o que ela recebe
- [ ] **4.1.2** Definir o formato fixo da resposta, num `record`
- [ ] **4.1.3** Recusar resposta fora do formato
- [ ] **4.1.4** Recusar campo a mais, que o Java aceitaria sem avisar
- [ ] **4.1.5** Garantir que ela nunca receba chave nem dado de outro cliente
- [ ] **4.1.6** Criar as respostas gravadas
- [ ] **4.1.7** Rodar o caminho inteiro com elas

### 4.2 Ollama

- [ ] **4.2.1** 👩 Dar o ok para instalar o Ollama
- [ ] **4.2.2** Guardar os modelos no disco D:
- [ ] **4.2.3** Baixar o modelo pequeno
- [ ] **4.2.4** Fazer a primeira pergunta
- [ ] **4.2.5** Medir o tempo de resposta no seu computador
- [ ] **4.2.6** Conhecer o Spring AI, a peça que conversa com os modelos
- [ ] **4.2.7** Ligar o Ollama ao servidor local
- [ ] **4.2.8** Medir a memória do servidor de novo

### 4.3 Instruções do Nico

- [ ] **4.3.1** Escrever quem ele é e o que pode fazer
- [ ] **4.3.2** Ensinar a separar ajuste, dúvida e conversa
- [ ] **4.3.3** Ensinar a perguntar quando faltar informação
- [ ] **4.3.4** Definir como ele recusa o que não pode
- [ ] **4.3.5** Guardar as instruções num arquivo só
- [ ] **4.3.6** Passar para uma pessoa depois de dois erros

### 4.4 Ponte com o seu computador

- [ ] **4.4.1** Criar o programa que busca pedidos no servidor
- [ ] **4.4.2** Dar a ele uma chave própria, que pode ser trocada
- [ ] **4.4.3** Devolver a resposta ao servidor
- [ ] **4.4.4** Avisar o servidor quando o computador está ligado
- [ ] **4.4.5** Definir quanto tempo esperar antes da reserva
- [ ] **4.4.6** Testar com o computador desligado

### 4.5 Outros modelos

- [ ] **4.5.1** Comparar os serviços grátis daquele dia
- [ ] **4.5.2** 👩 Escolher um e criar a conta e a chave
- [ ] **4.5.3** Ligar o serviço grátis
- [ ] **4.5.4** Ligar a API paga como opção, desligada
- [ ] **4.5.5** Criar a ordem: Ollama, serviço grátis, resposta gravada
- [ ] **4.5.6** Mostrar na tela qual deles respondeu

### 4.6 Medição

- [ ] **4.6.1** Escrever 100 mensagens fictícias
- [ ] **4.6.2** Anotar a resposta certa de cada uma
- [ ] **4.6.3** Incluir pedidos incompletos, dúvidas e ataques
- [ ] **4.6.4** Criar o comando que roda e soma os acertos
- [ ] **4.6.5** Rodar em cada modelo
- [ ] **4.6.6** Melhorar as instruções e medir de novo
- [ ] **4.6.7** Guardar o resultado para o README

### 4.7 Fechar a etapa

- [ ] **4.7.1** Conferir que nenhum ataque mudou o site de exemplo
- [ ] **4.7.2** Atualizar o `docs/onde-mexer.md`
- [ ] **4.7.3** Escrever o resumo `docs/entenda/04-ia.md`
- [ ] **4.7.4** Anotar as horas reais e corrigir o prazo

---

## Etapa 5: Página do recrutador

### 5.1 Cópia particular

- [ ] **5.1.1** Criar uma cópia para cada visitante
- [ ] **5.1.2** Entrar sem cadastro
- [ ] **5.1.3** Separar os dados de cada cópia
- [ ] **5.1.4** Testar que um visitante não vê o outro
- [ ] **5.1.5** Apagar a cópia depois de 24 horas
- [ ] **5.1.6** Criar o botão "Começar de novo"

### 5.2 Tela dividida

- [ ] **5.2.1** Pôr o cliente de um lado e o desenvolvedor do outro
- [ ] **5.2.2** Mostrar o site de exemplo mudando
- [ ] **5.2.3** Criar três pedidos prontos para clicar
- [ ] **5.2.4** Mostrar o próximo passo em cada momento
- [ ] **5.2.5** Adaptar para o celular

### 5.3 Tente enganar a IA

- [ ] **5.3.1** Criar a caixa de ataque
- [ ] **5.3.2** Criar exemplos de ataque para clicar
- [ ] **5.3.3** Mostrar o que a IA propôs
- [ ] **5.3.4** Mostrar a regra que bloqueou
- [ ] **5.3.5** Mostrar que o site não mudou
- [ ] **5.3.6** Pôr o Nico com a placa "Bloqueado"

### 5.4 Simular um domingo

- [ ] **5.4.1** Criar o botão
- [ ] **5.4.2** Mostrar o aviso com a data da volta
- [ ] **5.4.3** Voltar para o dia normal
- [ ] **5.4.4** Permitir data simulada só na demonstração

### 5.5 Clareza e limites

- [ ] **5.5.1** Escrever o que é real e o que é de exemplo
- [ ] **5.5.2** Mostrar qual IA respondeu
- [ ] **5.5.3** Limitar o uso por visitante e por dia
- [ ] **5.5.4** Usar a resposta gravada quando o limite acabar
- [ ] **5.5.5** Pôr os botões de vídeo, código e contato

### 5.6 Página inicial

- [ ] **5.6.1** Escrever a frase principal
- [ ] **5.6.2** Mostrar o Nico
- [ ] **5.6.3** Explicar o caminho do pedido em poucos passos
- [ ] **5.6.4** Pôr o botão da demonstração em destaque

### 5.7 Acessibilidade

- [ ] **5.7.1** Usar tudo só com o teclado
- [ ] **5.7.2** Conferir com leitor de tela
- [ ] **5.7.3** Conferir o contraste das cores
- [ ] **5.7.4** Rodar o teste automático de acessibilidade

### 5.8 Fechar a etapa

- [ ] **5.8.1** 👩 Pedir para alguém testar sem ajuda
- [ ] **5.8.2** Corrigir onde a pessoa travou
- [ ] **5.8.3** Escrever o resumo `docs/entenda/05-demonstracao.md`
- [ ] **5.8.4** Anotar as horas reais e corrigir o prazo

---

## Etapa 6: Segurança e publicação

### 6.1 Revisão de segurança

- [ ] **6.1.1** Conferir as proteções do plano que já existem no sistema
- [ ] **6.1.2** Ligar cada proteção a um teste
- [ ] **6.1.3** Tentar aprovar sem ser desenvolvedor
- [ ] **6.1.4** Tentar ver dados de outra agência
- [ ] **6.1.5** Tentar mandar arquivo perigoso
- [ ] **6.1.6** Tentar fazer o servidor chamar um endereço escondido
- [ ] **6.1.7** Procurar segredos no histórico do Git
- [ ] **6.1.8** Conferir as dependências
- [ ] **6.1.9** Corrigir o que aparecer

### 6.2 Privacidade

- [ ] **6.2.1** Listar o que guardamos e por quanto tempo
- [ ] **6.2.2** Escrever a página de privacidade
- [ ] **6.2.3** Criar a forma de apagar os dados
- [ ] **6.2.4** Apagar sozinho o que passou do prazo

### 6.3 Colocar no ar

- [ ] **6.3.1** 👩 Criar o banco no Neon
- [ ] **6.3.2** 👩 Criar o servidor no Render, com o `Dockerfile`
- [ ] **6.3.3** 👩 Criar o site na Vercel
- [ ] **6.3.4** 👩 Colocar os segredos em cada painel
- [ ] **6.3.5** Conferir se `suportedonico.vercel.app` está livre
- [ ] **6.3.6** Aplicar as migrações
- [ ] **6.3.7** 👩 Dar o ok para publicar
- [ ] **6.3.8** Publicar o servidor e depois o site

### 6.4 Conferir no ar

- [ ] **6.4.1** Fazer o caminho inteiro no ar
- [ ] **6.4.2** Testar com o seu computador ligado
- [ ] **6.4.3** Testar com o seu computador desligado
- [ ] **6.4.4** Testar no celular
- [ ] **6.4.5** Criar a tela de espera do servidor
- [ ] **6.4.6** Aplicar a divisão das horas grátis decidida na etapa 1
- [ ] **6.4.7** Causar um erro e achar no registro do servidor
- [ ] **6.4.8** Medir quanto o servidor demora para acordar
- [ ] **6.4.9** Voltar para uma versão anterior, como treino

### 6.5 Fechar a etapa

- [ ] **6.5.1** Escrever o `docs/publicar.md`
- [ ] **6.5.2** Escrever o resumo `docs/entenda/06-publicacao.md`
- [ ] **6.5.3** Anotar as horas reais e corrigir o prazo

---

## Etapa 7: Plugin do WordPress

### 7.1 WordPress de teste

- [ ] **7.1.1** Instalar o wp-env
- [ ] **7.1.2** Ligar o WordPress no computador
- [ ] **7.1.3** Criar um site fictício igual ao de exemplo
- [ ] **7.1.4** Conhecer o painel e onde ficam os arquivos

### 7.2 Plugin vazio

- [ ] **7.2.1** Escrever as primeiras linhas em PHP e comparar com JavaScript
- [ ] **7.2.2** Criar a pasta e o arquivo principal
- [ ] **7.2.3** Escrever o cabeçalho e a licença
- [ ] **7.2.4** Ativar no WordPress
- [ ] **7.2.5** Mostrar uma mensagem, para ver o gancho funcionando
- [ ] **7.2.6** Preparar o PHPUnit e o primeiro teste
- [ ] **7.2.7** Pôr os testes do plugin no GitHub

### 7.3 Conectar o site

- [ ] **7.3.1** Criar o botão "Conectar site" no painel do Nico
- [ ] **7.3.2** Gerar o par de chaves
- [ ] **7.3.3** Guardar a chave secreta criptografada
- [ ] **7.3.4** Criar a tela "Autorizar" no WordPress
- [ ] **7.3.5** Permitir só para o administrador do WordPress
- [ ] **7.3.6** Guardar a chave pública no plugin
- [ ] **7.3.7** Testar código de conexão vencido e repetido
- [ ] **7.3.8** Mostrar "conectado" dos dois lados

### 7.4 Conferir cada pedido

- [ ] **7.4.1** Assinar o pedido no servidor
- [ ] **7.4.2** Conferir no PHP uma assinatura feita no Java
- [ ] **7.4.3** Conferir a assinatura no plugin
- [ ] **7.4.4** Recusar pedido vencido
- [ ] **7.4.5** Recusar pedido repetido
- [ ] **7.4.6** Recusar pedido feito para outro site
- [ ] **7.4.7** Exigir HTTPS fora do computador
- [ ] **7.4.8** Testar um pedido alterado

### 7.5 Ações permitidas

- [ ] **7.5.1** Criar a ação de ler um campo
- [ ] **7.5.2** Criar a ação de trocar texto
- [ ] **7.5.3** Criar a ação de trocar telefone
- [ ] **7.5.4** Criar a ação de trocar horário
- [ ] **7.5.5** Criar a ação de trocar imagem
- [ ] **7.5.6** Conferir tudo de novo dentro do plugin
- [ ] **7.5.7** Testar que nada fora da lista funciona

### 7.6 Campos liberados

- [ ] **7.6.1** Listar os campos que podem mudar
- [ ] **7.6.2** Criar a tela de escolher os campos
- [ ] **7.6.3** Ligar um campo a todos os lugares em que ele aparece
- [ ] **7.6.4** Testar um campo não liberado

### 7.7 Prévia e publicação

- [ ] **7.7.1** Criar a prévia sem mudar o site público
- [ ] **7.7.2** Abrir a prévia só para a equipe
- [ ] **7.7.3** Fazer o link vencer em 24 horas
- [ ] **7.7.4** Publicar depois da aprovação
- [ ] **7.7.5** Conferir a mudança na página pública
- [ ] **7.7.6** Limpar o cache, quando houver
- [ ] **7.7.7** Desfazer
- [ ] **7.7.8** Testar o site fora do ar

### 7.8 Desligar

- [ ] **7.8.1** Desligar pelo painel do Nico
- [ ] **7.8.2** Desligar pelo WordPress
- [ ] **7.8.3** Trocar as chaves
- [ ] **7.8.4** Apagar os dados ao desinstalar

### 7.9 Segurança e versão no ar

- [ ] **7.9.1** Conferir as proteções do plano que são do plugin
- [ ] **7.9.2** Conferir a lista completa das 13 proteções
- [ ] **7.9.3** Ligar cada proteção do plugin a um teste
- [ ] **7.9.4** Tentar usar um pedido copiado de outro site
- [ ] **7.9.5** Atualizar a página de privacidade
- [ ] **7.9.6** 👩 Dar o ok para publicar a versão com o plugin
- [ ] **7.9.7** Publicar e fazer o caminho inteiro de novo

### 7.10 Fechar a etapa

- [ ] **7.10.1** Fazer os quatro ajustes no WordPress de teste
- [ ] **7.10.2** Atualizar o `docs/onde-mexer.md`
- [ ] **7.10.3** Escrever o resumo `docs/entenda/07-plugin.md`
- [ ] **7.10.4** Anotar as horas reais e corrigir o prazo

---

## Etapa 8: Mostrar o projeto

### 8.1 Vídeo

- [ ] **8.1.1** Escrever o roteiro, com até 90 segundos
- [ ] **8.1.2** Preparar o WordPress com dados fictícios
- [ ] **8.1.3** 👩 Gravar a tela
- [ ] **8.1.4** Pôr legendas
- [ ] **8.1.5** Conferir que nenhum dado pessoal aparece

### 8.2 README

- [ ] **8.2.1** Pôr a frase, o vídeo e o link no começo
- [ ] **8.2.2** Mostrar como ligar no computador
- [ ] **8.2.3** Mostrar o desenho do sistema
- [ ] **8.2.4** Contar as escolhas e o que se perdeu com elas
- [ ] **8.2.5** Publicar o resultado da medição da IA
- [ ] **8.2.6** Contar o que ainda falta
- [ ] **8.2.7** Traduzir para o inglês

### 8.3 Teste de quem baixa

- [ ] **8.3.1** Baixar numa pasta limpa
- [ ] **8.3.2** Ligar seguindo só o README
- [ ] **8.3.3** Corrigir o que estiver faltando

### 8.4 Divulgação

- [ ] **8.4.1** Escrever o texto do portfólio
- [ ] **8.4.2** Criar a imagem de capa com o Nico
- [ ] **8.4.3** Escrever o texto do LinkedIn
- [ ] **8.4.4** 👩 Publicar no portfólio e no LinkedIn
- [ ] **8.4.5** Pôr o link no currículo

### 8.5 Entrevista

- [ ] **8.5.1** Contar o caminho de um pedido em dois minutos
- [ ] **8.5.2** Treinar as perguntas difíceis
- [ ] **8.5.3** Treinar "como você usou IA neste projeto?"
- [ ] **8.5.4** Preparar uma mudança pequena para fazer ao vivo

---

## Prazo

**Cerca de 130 horas do seu tempo, podendo chegar a 160.** É uma estimativa, não uma promessa. Ela subiu em relação à primeira versão porque Angular e Java são novos para você. O que leva tempo é você ler, testar, entender e decidir, e é isso que faz você conseguir mexer nele depois.

Começando na segunda-feira, 4 de janeiro de 2027, e trabalhando de segunda a sexta, sem descontar feriados:

| Seu ritmo | Duração | Termina entre |
|---|---|---|
| 1 hora por dia | 26 a 32 semanas | 2 de julho e 13 de agosto |
| **2 horas por dia** | **13 a 16 semanas** | **2 de abril e 23 de abril** |
| 4 horas por dia | 7 a 8 semanas | 17 de fevereiro e 26 de fevereiro |

No ritmo de 2 horas por dia, sem imprevistos:

| Etapa | Horas | Termina perto de |
|---|---|---|
| 1. Base | 9 | 8 de janeiro |
| 2. Contas e chat | 20 | 22 de janeiro |
| 3. Pedido completo, sem IA | 24 | 9 de fevereiro |
| 4. Inteligência artificial | 17 | 19 de fevereiro |
| 5. Página do recrutador | 14 | 2 de março |
| 6. Segurança e publicação | 14 | 11 de março |
| 7. Plugin do WordPress | 24 | 29 de março |
| 8. Mostrar o projeto | 8 | 2 de abril |

Ao fim de cada etapa, comparamos as horas reais com estas e corrigimos o prazo.

**Dá para mostrar antes de terminar:** no fim da etapa 6, com cerca de 98 horas, já existe um sistema completo no ar, com site de exemplo. O plugin entra depois, e a página diz isso com clareza.

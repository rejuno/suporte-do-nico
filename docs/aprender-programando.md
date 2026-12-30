# Aprender programação com o Suporte do Nico

Este guia é para você **entender** o código, não decorar. Ele acompanha as etapas do [passo-a-passo.md](passo-a-passo.md).

Não leia tudo hoje. Abra só a etapa em que estamos.

## O ciclo de cada parte

| Passo | O que você faz | Por que ajuda |
|---|---|---|
| **1. Entender** | Lê a ideia, com um exemplo do dia a dia | O código fica mais fácil quando você já sabe o que ele quer resolver |
| **2. Prever** | Antes de rodar, diz o que acha que vai acontecer | Errar o palpite mostra onde está a dúvida |
| **3. Ver** | Eu faço a parte, e você usa | Você liga o código ao que aparece na tela |
| **4. Quebrar** | Muda uma linha de propósito e olha o erro | O erro deixa de assustar |
| **5. Explicar** | Conta com as suas palavras, como numa entrevista | Se consegue explicar, você aprendeu |

Os passos 2, 4 e 5 são opcionais e curtos. Dia de cansaço, faça só o 1 e o 3. Depois de quebrar, `git restore nome-do-arquivo` devolve o arquivo como estava no último commit.

## Como ler um código que você nunca viu

1. **Leia o nome do arquivo e das funções.** Eles contam a história.
2. **Veja o que entra e o que sai.** Em `can(role, action): boolean`, entram um papel e uma ação, e sai sim ou não.
3. **Só depois leia o meio,** linha por linha.
4. **Leia o teste.** Ele mostra exemplos de uso.
5. **Travou?** Pergunte: "explica a linha 12 como se eu nunca tivesse visto".

---

## Etapa 1: a base

### A ideia
Pense num restaurante:

- **Frontend** é o salão: o que o cliente vê.
- **Backend** é a cozinha: onde as regras acontecem.
- **Banco de dados** é a despensa: onde tudo fica guardado.
- **API** é o garçom: leva o pedido e traz a resposta.

O cliente nunca entra na cozinha. Por isso, **toda regra importante fica no backend**.

### Passo a passo
**Dia 1: o projeto nasce**
1. Criamos o repositório. O **Git** guarda cada versão, como um histórico que nunca some.
2. Criamos as pastas `backend`, `frontend` e `plugin`.
3. Fazemos o primeiro **commit**, que é uma foto do projeto com uma legenda.

**Dia 2: a cozinha e a despensa**
1. Ligamos o PostgreSQL com **Docker**, que é uma caixa com o programa já instalado dentro.
2. Criamos a primeira tabela com uma **migração**, que é a receita de como montar o banco.
3. Criamos a rota `/health`, que só responde "estou funcionando".

**Dia 3: o salão e o fiscal**
1. A primeira tela chama o servidor e mostra a resposta.
2. O GitHub passa a rodar os testes a cada mudança. Isso se chama **integração contínua**.

### Pratique
- **Preveja:** o que a tela mostra se o servidor estiver desligado?
- **Quebre:** desligue o servidor e abra a tela. No navegador, aperte F12 e olhe a aba "Rede".
- **Explique:** por que a tela não fala direto com o banco?

---

## Etapa 2: contas e chat

### A ideia
Duas perguntas parecidas, mas diferentes:

- **Autenticação:** quem é você? É o crachá na portaria.
- **Autorização:** o que você pode fazer? São as portas que o crachá abre.

### O código
```ts
const PERMISSIONS = {
  client: ["request:create", "request:cancel"],
  developer: ["request:approve", "request:undo"],
  owner: ["site:connect", "person:invite", "calendar:edit"],
};

type Role = keyof typeof PERMISSIONS;

export function can(role: Role, action: string): boolean {
  return PERMISSIONS[role].includes(action);
}
```

**Lendo juntas**
- `PERMISSIONS` é um **objeto**: cada papel tem uma lista do que pode.
- `keyof typeof` cria um **tipo** com os nomes dos papéis. Se alguém escrever `"cliente"`, o editor avisa antes de rodar.
- `.includes(action)` responde se a ação está na lista.
- Aqui está a sua regra: `request:approve` aparece **só** em `developer`.

### Passo a passo
1. Desenhamos as tabelas no papel antes de criar. Uma conversa **tem várias** mensagens: isso é um **relacionamento**.
2. Fazemos o login. A senha nunca é guardada, só um **hash**, que não dá para desfazer.
3. Fazemos o convite, com um link que vence.
4. Ligamos as permissões em cada rota.
5. Fazemos o chat. No React, a lista de mensagens é um **estado**: quando ela muda, a tela se redesenha.
6. Conferimos a imagem enviada, sem confiar no nome do arquivo.

### Pratique
- **Preveja:** o que `can("owner", "request:approve")` devolve?
- **Quebre:** apague `"request:approve"` da lista e rode os testes. Qual deles reclama?
- **Explique:** esconder o botão "Aprovar" na tela já é segurança?

---

## Etapa 3: o pedido completo

### Ideia 1: função pura
Uma **função pura** é como uma calculadora: a mesma entrada dá sempre a mesma saída. Ela não olha o relógio, o banco nem a internet. Por isso é fácil de testar e de entender.

A regra dos dias úteis é assim. Esta é uma versão simplificada, ainda sem a Sexta-feira Santa:

```ts
// Feriados que caem sempre no mesmo dia: "mês-dia"
const FIXED_HOLIDAYS = ["01-01", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"];

export function isBusinessDay(day: string, closedDays: string[]): boolean {
  const weekDay = new Date(day).getUTCDay(); // 0 é domingo, 6 é sábado
  if (weekDay === 0 || weekDay === 6) return false;
  if (FIXED_HOLIDAYS.includes(day.slice(5))) return false;
  return !closedDays.includes(day); // dias que o dono marcou
}

export function nextBusinessDay(day: string, closedDays: string[]): string {
  const date = new Date(day);
  do {
    date.setUTCDate(date.getUTCDate() + 1); // anda um dia
  } while (!isBusinessDay(date.toISOString().slice(0, 10), closedDays));
  return date.toISOString().slice(0, 10);
}
```

**Lendo juntas**
- `const` cria um nome que não troca de valor.
- `day: string` diz que a data chega como texto, no formato `2027-01-04`.
- `if (...) return false` é uma **saída rápida**: achou um motivo para estar fechado, já responde.
- `||` quer dizer "ou". `!` quer dizer "não".
- `slice(5)` corta o ano e deixa `01-04`.
- `do ... while` repete: anda um dia, confere, e continua enquanto **não** for dia útil.

Repare: a função **recebe** o dia, em vez de perguntar as horas. Assim, dá para testar um feriado de 2028 hoje mesmo.

**Quando você quiser mexer:** um feriado novo, que cai sempre no mesmo dia, é só mais um item na lista do topo.

### Ideia 2: máquina de estados
Um pedido é como uma encomenda: não pode ser entregue antes de sair. O código guarda quais trocas são permitidas:

```ts
const NEXT = {
  received: ["preparing", "needs_info", "refused"],
  needs_info: ["preparing"],
  preparing: ["in_review"],
  in_review: ["publishing", "refused"],
  publishing: ["done", "failed"],
};

export function canChange(from: string, to: string): boolean {
  const allowed = NEXT[from as keyof typeof NEXT] ?? [];
  return allowed.includes(to);
}
```

**Lendo juntas**
- De `received` não dá para ir direto a `publishing`. É isso que impede publicar sem revisão.
- `??` quer dizer "se não existir, use isto". Aqui, uma lista vazia: nada é permitido.

A versão completa tem mais estados, como "desfeito" e "assumido pela equipe".

### Ideia 3: teste primeiro
Escrevemos o teste **antes** do código:
1. **Vermelho:** o teste falha, porque o código ainda não existe.
2. **Verde:** escrevemos o mínimo para passar.
3. **Limpar:** melhoramos o código, e o teste garante que nada quebrou.

### Passo a passo
1. Dias úteis, com testes de feriado, fim de semana e virada de ano.
2. Tela do dono para marcar dias fechados.
3. Aviso no chat. O texto sai do código, nunca da IA.
4. Estados do pedido.
5. Os quatro ajustes e o site de exemplo.
6. A **fila**: em vez de fazer tudo na hora, anotamos a tarefa, e outro pedaço do sistema faz. Se cair, a anotação continua lá.
7. Tela de revisão e aprovação.
8. Publicar, conferir e desfazer.

### Pratique
- **Preveja:** `nextBusinessDay("2027-12-31", [])` devolve qual data?
- **Quebre:** troque `|| weekDay === 6` por nada. O que acontece com o sábado?
- **Explique:** por que a data não é calculada pela IA?

---

## Etapa 4: a IA

### A ideia
A IA é uma estagiária rápida, que às vezes se engana. Ela **preenche um formulário**. Quem confere e assina é outra pessoa.

### O código
```ts
import { z } from "zod";

export const proposalSchema = z.strictObject({
  kind: z.enum(["text", "image", "phone", "hours"]),
  field: z.string().max(60),
  newValue: z.string().min(1).max(500),
});
```

**Lendo juntas**
- `z` é o **Zod**, que confere o formato dos dados.
- `z.enum([...])` só aceita um dos valores da lista. `"delete_site"` é recusado.
- `strictObject` recusa qualquer campo a mais.
- `max(500)` impede um texto gigante.

Mesmo que alguém convença a IA a pedir "apague o site", o pedido **não cabe no formulário**. O Zod é a primeira barreira; as regras do servidor são a segunda.

### Passo a passo
1. Definimos o formulário.
2. Testamos com respostas gravadas, sem IA nenhuma.
3. Ligamos o Ollama e escrevemos as instruções do Nico, o **prompt**.
4. Criamos uma **interface** única para os três modelos. É como uma tomada: muda o aparelho, o encaixe é o mesmo.
5. Medimos com 100 mensagens e anotamos os acertos.

### Pratique
- **Preveja:** o que acontece se a IA devolver `kind: "video"`?
- **Quebre:** peça ao Nico algo impossível e leia a proposta que ele fez.
- **Explique:** o que é um ataque de *prompt injection*, e por que ele não muda o site?

---

## Etapa 5: o plugin

### A ideia
Um par de chaves funciona como um carimbo especial:

- **A chave secreta** é o carimbo. Só o servidor tem.
- **A chave pública** é a foto do carimbo. Fica no plugin e serve só para **conferir**.

Se alguém roubar a foto, não consegue carimbar.

### O código
```ts
import { generateKeyPairSync, sign, verify } from "node:crypto";

const { publicKey, privateKey } = generateKeyPairSync("ed25519");

const order = Buffer.from('{"action":"update_phone","value":"(11) 5555-0100"}');
const signature = sign(null, order, privateKey); // só o servidor consegue

verify(null, order, publicKey, signature); // true: é do servidor, e ninguém mexeu

const changed = Buffer.from('{"action":"update_phone","value":"(11) 5555-0199"}');
verify(null, changed, publicKey, signature); // false: alguém trocou o número
```

**Lendo juntas**
- `sign` carimba o pedido. `verify` confere o carimbo.
- Uma única diferença no texto, e a conferência falha.

No plugin, a conferência é feita em PHP, com uma função que já vem na linguagem.

### PHP para quem conhece JavaScript
| JavaScript | PHP |
|---|---|
| `const name = "Nico"` | `$name = 'Nico';` |
| `"Oi, " + name` | `'Oi, ' . $name` |
| `{ kind: "text" }` | `[ 'kind' => 'text' ]` |
| `pedido.kind` | `$pedido['kind']` |
| `console.log(x)` | `error_log($x)` |

O WordPress usa **hooks**, que são ganchos: "quando isto acontecer, chame a minha função".

### Passo a passo
1. Ligamos um WordPress de teste.
2. Criamos um plugin que só mostra uma mensagem, para ver o gancho funcionando.
3. Conectamos o site e trocamos as chaves.
4. Conferimos assinatura, prazo e uso único.
5. Criamos cada ação permitida, uma por vez.
6. Fazemos a prévia, a publicação e o desfazer.

### Pratique
- **Preveja:** o que acontece se o mesmo pedido chegar duas vezes?
- **Quebre:** mude uma letra do pedido depois de assinado.
- **Explique:** por que não guardamos a senha do WordPress do cliente?

---

## Etapa 6: a página do recrutador

### A ideia
Cada visitante ganha uma **cópia só dele**, como uma folha de prova. Ele pode rabiscar à vontade, e a folha some em 24 horas.

### O que você aprende
- **Isolamento:** toda busca no banco diz de qual cópia são os dados. Esquecer isso mostraria os dados de um visitante para outro.
- **Limite de uso:** contamos os pedidos por visitante, para ninguém gastar tudo.
- **Componente:** um pedaço de tela que se reaproveita, como o Nico, que aparece em três lugares.
- **Acessibilidade:** a página precisa funcionar só com o teclado.

### Passo a passo
1. Cópia particular e limpeza automática.
2. Tela dividida.
3. "Tente enganar a IA".
4. "Simular um domingo". Fica fácil porque a regra dos dias úteis **recebe** a data.
5. Limites, celular e teclado.

### Pratique
- **Preveja:** dois visitantes ao mesmo tempo veem o mesmo pedido?
- **Quebre:** use a página inteira sem o mouse, só com Tab e Enter.
- **Explique:** o que na demonstração é real, e o que é exemplo?

---

## Etapa 7: segurança e publicação

### A ideia
Segurança é como uma casa com várias portas. Se uma falhar, a próxima segura. Isso se chama **defesa em camadas**.

### O que você aprende
- **Variável de ambiente:** configuração que fica fora do código. É onde moram os segredos.
- **Deploy:** colocar a versão nova no ar.
- **Rollback:** voltar para a anterior quando algo dá errado.
- **Log:** o diário do servidor, o primeiro lugar para olhar num erro.

### Passo a passo
1. Conferimos as 13 proteções, com um teste para cada.
2. Atacamos o nosso próprio sistema.
3. Publicamos o banco, depois o servidor, depois o site.
4. Causamos um erro de propósito e o achamos pelo log.

### Pratique
- **Preveja:** o que acontece se faltar uma variável de ambiente?
- **Quebre:** ache nos logs o erro que causamos.
- **Explique:** o que você faria se uma chave vazasse?

---

## Etapa 8: mostrar o projeto

### A ideia
Entrevista não é prova de decorar. É contar **um problema, uma escolha e o que você perdeu com ela**.

### Passo a passo
1. Vídeo, README e textos.
2. Baixar o projeto numa pasta limpa e seguir o próprio README.
3. Treinar com `/grill-me`.

### Perguntas que você vai saber responder
- O que acontece desde o clique em "Enviar" até o site mudar?
- Por que a IA não tem a chave do site?
- Como você testou a segurança?
- O que você faria diferente?
- Você usou IA para programar? Como conferiu o que ela fez?

Responda a última com sinceridade. Mostrar que você **entende e confere** o código vale mais do que dizer que digitou tudo.

---

## Quando algo der erro

1. **Leia a mensagem inteira.** A primeira linha diz o que houve, e as outras dizem onde.
2. **Ache o seu arquivo** na lista. Ignore os que estão em `node_modules`.
3. **Repita o erro.** Se consegue repetir, consegue consertar.
4. **Mude uma coisa por vez.**
5. **Escreva um teste** que mostra o erro, e só então conserte.

## Como pedir ajuda à IA e continuar aprendendo

| Em vez de | Peça |
|---|---|
| "Conserta" | "Qual é a causa? Me explica antes de mudar" |
| "Faz a tela" | "Quais caminhos existem, e o que cada um perde?" |
| "Está certo?" | "Que teste provaria que isto está errado?" |
| "Não entendi" | "Explica a linha 12 com um exemplo do dia a dia" |

## Respostas

- **Etapa 1:** a tela não recebe resposta e deve mostrar um aviso. Ela não fala com o banco porque qualquer pessoa pode ver e mudar o que roda no navegador.
- **Etapa 2:** devolve `false`. Esconder o botão não é segurança, porque dá para chamar o servidor sem usar a tela.
- **Etapa 3:** devolve `2028-01-03`. 31 de dezembro é sexta; 1º de janeiro de 2028 é feriado e sábado; dia 2 é domingo. Sem a parte do sábado, ele passaria a contar como dia útil. A IA pode errar conta de data, e o código testado não muda de ideia.
- **Etapa 4:** o Zod recusa, e o Nico tenta de novo ou passa para uma pessoa. *Prompt injection* é esconder uma ordem no texto para enganar a IA. Ela pode até cair, mas o servidor só aceita o que está na lista, e uma pessoa ainda aprova.
- **Etapa 5:** o segundo é recusado, porque cada pedido vale uma vez. Uma senha guardada daria acesso a tudo; a chave só permite as ações da lista.
- **Etapa 6:** não, cada um tem a sua cópia. Servidor, permissões e regras são reais; o site do cliente é de exemplo.
- **Etapa 7:** o servidor deve parar ao ligar e dizer qual está faltando. Se uma chave vazar, primeiro cancele e troque a chave; depois procure por onde ela saiu.

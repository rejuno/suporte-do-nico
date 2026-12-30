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
2. **Veja o que entra e o que sai.** Em `boolean can(String action)`, entra uma ação e sai sim ou não.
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
**O projeto nasce**
1. Criamos o repositório. O **Git** guarda cada versão, como um histórico que nunca some.
2. Instalamos o Java e rodamos um programa de uma linha.

**A cozinha e a despensa**
1. O **Spring Boot** monta um servidor pronto para ligar. É uma cozinha já equipada.
2. O `pom.xml` é a lista de ingredientes, como o `package.json`.
3. Ligamos o PostgreSQL com **Docker**, que é uma caixa com o programa já instalado dentro.
4. Criamos a primeira tabela com uma **migração**, que é a receita de como montar o banco.
5. Criamos a rota `/health`, que só responde "estou funcionando".

**O salão e o fiscal**
1. O **Angular** monta as telas com componentes. A primeira chama o servidor e mostra a resposta.
2. Medimos se o servidor cabe em 512 MB, o limite do plano grátis.
3. O GitHub passa a rodar os testes a cada mudança. Isso se chama **integração contínua**.

### Java para quem conhece JavaScript
| JavaScript | Java |
|---|---|
| `const name = "Nico"` | `String name = "Nico";` |
| `function total(a, b) { ... }` | `int total(int a, int b) { ... }` |
| `{ id: 1, text: "Oi" }` | `record Message(int id, String text) {}` |
| `["a", "b"]` | `List.of("a", "b")` |
| `a === b`, com textos | `a.equals(b)` |
| `console.log(x)` | `System.out.println(x);` |

A maior diferença: em Java, cada coisa diz o **tipo** dela, e o programa nem liga se algum não combinar. O erro aparece antes, no editor.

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
```java
enum Role {
    CLIENT(Set.of("request:create", "request:cancel")),
    DEVELOPER(Set.of("request:approve", "request:undo")),
    OWNER(Set.of("site:connect", "person:invite", "calendar:edit"));

    private final Set<String> permissions;

    Role(Set<String> permissions) {
        this.permissions = permissions;
    }

    boolean can(String action) {
        return permissions.contains(action);
    }
}
```

**Lendo juntas**
- `enum` é uma lista fechada: só existem estes três papéis.
- Cada papel carrega o seu conjunto (`Set`) de permissões.
- `private final` quer dizer que ninguém de fora mexe, e que o valor não troca.
- `contains(action)` responde se a ação está no conjunto.
- Aqui está a sua regra: `request:approve` aparece **só** em `DEVELOPER`.

### Passo a passo
1. Desenhamos as tabelas no papel antes de criar. Uma conversa **tem várias** mensagens: isso é um **relacionamento**.
2. Fazemos o login. A senha nunca é guardada, só um **hash**, que não dá para desfazer.
3. Fazemos o convite, com um link que vence.
4. Ligamos as permissões em cada rota.
5. Fazemos o chat. No Angular, a lista de mensagens é um **signal**: quando ela muda, a tela se redesenha.
6. Conferimos a imagem enviada, sem confiar no nome do arquivo.

### Uma tela em Angular
```ts
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-chat',
  template: `
    <p>{{ total() }} mensagens</p>

    @for (message of messages(); track message.id) {
      <p>{{ message.text }}</p>
    } @empty {
      <p>Nenhuma mensagem ainda.</p>
    }

    <button (click)="send('Troca o telefone')">Enviar</button>
  `,
})
export class Chat {
  messages = signal<{ id: number; text: string }[]>([]);
  total = computed(() => this.messages().length);

  send(text: string) {
    this.messages.update((list) => [...list, { id: list.length + 1, text }]);
  }
}
```

**Lendo juntas**
- `@Component` junta a tela (`template`) e o código dela.
- `signal([])` guarda a lista e avisa a tela quando ela muda. Para ler, usamos parênteses: `messages()`.
- `computed` é uma conta que se refaz sozinha.
- `@for` repete um pedaço da tela para cada mensagem, e `@empty` aparece se não houver nenhuma.
- `(click)` diz o que fazer no clique.

Se você conhece React: `signal` faz o papel do `useState`, e `computed`, o do `useMemo`.

### Pratique
- **Preveja:** o que `Role.OWNER.can("request:approve")` devolve?
- **Quebre:** apague `"request:approve"` da lista e rode os testes. Qual deles reclama?
- **Explique:** esconder o botão "Aprovar" na tela já é segurança?

---

## Etapa 3: o pedido completo

### Ideia 1: função pura
Uma **função pura** é como uma calculadora: a mesma entrada dá sempre a mesma saída. Ela não olha o relógio, o banco nem a internet. Por isso é fácil de testar e de entender.

A regra dos dias úteis é assim. Esta é uma versão simplificada, ainda sem a Sexta-feira Santa:

```java
final class BusinessDays {

    // Feriados que caem sempre no mesmo dia: mês, dia
    private static final Set<MonthDay> FIXED_HOLIDAYS = Set.of(
            MonthDay.of(1, 1), MonthDay.of(4, 21), MonthDay.of(5, 1),
            MonthDay.of(9, 7), MonthDay.of(10, 12), MonthDay.of(11, 2),
            MonthDay.of(11, 15), MonthDay.of(11, 20), MonthDay.of(12, 25));

    static boolean isBusinessDay(LocalDate day, Set<LocalDate> closedDays) {
        DayOfWeek weekDay = day.getDayOfWeek();
        if (weekDay == DayOfWeek.SATURDAY || weekDay == DayOfWeek.SUNDAY) return false;
        if (FIXED_HOLIDAYS.contains(MonthDay.from(day))) return false;
        return !closedDays.contains(day); // dias que o dono marcou
    }

    static LocalDate nextBusinessDay(LocalDate day, Set<LocalDate> closedDays) {
        LocalDate next = day.plusDays(1);
        while (!isBusinessDay(next, closedDays)) {
            next = next.plusDays(1); // anda mais um dia
        }
        return next;
    }
}
```

**Lendo juntas**
- `LocalDate` é uma data sem hora. `MonthDay` é só mês e dia, sem ano.
- `if (...) return false` é uma **saída rápida**: achou um motivo para estar fechado, já responde.
- `||` quer dizer "ou". `!` quer dizer "não".
- `while` repete enquanto a condição valer: se ainda **não** é dia útil, anda mais um.
- `static` quer dizer que a função se usa direto, sem criar um objeto antes.

Repare: a função **recebe** o dia, em vez de perguntar as horas. Assim, dá para testar um feriado de 2028 hoje mesmo.

**Quando você quiser mexer:** um feriado novo, que cai sempre no mesmo dia, é só mais um item na lista do topo.

### Ideia 2: máquina de estados
Um pedido é como uma encomenda: não pode ser entregue antes de sair. O código guarda quais trocas são permitidas:

```java
enum RequestStatus {
    RECEIVED, NEEDS_INFO, PREPARING, IN_REVIEW, PUBLISHING, DONE, REFUSED, FAILED;

    boolean canChangeTo(RequestStatus next) {
        return switch (this) {
            case RECEIVED -> next == PREPARING || next == NEEDS_INFO || next == REFUSED;
            case NEEDS_INFO -> next == PREPARING;
            case PREPARING -> next == IN_REVIEW;
            case IN_REVIEW -> next == PUBLISHING || next == REFUSED;
            case PUBLISHING -> next == DONE || next == FAILED;
            case DONE, REFUSED, FAILED -> false;
        };
    }
}
```

**Lendo juntas**
- `switch` escolhe a resposta conforme o estado de agora (`this`).
- De `RECEIVED` não dá para ir direto a `PUBLISHING`. É isso que impede publicar sem revisão.
- O Java obriga a responder por **todos** os estados. Criou um novo e esqueceu daqui, o programa não compila.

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
- **Preveja:** `nextBusinessDay` de 31/12/2027, sem dias marcados, devolve qual data?
- **Quebre:** apague `weekDay == DayOfWeek.SATURDAY ||`. O que acontece com o sábado?
- **Explique:** por que a data não é calculada pela IA?

---

## Etapa 4: a IA

### A ideia
A IA é uma estagiária rápida, que às vezes se engana. Ela **preenche um formulário**. Quem confere e assina é outra pessoa.

### O código
```java
enum AdjustmentKind { TEXT, IMAGE, PHONE, HOURS }

record Proposal(AdjustmentKind kind, String field, String newValue) {
    Proposal {
        if (kind == null) throw new IllegalArgumentException("Tipo de ajuste desconhecido");
        if (field == null || field.length() > 60) throw new IllegalArgumentException("Campo inválido");
        if (newValue == null || newValue.isBlank() || newValue.length() > 500) {
            throw new IllegalArgumentException("Valor inválido");
        }
    }
}
```

**Lendo juntas**
- `record` é uma caixa de dados que não muda depois de criada.
- O `enum` só aceita um dos quatro valores. `"DELETE_SITE"` é recusado.
- O bloco dentro do `record` confere tudo **antes** de a caixa existir. Proposta errada nem chega a nascer.
- `||` para no primeiro problema: se `field` for nulo, ele nem tenta medir o tamanho.

No projeto, as conferências simples viram anotações, como `@NotBlank` e `@Size(max = 500)`. A ideia é a mesma.

Mesmo que alguém convença a IA a pedir "apague o site", o pedido **não cabe no formulário**. Ele é a primeira barreira; as regras do servidor são a segunda.

### Passo a passo
1. Definimos o formulário.
2. Testamos com respostas gravadas, sem IA nenhuma.
3. Ligamos o Ollama e escrevemos as instruções do Nico, o **prompt**.
4. Usamos uma **interface** única para os três modelos, com o Spring AI. É como uma tomada: muda o aparelho, o encaixe é o mesmo.
5. Medimos com 100 mensagens e anotamos os acertos.

### Pratique
- **Preveja:** o que acontece se a IA devolver o tipo `"VIDEO"`?
- **Quebre:** peça ao Nico algo impossível e leia a proposta que ele fez.
- **Explique:** o que é um ataque de *prompt injection*, e por que ele não muda o site?

---

## Etapa 5: a página do recrutador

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

## Etapa 6: segurança e publicação

### A ideia
Segurança é como uma casa com várias portas. Se uma falhar, a próxima segura. Isso se chama **defesa em camadas**.

### O que você aprende
- **Variável de ambiente:** configuração que fica fora do código. É onde moram os segredos.
- **Deploy:** colocar a versão nova no ar.
- **Rollback:** voltar para a anterior quando algo dá errado.
- **Log:** o diário do servidor, o primeiro lugar para olhar num erro.

### Passo a passo
1. Conferimos as proteções que já existem, com um teste para cada. As do plugin ficam para a etapa 7.
2. Atacamos o nosso próprio sistema.
3. Publicamos o banco, depois o servidor, depois o site.
4. Causamos um erro de propósito e o achamos pelo log.

### Pratique
- **Preveja:** o que acontece se faltar uma variável de ambiente?
- **Quebre:** ache nos logs o erro que causamos.
- **Explique:** o que você faria se uma chave vazasse?

---

## Etapa 7: o plugin

### A ideia
Um par de chaves funciona como um carimbo especial:

- **A chave secreta** é o carimbo. Só o servidor tem.
- **A chave pública** é a foto do carimbo. Fica no plugin e serve só para **conferir**.

Se alguém roubar a foto, não consegue carimbar.

### O código
```java
KeyPair keys = KeyPairGenerator.getInstance("Ed25519").generateKeyPair();

byte[] order = "{\"action\":\"update_phone\",\"value\":\"(11) 5555-0100\"}".getBytes(UTF_8);

Signature signer = Signature.getInstance("Ed25519");
signer.initSign(keys.getPrivate()); // só o servidor tem esta chave
signer.update(order);
byte[] signature = signer.sign();

Signature checker = Signature.getInstance("Ed25519");
checker.initVerify(keys.getPublic()); // esta pode ficar no plugin
checker.update(order);
boolean valid = checker.verify(signature); // true: ninguém mexeu no pedido
```

**Lendo juntas**
- `signer` carimba o pedido. `checker` confere o carimbo.
- `byte[]` é o texto na forma que o computador usa: uma lista de números.
- Uma única diferença no texto, e a conferência devolve `false`.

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
2. **Ache o seu arquivo** na lista. No Java, procure as linhas com o nome do nosso pacote e a parte `Caused by`. No Angular, ignore o que estiver em `node_modules`.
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
- **Etapa 4:** o servidor recusa, porque `VIDEO` não existe no `enum`, e o Nico tenta de novo ou passa para uma pessoa. *Prompt injection* é esconder uma ordem no texto para enganar a IA. Ela pode até cair, mas o servidor só aceita o que está na lista, e uma pessoa ainda aprova.
- **Etapa 5:** não, cada um tem a sua cópia. Servidor, permissões e regras são reais; o site do cliente é de exemplo.
- **Etapa 6:** o servidor deve parar ao ligar e dizer qual está faltando. Se uma chave vazar, primeiro cancele e troque a chave; depois procure por onde ela saiu.
- **Etapa 7:** o segundo é recusado, porque cada pedido vale uma vez. Uma senha guardada daria acesso a tudo; a chave só permite as ações da lista.

# ile-fila

App de celular com a fila do banho de um ilê de candomblé. No futuro, um hub do ilê, com calendário de festas e outros recursos.
É também um projeto de estudo: o objetivo do Raphael é **aprender** e virar programador, não só ter o app pronto.

## Como trabalhar comigo (importante)

- Responda em português do Brasil.
- **Não edite os meus arquivos nem escreva o código por mim**, a não ser que eu peça. Eu digito.
- **Eu escrevo primeiro.** Diga o que a função precisa fazer, eu tento, mesmo errado, e você corrige. Pedaços de 5 a 10 linhas. Muito código de uma vez me deixa no automático.
- Comece cada parte dizendo: o que vamos fazer, por quê e como.
- Coloque **um** desafio pequeno por parte. Avise **antes** com 🎯.
- Quando eu travar, **guie com perguntas e dicas** antes de dar a resposta. Se eu pedir para mostrar, mostre completo e explique.
- Se aparecer uma ferramenta nova (como o `some`), mostre um exemplo com outra coisa e deixe eu aplicar no app.
- Depois de cada código, explique **linha a linha**, incluindo a sintaxe. Não suponha que eu conheço TypeScript.
- Avise quando algo for **convenção**, e não regra da linguagem.
- Tenho base em Java/Spring (ADS na FIAP). Comparar com Java ajuda.
- Quando eu mandar código, revise com sinceridade: aponte erros e comentários imprecisos.

## Stack

- React Native + Expo SDK 58 + TypeScript, testando no Expo Go, no Android
- Firebase, SDK JavaScript: Firestore e Authentication com e-mail/senha
- AsyncStorage para lembrar o login e o ilê no celular
- Biome instalado (formatação e lint)
- Config do Firebase em `.env`, com o prefixo `EXPO_PUBLIC_FIREBASE_*`
- Nomes no código em inglês; comentários e textos da tela em português
- Mais tarde: Cloud Functions (plano Blaze) e notificações push com development build (EAS)

**Navegação:** o `App.tsx` escolhe a tela pelo estado (`member` e `screen`). O `AGENTS.md` recomenda Expo Router, mas **não migre agora**. Só sugira se o número de telas crescer.

## Estrutura

- `App.tsx`: escolhe a tela. Carregando, fila (se há `member`), cadastro ou login
- `src/firebase.ts`: exporta `db` e `auth` (login guardado no AsyncStorage). O `@ts-ignore` é proposital
- `src/types.ts`: `Role`, `QueueStatus`, `IleSettings`, `Ile`, `Member`, `QueueEntry`
- `src/services/`: tudo que fala com o banco ou com o armazenamento do celular
  - `auth.ts`: `normalizeCode`, `usernameToEmail`, `signUp`, `signIn`, `getCurrentUid`, `authErrorMessage`
  - `ile.ts`: `findIleId`
  - `member.ts`: `saveMember` (só cria, nunca muda nome ou papel), `getMember`
  - `session.ts`: `saveSession`, `loadSession`, `loadSavedMember`, `logout`
  - `queue.ts`: `joinQueue`, `leaveQueue`, `listenQueue`
- `src/screens/`: `LoginScreen`, `RegisterScreen`, `QueueScreen`

As telas não falam direto com o Firestore: chamam funções de `services/`.

## Banco (Firestore)

```
codes/{CODIGO}              -> ileId      ex.: codes/AXE2026 -> "ile1"  (código sempre em maiúsculas)
iles/{ileId}                -> name, accessCode, settings { responseTimeoutMinutes, maxBathMinutes, positionsBack }
iles/{ileId}/members/{uid}  -> name, role ("user" | "admin")
iles/{ileId}/queue/{uid}    -> memberId, memberName, status, order, joinedAt
```

- O ID da vaga é o `uid` da pessoa, então ninguém ocupa dois lugares.
- Ilê novo é criado no console: um documento em `iles` e um em `codes`.

## Login

- Cadastro e login pedem **usuário, senha e código do ilê**. O usuário é único **por ilê**.
- O Firebase só aceita e-mail, então o app monta um falso: `usuario@{ileId}.ile-fila.example.com`. **Não mude esse formato**: invalida as contas.
- Depois de entrar, o app abre direto (`loadSavedMember`), até a pessoa deslogar.
- Senha esquecida: o Raphael troca, por um script (ainda não existe).
- Login com Google fica para depois.

## Regras do app

- Todo mundo se cadastra como `user`. O admin é definido no console do Firebase.
- Só o admin mexe na fila dos outros e ajusta os tempos.
- Estados: `waiting` -> `called` -> `on_the_way` -> `in_bath` -> `done`.
- Quem é chamado e não responde a tempo volta `positionsBack` posições.
- "Próximo" não é um estado: é o primeiro com `waiting`.
- A fila é ordenada por `order` (aceita decimal, como 3.5), não pela hora de chegada. Quem sai deixa um buraco, sem renumerar.
- O nome só muda nas configurações, já logado (futuro).
- Fazer parte de um ilê revela religião, dado sensível pela LGPD: guardar o mínimo.

## Pendências pequenas

- [ ] `QueueScreen.tsx`: o botão "Sair da fila" está com `onPress={handleJoin}`. O certo é `handleLeave`
- [ ] `QueueScreen.tsx`: em `handleLeave`, tirar o `const joined =`, porque `leaveQueue` devolve `void`
- [ ] `QueueScreen.tsx`: mostrar o erro com `console.log` nos `catch`
- [ ] `LoginScreen.tsx`: tirar `saveMember` do import e trocar "Faça o seu cadastro" por "Fale com o administrador"
- [ ] `RegisterScreen.tsx`: o aviso de campo vazio não cita o código do ilê
- [ ] `auth.ts`: o comentário do `signIn` ainda fala do login anônimo

## Próximos passos

1. [x] **Login:** cadastro, senha, vários ilês, abrir direto e deslogar
2. **Fila básica**
   - [x] 5A: entrar na fila
   - [x] 5B: lista em tempo real
   - [ ] 5C: sair da fila (falta corrigir o `onPress` e testar)
   - [ ] **5D (próxima):** "Estou a caminho", "Estou no banho" e "Terminei"
3. **Admin:** botões só para ele, chamar o próximo, remover, reordenar, ajustar tempos e script de reset de senha
   - Para remover outra pessoa, a `leaveQueue` deve passar a receber `ileId` e `memberId`
4. **Segurança:** regras do Firestore, aviso de privacidade, consentimento e apagar conta
   - O banco está em modo de teste, que vence 30 dias depois de criado (por volta de 21/01/2027; confirmar no console). Nada de gente de verdade antes desta etapa
5. **Servidor (Blaze, com alerta de orçamento):** chamar o próximo sozinho, voltar posições e limite de banho
6. **Notificações:** development build, "Você é o próximo, se prepare" e "É a sua vez"
7. **Lançamento:** visual, nome, ícone, testes com o pessoal e APK ou loja
8. **Depois:** trocar o nome, login com Google e calendário de festas

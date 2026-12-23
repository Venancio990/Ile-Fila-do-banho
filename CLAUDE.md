# ile-fila

App de celular com a fila do banho de um ilê de candomblé. No futuro: calendário de festas e outros recursos do ilê.
É também um projeto de estudo: o objetivo do Raphael é **aprender** e virar programador, não só ter o app pronto.

## Como trabalhar comigo (importante)

- Responda em português do Brasil.
- **Não edite os meus arquivos nem escreva o código por mim**, a não ser que eu peça. Mostre o código no chat e eu digito.
- Vamos em partes pequenas. Comece cada parte dizendo: o que vamos fazer, por quê e como.
- Depois de cada código, explique **linha a linha**, incluindo a sintaxe. Eu não conheço TypeScript.
- Tenho base em Java/Spring (ADS na FIAP). Comparar com Java ajuda.
- Coloque **um** desafio pequeno por parte, com `???` para eu completar. Avise **antes** do código com 🎯 e marque no código com `// 🎯 DESAFIO`.
- Se eu travar no desafio, dê uma dica ou a resposta explicada.
- Quando eu mandar código meu, revise com sinceridade: aponte erros e comentários imprecisos.

## Stack

- React Native + Expo + TypeScript (testando no Expo Go, no Android)
- Firebase, SDK JavaScript: Firestore e Authentication anônimo
- Config do Firebase em variáveis `EXPO_PUBLIC_FIREBASE_*`
- Mais tarde: Cloud Functions (plano Blaze) e notificações push com development build (EAS)
- Nomes no código em inglês, comentários e textos da tela em português

## Estrutura

- `App.tsx`: ponto de entrada, vai decidir qual tela mostrar
- `src/firebase.ts`: conexão; exporta `db` e `auth` (login guardado no AsyncStorage)
- `src/types.ts`: `Role`, `QueueStatus`, `IleSettings`, `Ile`, `Member`, `QueueEntry`
- `src/services/`: tudo que fala com o banco ou com o armazenamento do celular
  - `auth.ts`: `normalizeCode`, `signIn`
  - `ile.ts`: `findIleId`
  - `member.ts`: `saveMember`
  - `session.ts`: `saveSession`, `loadSession`
- `src/screens/`: telas (`LoginScreen.tsx`)
- `src/components/`: peças reutilizáveis (ainda não existe)

As telas não falam direto com o Firestore: chamam funções de `services/`.

## Banco (Firestore)

```
codes/{codigo}              -> ileId              ex.: codes/AXE2026 -> "ile1"
iles/{ileId}                -> name, accessCode, settings { responseTimeoutMinutes, maxBathMinutes, positionsBack }
iles/{ileId}/members/{uid}  -> name, role ("user" | "admin")
iles/{ileId}/queue/{id}     -> memberId, memberName, status, order, joinedAt   (ainda não existe)
```

## Regras do app

- Entrada com nome + código do ilê, sem e-mail nem senha.
- Todo mundo entra como `user`. O admin é definido no console do Firebase.
- Só o admin mexe na fila dos outros e ajusta os tempos.
- Estados: `waiting` -> `called` -> `on_the_way` -> `in_bath` -> `done`.
- Quem é chamado e não responde a tempo volta `positionsBack` posições.
- "Próximo" não é um estado: é o primeiro com `waiting`.
- A fila é ordenada por `order` (aceita decimal, como 3.5), não pela hora de chegada.
- Fazer parte de um ilê revela religião, dado sensível pela LGPD: guardar o mínimo.

## Próximos passos

1. Login
   - [x] Tela, login anônimo, código, salvar membro, "Entrando..."
   - [x] Guardar o `ileId` no celular (falta confirmar o teste de fechar e abrir o app)
   - [ ] **Parte 4A (estamos aqui):** `getCurrentUid` em `auth.ts`, `getMember` em `member.ts` e `loadSavedMember` em `session.ts`. O desafio é `getMember(???, ???)`: eu ainda não respondi, não entregue a resposta de cara
   - [ ] Parte 4B: `App.tsx` escolhe entre login e fila; botão "Sair" com nome e código pré-preenchidos
2. Fila: tela em tempo real, entrar e sair, "Estou a caminho", "Estou no banho", "Terminei"
3. Admin: remover, reordenar e ajustar tempos
4. Segurança: regras do Firestore (o modo de teste vence em 30 dias), aviso de privacidade, consentimento e apagar dados
5. Servidor: Blaze com alerta de orçamento, chamar o próximo, tempos esgotados
6. Notificações: "Você é o próximo, se prepare" e "É a sua vez"
7. Lançamento: visual, testes com o pessoal, APK ou loja

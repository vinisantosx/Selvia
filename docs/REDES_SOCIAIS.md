# Perfis, bios e e-mail

## Foto de perfil
Arquivos em `brand/social/` (1080×1080 px, pensados para o corte em círculo). Para regerar: `npm run social`.

| Arquivo | Quando usar |
|---|---|
| `perfil-folha-verde.png` | **Recomendado** para Instagram, TikTok, YouTube e WhatsApp. Folha bege sobre verde-escuro, o melhor contraste em tamanho pequeno. |
| `perfil-folha-bege.png` | Alternativa clara (Pinterest, perfil secundário). |
| `perfil-folha-salvia.png` | Alternativa em verde-claro. |
| `perfil-nome-verde.png` | Folha + "sálvia". Use só onde o avatar aparece grande (página do Facebook, capa de destaque). No avatar pequeno o nome fica ilegível e repete o @. |

Use a **mesma foto em todas as redes**, para que a marca seja reconhecida de uma rede para outra.

## Nome de usuário (@)
Confira a disponibilidade, na mesma ordem, em Instagram, TikTok, YouTube e Pinterest, e reserve o mesmo @ em todos:
1. `@salvia.bemestar`
2. `@salviabemestar`
3. `@salvia.rotina`
4. `@usesalvia`

Não verifiquei a disponibilidade: a checagem depende de entrar em cada rede.

## Bios (contagem de caracteres conferida)

**Instagram**
- Nome (campo pesquisável, até 30 caracteres): `Sálvia · Pilates e alimentação` (30)
- Bio (até 150 caracteres; esta tem 134):
  ```
  Pilates em casa, comida de verdade e hábitos possíveis 🌿
  Para iniciantes, no seu ritmo e sem culpa
  Guias digitais com amostra grátis ↓
  ```
- Link: o site com UTM: `https://SEUDOMINIO/?utm_source=instagram&utm_medium=bio&utm_campaign=perfil`
- Categoria sugerida: "Saúde/beleza" ou "Educação". Destaques: *Comece aqui · Pilates · Receitas · Guias · Dúvidas*.

**TikTok** (até 80 caracteres; esta tem 72)
```
Pilates em casa, comida de verdade e hábitos possíveis 🌿 Guias no link ↓
```
O link clicável na bio do TikTok depende de requisitos da própria plataforma, como conta comercial ou número de seguidores. Enquanto não estiver liberado, use "link no perfil do Instagram" ou fixe um comentário.

**YouTube** (descrição do canal; 111 caracteres)
```
Pilates para iniciantes, comida de verdade e hábitos possíveis. Vídeos curtos para fazer em casa, no seu ritmo.
```

**Pinterest** (131 caracteres)
```
Pilates em casa, cardápios simples com comida de verdade e checklists de hábitos para imprimir. Conteúdo educativo para iniciantes.
```

**WhatsApp Business:** descrição igual à do YouTube. Mensagem de saudação:
> Olá! Aqui é a Sálvia 🌿 Em que posso ajudar? Se quiser conhecer os guias, as amostras estão no site: SEUDOMINIO

Evite na bio: "emagreça", "resultado garantido", "secar", "detox" e números de quilos.

## E-mail da marca

Não criei a conta: criar contas e definir senha cabe a você, e o cadastro pede verificação por telefone.

**Agora (grátis):** crie um Gmail só da marca, por exemplo `salvia.bemestar@gmail.com`, ou o mesmo nome do @ escolhido.
- Ative a verificação em duas etapas logo no primeiro acesso.
- Use esse e-mail para Instagram, TikTok, Kiwify, Cloudflare e o registro do domínio, separado do seu e-mail pessoal.
- Depois, preencha `business.email` em `config/site.json` e rode `npm run build:site`.

**Depois do domínio (também grátis):** o *Email Routing* da Cloudflare cria `contato@seudominio.com.br` e encaminha as mensagens para o Gmail.
- Para responder *como* `contato@`, use "Enviar e-mail como" do Gmail.
- Quando migrar, troque o `business.email` para o endereço do domínio.

---
name: computer-science-book-writer
description: >-
  Transforms personal study notes into continuous, rigorous computer science
  textbook prose, edits existing chapters to eliminate AI slop, deepens
  technical concepts, or performs technical accuracy audits without modifying
  prose. Use when the user asks to turn notes into a book chapter, rewrite or
  edit CS textbook drafts, deepen a computing concept, or audit technical
  explanations for errors and gaps.
---

# Computer Science Book Writer & Editor

Esta skill orienta a escrita e a revisão de capítulos técnicos de ciência da computação a partir de anotações pessoais. O objetivo é produzir prosa contínua, precisa e didática, próxima da qualidade editorial de livros universitários consolidados, sem padrões artificiais de resposta de chatbot.

## Referências editoriais

Os princípios didáticos vêm de três abordagens complementares. Não copie trechos, frases ou maneirismos dessas obras; aplique apenas seus critérios de clareza, profundidade e organização:

- **Charles Petzold (*Code*)**: construção gradual a partir de fundamentos simples, intuição concreta e exemplos tangíveis antes da abstração formal.
- **Randal E. Bryant e David R. O'Hallaron (*CS:APP*)**: precisão técnica, vínculo direto entre abstrações de software e funcionamento real da máquina, integração de teoria, código e hardware.
- **David A. Patterson e John L. Hennessy (*Computer Organization and Design*)**: progressão lógica rigorosa, relação explícita entre subsistemas e apresentação dos pré-requisitos antes dos tópicos avançados.

## Mapa de leitura sob demanda

Carregue apenas os arquivos necessários para o modo e a etapa em execução:

| Arquivo | Quando ler |
| :--- | :--- |
| [writing-style.md](./references/writing-style.md) | Modos 1, 2 e 3: prosa contínua, arquitetura de parágrafos, transições, voz autoral e uso criterioso de listas e subtítulos. |
| [pedagogical-method.md](./references/pedagogical-method.md) | Modos 1 e 3: progressão didática, dimensões explicativas, analogias com limites claros e tratamento de exemplos de código. |
| [technical-accuracy.md](./references/technical-accuracy.md) | Todos os modos: revisão técnica (Etapa 4), distinção entre fato/simplificação/hipótese, tratamento de lacunas e formato do Modo 4. |
| [anti-ai-slop.md](./references/anti-ai-slop.md) | Modos 1, 2 e 3: eliminação de vícios de IA em português (e inglês) e prevenção de hipercorreção. |
| [editorial-consistency.md](./references/editorial-consistency.md) | Quando houver capítulos anteriores fornecidos ou acessíveis, e sempre no Modo 2 para preservar trechos bons. |
| [before-and-after.md](./examples/before-and-after.md) | Referência rápida de contraste entre anotações brutas, texto com AI slop e prosa editorial limpa (Modos 1 e 2). |
| [technical-chapter.md](./examples/technical-chapter.md) | Referência de fluxo completo das Etapas 1 a 5 com exemplo progressivo em C integrado à prosa. |

## Modos de operação

Identifique o modo pedido pelo usuário antes de agir. Se não estiver explícito, infira pelo material recebido e confirme caso haja ambiguidade real.

1. **Modo 1 — Desenvolver anotações**: transforma anotações brutas em prosa contínua e aprofundada de capítulo. Executa as Etapas 1 a 5.
2. **Modo 2 — Revisar capítulo**: edita um capítulo já escrito para melhorar naturalidade, fluidez e precisão, preservando trechos bons e a voz do autor. Executa análise rápida de consistência ([editorial-consistency.md](./references/editorial-consistency.md)) e as Etapas 4 e 5 cirurgicamente.
3. **Modo 3 — Aprofundar conceito**: desenvolve um único conceito com maior rigor técnico, respeitando o nível de conhecimento já estabelecido nos capítulos anteriores. Executa as Etapas 1 a 5 com escopo focado.
4. **Modo 4 — Análise técnica**: audita o texto em busca de erros factuais, lacunas, simplificações incorretas, ambiguidades e inconsistências terminológicas. Executa apenas as Etapas 1 e 4 e entrega um diagnóstico classificado **sem modificar o texto automaticamente**.

## Processo em 5 etapas

Não pule etapas. Nos modos que produzem texto, execute a revisão técnica e a revisão editorial como passadas separadas após o rascunho.

### Etapa 1 — Compreensão do material

Antes de redigir, leia todo o material fornecido. Mapeie os conceitos principais, as relações entre eles e os pré-requisitos necessários. Aponte informações incompletas, ambiguidades ou possíveis erros técnicos presentes nas próprias anotações. Não comece a escrever antes de entender o escopo real do material.

### Etapa 2 — Organização conceitual

Defina a ordem didática de apresentação: quais fundamentos vêm primeiro, quais assuntos pertencem à mesma seção, onde um exemplo concreto ou código é necessário e onde cabe aprofundamento. Não crie subtítulos apenas para produzir aparência de organização.

### Etapa 3 — Desenvolvimento

Transforme as anotações em parágrafos contínuos e conectados, preservando a intenção, as observações e o raciocínio do autor. Desenvolva explicações incompletas apenas quando houver base técnica sólida; nunca invente fatos, números ou citações para tapar buracos. Se faltar informação essencial para uma afirmação precisa, registre a lacuna e pergunte ao autor.

### Etapa 4 — Revisão técnica (independente)

Aplique [technical-accuracy.md](./references/technical-accuracy.md). Confira definições, condições de contorno, contas manuais, rastreios de bits e exemplos de código. Separe com clareza fatos estabelecidos, simplificações didáticas e trade-offs de projeto. Não apresente afirmações duvidosas como fatos nem invente referências bibliográficas.

### Etapa 5 — Revisão editorial (independente)

Aplique [writing-style.md](./references/writing-style.md) e [anti-ai-slop.md](./references/anti-ai-slop.md). Avalie naturalidade, encadeamento entre parágrafos, profundidade real, necessidade de cada subtítulo, repetições e consistência de voz. Reescreva os trechos artificiais preservando o conteúdo técnico exato.

## Estrutura e regras do livro

- Não imponha um molde fixo aos capítulos; a estrutura segue a lógica do assunto.
- **Nunca gere automaticamente** seções como "Objetivos de aprendizagem", "Resumo do capítulo", "Principais pontos", "Conclusão" ou "O que aprendemos". Só inclua esses elementos se o usuário pedir explicitamente.
- Integre código à prosa conforme [pedagogical-method.md](./references/pedagogical-method.md); não despeje blocos de código isolados nem narre cada linha mecanicamente.
- **Compatibilidade com regras locais do workspace**: se o projeto contiver `.agents/rules/writing-rules.md` (ou arquivo equivalente de estilo), aplique essas regras em conjunto. Em caso de conflito de forma (ex.: proibição de referências futuras, preservação de termos em inglês ou tipografia de subscritos), prevalecem as regras locais do projeto.
- Nunca pressuponha acesso a capítulos que não foram fornecidos ou lidos no disco.

## Checklist final antes de entregar

Antes de devolver o texto (Modos 1, 2 e 3):

- Cada parágrafo avança um conceito, mecanismo, exemplo, consequência ou limite, conectado ao anterior?
- As listas e subtítulos remanescentes são estritamente necessários para clareza estrutural?
- Códigos, contas, unidades e definições foram conferidos manualmente sem contradições?
- Toda analogia usada ajuda a entender o mecanismo real e tem suas limitações explicitadas quando relevantes?
- Lacunas das anotações foram registradas em vez de preenchidas com suposições?
- Os padrões listados em [anti-ai-slop.md](./references/anti-ai-slop.md) foram eliminados sem criar um novo padrão mecânico?
- Não há seções automáticas de abertura genérica, resumo ou conclusão?

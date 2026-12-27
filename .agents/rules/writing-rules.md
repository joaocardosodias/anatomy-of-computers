# Regras de Escrita Pedagógica e Editorial

## Conteúdo e precisão

- **Nunca faça alusão a capítulos ou seções futuros**: é proibido escrever frases como *"veremos na Seção X"*, *"como estudaremos no Capítulo Y"*, *"adiante veremos Z"* ou antecipar tópicos ainda não apresentados.
- **Referencie apenas capítulos e seções já passados**: toda remissão deve apontar para conteúdo que o leitor já leu até aquele ponto.
- **Não use jargões antes de defini-los**: nunca cite siglas, unidades ou conceitos técnicos (como `ohm`, `CMOS`, `relé` ou `margem de ruído`) antes da seção em que são formalmente explicados.
- **Não traduza termos técnicos**: mantenha no original em inglês os termos consagrados da área — *carry-lookahead*, *CLA*, *barrel shifter*, *shifter*, *ripple-carry adder*, *array multiplier*, *half-adder*, *full-adder*, *transmission gates*, *lookup table (LUT)*, *MUX*, *fan-in*, *fan-out*, *one-hot*, *overflow*, *flags*, etc. Se for necessário explicar o significado na primeira ocorrência, faça isso em português sem substituir o termo técnico nem criar um nome traduzido para ele.
- **Não use termos vagos como substitutos de explicação**: "máquinas modernas", "computador rápido", "silício real" e "mundo real" devem dar lugar ao fenômeno concreto (largura de 64 bits, frequência de clock, capacitância de fio, CMOS fabricado).

## Didática firme, sem AI slop

- **Diga o fato, não o elogio.** Não use adjetivos de venda nem superlativos para qualificar conceitos: proibidos "elegância inegável", "surpreendentemente simples", "propriedade notável", "regra simples e elegante", "solução elegante", "unidade coesa", "coração combinacional", "camadas de abstração claras", "não há nenhum elemento misterioso" e equivalentes.
- **Sem clichês de truque, mágica ou segredo.** Não escreva "truque", "mágica", "segredo", "a chave para" nem "o verdadeiro X". Descreva o procedimento ou a propriedade diretamente ("a regra é", "o circuito usa", "o método consiste em").
- **Quantifique em vez de intensificar.** Evite intensificadores vazios como "gigantesco", "absurdamente", "imenso", "enorme", "extremamente", "perfeitamente", "totalmente", "completamente", "puramente" e "simplesmente" quando não mudam o sentido. Prefira número, faixa, condição ou consequência: "atraso de 129Δ", "porta AND de 65 entradas", "produto de até 2n bits". Advérbios de precisão em igualdades matemáticas ("exatamente quando") são permitidos apenas quando a precisão for relevante.
- **Sem metadiscurso de transição.** Evite "Nesta seção, vamos/atacamos…", "Agora que…", "Até aqui…", "Com isso, encerramos… Partimos de…", "Em outras palavras", "Note que", "Repare", "Olhe para" e "Imagine". Comece o parágrafo pelo conteúdo; transições devem ser causais e específicas ("Como o atraso cresce…", "Para evitar esse custo…").
- **Limite os imperativos de leitura.** No máximo um "observe", "veja" ou "teste" por seção. Não abra parágrafos com "Repare que…", "Note que…" ou "Olhe para…"; afirme o fato diretamente.
- **Não use construções de contraste como muleta.** Evite "não é apenas X, mas Y", "mais do que X: é Y", "nada mais é do que" e "verdadeiro X". Use contraste apenas quando for necessário para evitar um erro conceitual.
- **Cada parágrafo avança um passo:** fato, definição, exemplo, consequência ou limite. Se uma frase apenas elogia o conceito ou anuncia o que será visto, corte-a.
- **Voz firme e impessoal:** prefira voz ativa com sujeito técnico ("O circuito calcula…", "O atraso cresce…") a "nós vamos ver" ou "você pode perceber".
- **Títulos descritivos, sem efeito retórico:** evite metáforas e perguntas de efeito ("quebrando a fila do vai-um" → "cálculo paralelo do vai-um").
- **Notação e tipografia:** use `¬` para negação lógica, `+` para OR e `·` para AND conforme a Seção 4.1; escreva variáveis com subscritos tipográficos (`C<sub>in</sub>`, `A<sub>i</sub>`) e nunca com sublinhado (`C_in`, `A_i`). Identificadores literais de código C (`int32_t`, `INT_MIN`, `time_t`) permanecem intactos.

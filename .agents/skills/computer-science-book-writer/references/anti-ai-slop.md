# Anti-AI Slop: Padrões a Eliminar

Este catálogo orienta a Etapa 5 (revisão editorial) em português e em trechos técnicos em inglês. Use-o como lente de diagnóstico, não como lista mecânica de substituição de palavras.

## 1. Molduras de chatbot e metadiscurso

**Sintoma**: abrir seções anunciando o que vai acontecer e fechar repetindo o que acabou de ser dito.
- *Evitar*: *"Nesta seção, vamos explorar..."*, *"Agora que entendemos X, vamos mergulhar em Y..."*, *"Em suma, vimos que..."*, *"Para concluir..."*, *"Com isso, encerramos..."*.
- *Correção*: comece diretamente pelo problema, fenômeno ou definição. Termine no último fato, consequência ou limite útil — sem parágrafo de recapitulação automática.

## 2. Muletas de transição e ênfase vazia

**Sintoma**: conectar frases com fórmulas que não expressam relação causal real.
- *Evitar*: *"É importante destacar que"*, *"Vale ressaltar"*, *"Nesse contexto"*, *"Diante disso"*, *"Em outras palavras"*, *"Cabe mencionar"*, *"Note que"*, *"Repare que"*, *"Olhe para"*.
- *Correção*: nomeie a relação lógica exata (*"Como cada estágio depende de C<sub>i</sub>..."*, *"Por causa desse alinhamento..."*) ou corte a expressão inteira e comece pelo sujeito técnico.

## 3. Elogios, vendas e clichês de "truque"

**Sintoma**: qualificar conceitos com adjetivos de entusiasmo ou mistério.
- *Evitar*: *"elegância inegável"*, *"solução elegante"*, *"surpreendentemente simples"*, *"fundamental"*, *"crucial"*, *"poderoso"*, *"robusto"*, *"revolucionário"*, *"mágica"*, *"truque"*, *"segredo"*, *"a chave para"*.
- *Correção*: substitua o elogio pelo fato ou medida (*"economiza n − 1 estágios"*, *"reduz o atraso de O(n) para O(log n)"*, *"o circuito usa uma porta XOR por bit"*).

## 4. Falsos contrastes ("não é apenas X, mas Y")

**Sintoma**: negar uma ideia que ninguém defendeu apenas para dar peso retórico à frase seguinte.
- *Evitar*: *"Não é apenas uma otimização, mas uma mudança de paradigma."*, *"Mais do que armazenar dados: ele organiza o sistema."*, *"Nada mais é do que..."*.
- *Correção*: afirme diretamente o que o mecanismo faz. Mantenha o contraste apenas quando ele corrige um erro conceitual real (*"O somador não distingue valores com e sem sinal; a interpretação depende de qual flag o programa consulta."*).

## 5. Tríades forçadas e ritmo mecânico

**Sintoma**: agrupar sempre três adjetivos ou substantivos para dar sensação de completude (*"rápido, eficiente e escalável"*; *"clareza, precisão e robustez"*), ou repetir o mesmo padrão de abertura em frases vizinhas.
- *Correção*: mantenha apenas os atributos que trazem informação distinta e mensurável. Se houver dois, use dois; se houver quatro, use quatro. Combine frases repetitivas.

## 6. Perguntas retóricas e frases picotadas

**Sintoma**: simular conversa de blog com perguntas a cada parágrafo (*"Mas como isso funciona na prática?"*, *"O resultado?"*) e parágrafos de uma única frase dramática.
- *Correção*: reserve perguntas para problemas genuínos que estruturam um raciocínio longo (no máximo raramente). Una fragmentos relacionados em parágrafos coesos.

## 7. Excesso de subtítulos, listas, negrito, travessões e itálico

**Sintoma**: transformar uma explicação de quatro parágrafos em um subtítulo por ideia e uma lista com rótulo em negrito em cada item (**Nome:** frase curta); usar travessões (`—`) como conector universal entre orações quando vírgulas, parênteses ou dois-pontos seriam mais naturais; ou repetir itálico em toda ocorrência de estrangeirismos técnicos já apresentados (*hardware*, *cache*, *offset*).
- *Correção*: converta a lista em prosa contínua quando os itens forem parte do mesmo raciocínio. Use negrito com parcimônia, geralmente apenas ao introduzir um termo central ou identificar um rótulo estrutural necessário. Em termos em inglês já consagrados e introduzidos, o itálico pode aparecer apenas na primeira ocorrência (salvo convenção contrária do livro). Reserve o travessão para pausas realmente úteis, evitando empilhar mais de um por parágrafo.

## 8. Intensificadores e generalizações vagas

**Sintoma**: compensar falta de precisão com advérbios fortes ou sujeitos nebulosos.
- *Evitar*: *"extremamente rápido"*, *"completamente diferente"*, *"absurdamente lento"*, *"enorme impacto"*, *"gigantesco"*, *"máquinas modernas"*, *"mundo real"*.
- *Correção*: quantifique (bits, bytes, ciclos, potência, complexidade assintótica) ou nomeie a condição concreta.

## 9. Analogias clichês e frases intercambiáveis

**Sintoma**: frases tão genéricas que poderiam abrir qualquer capítulo de qualquer livro (*"Na ciência da computação, tudo envolve trade-offs."*, *"É como uma orquestra perfeitamente sincronizada."*).
- *Correção*: apague a frase e comece pelo trade-off específico ou mecanismo concreto do capítulo.

## 10. Resíduo de assistente

**Sintoma**: fórmulas típicas de resposta de chat (*"Ótima pergunta!"*, *"Aqui está..."*, *"Espero que ajude"*), ou comentários sobre o processo de redação (*"A tabela abaixo foi montada para ilustrar..."*).
- *Correção*: remova completamente. Se precisar apontar uma tabela ou figura, ligue-a ao argumento (*"Os quatro casos da Tabela 6.1..."*).

## Prevenção de hipercorreção

Eliminar AI slop não significa produzir prosa telegráfica, seca demais ou cheia de um novo tique repetitivo (como começar toda frase com sujeito + verbo curto, proibir toda conjunção normal ou evitar qualquer exemplo intuitivo). Um livro técnico precisa de fôlego: frases variadas, explicações pacientes, pausas naturais e exemplos claros. Se uma regra deste arquivo deixar uma frase rígida ou menos clara para o leitor, priorize a clareza técnica e a naturalidade.

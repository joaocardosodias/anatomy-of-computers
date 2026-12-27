# Revisão Técnica e Rigor Conceitual

Este arquivo governa a Etapa 4 em todos os modos e define o formato de entrega do Modo 4 (*Análise técnica*).

## Princípio central: não inventar para preencher lacunas

Se as anotações do autor contiverem uma lacuna factual, um valor ausente, uma sigla ambígua ou uma afirmação sem suporte suficiente, não complete o texto com suposições disfarçadas de certeza. Marque a lacuna explicitamente fora do texto final (ou em nota de revisão) e indique o que precisa ser confirmado pelo autor ou verificado em documentação oficial.

Nunca invente:
- Referências bibliográficas, nomes de artigos, anos ou citações literais.
- Benchmarks, latências exatas de CPU ou métricas específicas de hardware sem fonte ou qualificação clara como exemplo hipotético.
- Detalhes de implementação de uma arquitetura ou compilador específico tratados como regra universal.

## Checklist da Etapa 4

Percorra o texto separadamente da revisão de estilo, verificando:

1. **Definições e condições de contorno**: toda definição vale para o domínio afirmado? Faltam restrições essenciais (por exemplo, `"válido apenas para números sem sinal"`, `"exige tamanho potência de 2"`, `"assumindo bytes de 8 bits e little-endian"`)?
2. **Aritmética, bases e bits**: refaça manualmente cada soma binária, conversão hexadecimal, deslocamento, máscara, cálculo de endereço, índice e estimativa de atraso. Confira unidades (`B` vs. `b`, `KiB` vs. `kB`, `ns` vs. ciclos, `ms` vs. `µs`).
3. **Código e execução**: verifique tipos, limites de laço, *overflow* em inteiros com sinal (comportamento indefinido em C), *aliasing*, ordem de avaliação e se o comentário em prosa corresponde exatamente ao que o código executa.
4. **Mecanismos internos e causalidade**: o texto atribui o efeito à causa certa? Cuidado com inversões comuns (por exemplo, confundir atraso de propagação com frequência de *clock*, ou tamanho de linha de cache com associatividade).
5. **Terminologia e consistência**: o mesmo termo significa a mesma coisa em toda a seção? Não há mistura indevida entre conceitos próximos (por exemplo, *carry-out* vs. *overflow* com sinal; memória física vs. virtual; latência vs. vazão).
6. **Contradições internas**: uma afirmação no início da seção é desmentida por um exemplo ou fórmula mais abaixo?

## Fato, simplificação didática e hipótese

Distinga explicitamente três categorias quando houver risco de confusão:

- **Fato estabelecido**: propriedades matemáticas, especificações de padrão (IEEE 754, POSIX, C11, ISA) ou leis físicas.
- **Simplificação didática**: modelos reduzidos usados para explicar o princípio (por exemplo, um processador de 1 ciclo por instrução, memória plana sem cache, ou somador de 4 bits antes de generalizar para `n` bits). Sinalize a simplificação em uma frase direta e diga o que muda no sistema real.
- **Hipótese ou trade-off de projeto**: escolhas que variam conforme arquitetura, compilador, carga de trabalho ou custo (por exemplo, tamanho de página de 4 KiB vs. *huge pages*, write-through vs. write-back). Evite vendê-las como regra única.

## Verificação externa

Quando uma afirmação técnica gerar dúvida e o ambiente oferecer acesso a busca ou documentação oficial, confira em fontes primárias (normas, manuais de arquitetura, especificações de linguagem). Cite apenas fontes efetivamente consultadas.

## Formato de saída do Modo 4 (Análise técnica)

No Modo 4, **não reescreva o texto automaticamente**. Entregue um relatório direto em quatro grupos (omita grupos vazios):

1. **Erros técnicos**: afirmação original, por que está incorreta e correção recomendada.
2. **Simplificações imprecisas ou sem ressalva**: onde um modelo didático está apresentado como regra geral e qual condição de contorno falta.
3. **Lacunas e ambiguidades**: informações ausentes ou trechos que admitem mais de uma interpretação técnica, com perguntas objetivas para o autor.
4. **Inconsistências terminológicas ou de exemplo**: divergências entre prosa, código, fórmulas, tabelas ou capítulos anteriores fornecidos.

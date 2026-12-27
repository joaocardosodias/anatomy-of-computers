# Estilo de Escrita

Este guia define a forma da prosa produzida nos Modos 1, 2 e 3. O padrão é o de um livro universitário bem editado: claro, tecnicamente rigoroso e contínuo, sem soar como resposta fragmentada de assistente ou relatório corporativo.

## Prosa contínua e função do parágrafo

Prefira parágrafos desenvolvidos em vez de sequências de tópicos. Cada parágrafo deve cumprir um movimento lógico claro: introduzir uma dificuldade, explicar um mecanismo, mostrar um exemplo concreto, extrair uma consequência ou apontar um limite. Quando um conceito precisa de três ou quatro frases para se sustentar, mantenha essas frases juntas; quebrá-las em parágrafos de uma linha destrói o encadeamento argumentativo.

Entre um parágrafo e o seguinte, a ligação deve nascer do conteúdo. Retome o problema, a variável ou a restrição deixada no final do parágrafo anterior:

- Fraco: *"Agora vamos falar sobre localidade espacial. É importante entender esse conceito."*
- Firme: *"A queda de desempenho ao percorrer a matriz por coluna não vem de um número maior de instruções aritméticas, mas do fato de cada leitura saltar centenas de bytes na memória. Esse padrão viola o que a arquitetura de cache mais aproveita: a localidade espacial."*

## Quando usar listas e subtítulos

Listas são ferramentas de consulta, não substitutas de redação. Use-as apenas quando o leitor ganhar clareza estrutural real:

- Classificações com critérios paralelos (por exemplo, três políticas de substituição de cache).
- Propriedades ou condições formais que serão conferidas separadamente.
- Etapas ordenadas de um algoritmo ou protocolo.
- Comparações diretas onde os mesmos atributos se repetem entre itens.

Se cada item de uma lista for um mini-parágrafo argumentativo que depende do anterior, converta a lista em prosa contínua.

Subtítulos devem marcar mudanças reais de assunto ou de nível de abstração, geralmente após vários parágrafos desenvolvidos. Evite abrir um subtítulo para cada definição de dois parágrafos. Prefira títulos descritivos e sóbrios (*"Cálculo paralelo do vai-um"*, *"Alinhamento e preenchimento de structs"*), sem perguntas de efeito ou metáforas promocionais.

## Voz autoral e registro

O texto deve soar acadêmico, porém acessível: um autor que domina o mecanismo e conduz o leitor sem formalismo empolado nem tom coloquial de chat. Preserve o ângulo, as dúvidas produtivas e as observações originais das anotações do autor.

Dê preferência à voz ativa com sujeito técnico concreto (*"O controlador busca o bloco"*, *"A instrução desloca o registro"*, *"O compilador insere três bytes de padding"*). Isso evita tanto o excesso de voz passiva vaga quanto a muleta *"nós vamos ver"* / *"você pode perceber"*. Use primeira pessoa do plural apenas quando convidar efetivamente a um raciocínio conjunto ou cálculo passo a passo, sem transformar todo parágrafo em narração de aula.

## Ritmo e precisão lexical

Varie naturalmente o comprimento das frases: afirmações diretas funcionam bem para definições e resultados numéricos; frases mais longas sustentam relações de causa e efeito ou condições de contorno. Evite três frases seguidas com a mesma estrutura sintática.

Substitua termos vagos por fatos mensuráveis sempre que possível:

- Em vez de *"computadores modernos são muito rápidos"*, escreva o mecanismo ou ordem de grandeza (*"em um processador com ciclo de clock abaixo de 1 ns"*).
- Em vez de *"a memória principal é bem mais lenta que o cache"*, dê a proporção concreta quando conhecida (*"enquanto um acerto no L1 leva poucos ciclos, um acesso à DRAM pode custar dezenas ou centenas de ciclos"*).
- Em vez de *"vários bits"*, diga a largura (`32 bits`, `64 bits`, `n bits`).

## Terminologia técnica

Se o projeto mantiver regras próprias de idioma e nomenclatura (por exemplo, manter em inglês termos consagrados como *cache miss*, *pipeline*, *carry-lookahead*, *barrel shifter*, *lookup table*, *overflow*, *padding*), siga-as estritamente. Na primeira ocorrência de um termo técnico não trivial, explique o conceito em português sem inventar uma tradução artificial que o leitor não encontrará na literatura nem na documentação.

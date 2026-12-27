# Exemplos: Antes e Depois

Estes exemplos mostram a diferença prática entre anotações pessoais, saída típica de AI slop e prosa editorial pronta para um livro técnico.

---

## Exemplo 1 — Modo 1: Localidade de cache e percurso de matriz

### Anotações originais do autor

```text
- matriz em C é row-major (elementos da mesma linha ficam juntos na memória)
- loop i fora, j dentro acessa sequencial -> rápido
- loop j fora, i dentro pula de linha em linha -> cache miss toda hora
- cpu traz linha inteira de cache (normalmente 64 bytes), não só 1 int de 4 bytes
- localidade espacial: se li A[i][j], A[i][j+1] provavelmente já está no cache
- perguntar/deixar claro: assume matriz grande o bastante p/ não caber inteira no L1
```

### Versão ruim (AI slop)

> Nesta seção, vamos mergulhar em um dos conceitos mais cruciais da arquitetura de computadores: a localidade de cache! É importante destacar que a maneira como você percorre uma matriz pode ter um impacto gigantesco no desempenho.
>
> **Pontos-chave:**
> - **Armazenamento row-major:** Em C, as matrizes são armazenadas linha por linha.
> - **Localidade espacial:** A CPU não busca apenas um único inteiro; ela traz uma linha inteira de cache (64 bytes).
> - **Conclusão rápida:** Percorrer por linha é extremamente rápido, enquanto percorrer por coluna é absurdamente lento!
>
> Em suma, entender esse truque é a chave para escrever código rápido, eficiente e escalável no mundo real.

*Diagnóstico dos vícios*: abertura anunciadora; adjetivos promocionais (*"cruciais"*, *"gigantesco"*, *"extremamente"*, *"absurdamente"*); muleta (*"É importante destacar"*); clichê (*"truque"*, *"a chave para"*); tríade forçada (*"rápido, eficiente e escalável"*); lista com rótulo em negrito no lugar de prosa; conclusão redundante (*"Em suma..."*); omissão da premissa sobre o tamanho da matriz frente ao cache L1.

### Versão editorial (prosa contínua)

> Em C, uma matriz bidimensional é disposta na memória em ordem *row-major*: os elementos de uma mesma linha ocupam endereços contíguos, e a linha seguinte começa imediatamente após o último elemento da anterior. Para uma matriz `int A[N][N]` com inteiros de 4 bytes, `A[i][j]` e `A[i][j+1]` ficam a 4 bytes de distância, enquanto `A[i][j]` e `A[i+1][j]` ficam separados por `4 × N` bytes.
>
> Essa organização física importa porque o processador não busca apenas os 4 bytes pedidos por uma instrução de leitura. Quando ocorre um *cache miss*, o controlador transfere um bloco contíguo da memória principal — em muitas arquiteturas x86-64 e ARM, uma linha de cache de 64 bytes, capaz de guardar 16 valores `int` consecutivos. Um laço que mantém `i` fixo e avança `j` (`for i ... for j ...`) lê `A[i][0]` e paga um *miss*, mas os 15 acessos seguintes caem na mesma linha já carregada no cache. Esse aproveitamento de endereços vizinhos é a **localidade espacial**.
>
> Inverter os laços (`for j ... for i ...`) executa exatamente a mesma quantidade de somas e multiplicações de índice, mas muda o padrão de endereçamento: cada passo salta `4 × N` bytes. Se a matriz for grande o bastante para não caber no cache L1, a linha carregada ao ler `A[i][j]` tende a ser expulsa antes que o laço retorne à coluna `j+1`, transformando quase todo acesso em um novo *cache miss*.

*Nota de revisão*: a diferença concreta de latência entre um *hit* no L1 e um *miss* na DRAM depende da microarquitetura alvo e não estava nas anotações; por isso não foi inventado um fator numérico fixo.

---

## Exemplo 2 — Modo 2: Revisão cirúrgica (*ripple-carry* vs. *carry-lookahead*)

### Trecho original (com AI slop)

> O somador em cascata (*ripple-carry adder*) possui uma elegância inegável, mas apresenta um grande desafio quando trabalhamos com palavras grandes. O problema? Cada bit precisa esperar pacientemente o vai-um do bit anterior! Em uma arquitetura moderna de 64 bits, esse atraso se acumula de forma gigantesca. Felizmente, os engenheiros criaram uma solução verdadeiramente brilhante: o *carry-lookahead adder* (CLA). Ele não é apenas um somador mais rápido, mas uma mudança de paradigma que quebra a fila do vai-um.

### Versão revisada (Modo 2)

> O somador em cascata (*ripple-carry adder*) conecta a saída `C_out` de cada somador completo à entrada `C_in` do estágio seguinte. Essa simplicidade estrutural tem um custo linear em atraso: no pior caso (como somar `1111 + 0001`), o vai-um precisa atravessar todos os `n` estágios em série. Com cerca de `2Δ` por estágio entre `C_in` e `C_out`, um somador de 64 bits acumula na ordem de `128Δ` de propagação de vai-um antes de estabilizar o bit mais significativo.
>
> O *carry-lookahead adder* (CLA) reduz essa dependência calculando os vai-uns intermediários a partir das entradas `A` e `B` em lógica paralela, em vez de esperar a propagação sequencial coluna por coluna. O ganho de velocidade troca tempo por área e *fan-in* de portas, razão pela qual implementações de 64 bits costumam organizar o CLA em blocos hierárquicos (como grupos de 4 bits) em vez de construir uma única equação plana.

*O que foi feito*: removidos o elogio vazio (*"elegância inegável"*), a pergunta retórica (*"O problema?"*), o intensificador (*"gigantesca"*), o falso contraste (*"não é apenas... mas uma mudança de paradigma"*) e a linguagem promocional (*"verdadeiramente brilhante"*). Mantido o contraste real entre atraso linear `O(n)` e custo de área/*fan-in* em hardware.

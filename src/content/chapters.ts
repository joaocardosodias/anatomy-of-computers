import type { ComponentType } from "react";
import Sec1_1 from "./ch01/1-1-comunicar-a-distancia.mdx";
import Sec1_2 from "./ch01/1-2-telegrafo-e-morse.mdx";
import Sec1_3 from "./ch01/1-3-arvore-prefixos-e-pausa.mdx";
import Sec1_4 from "./ch01/1-4-braille-e-modos.mdx";
import Sec1_5 from "./ch01/1-5-sinal-codigo-bit-e-byte.mdx";
import Sec1_6 from "./ch01/1-6-deteccao-de-erros-paridade-checksums.mdx";
import Sec2_1 from "./ch02/2-1-romanos-e-abacos.mdx";
import Sec2_2 from "./ch02/2-2-sistema-posicional-e-zero.mdx";
import Sec2_3 from "./ch02/2-3-contagem-bases-e-vai-um.mdx";
import Sec2_4 from "./ch02/2-4-binario-nibbles-e-hex.mdx";
import Sec2_5 from "./ch02/2-5-conversoes-e-limites.mdx";

export interface SubchapterMeta {
  slug: string;
  number: string;
  title: string;
  chapterNumber: string;
  status: "published" | "planned";
  component?: ComponentType<{ components?: Record<string, ComponentType<any>> }>;
}

export interface ChapterGroup {
  number: string;
  title: string;
  part: string;
  subchapters: SubchapterMeta[];
}

export const BOOK_CHAPTERS: ChapterGroup[] = [
  {
    number: "01",
    title: "Códigos, Sinais e Bits",
    part: "Parte I · Códigos & Bits",
    subchapters: [
      {
        slug: "1-1-comunicar-a-distancia",
        number: "1.1",
        title: "Códigos e sinais à distância",
        chapterNumber: "01",
        status: "published",
        component: Sec1_1,
      },
      {
        slug: "1-2-telegrafo-e-morse",
        number: "1.2",
        title: "Telégrafo e código Morse",
        chapterNumber: "01",
        status: "published",
        component: Sec1_2,
      },
      {
        slug: "1-3-arvore-prefixos-e-pausa",
        number: "1.3",
        title: "Árvore binária e prefixos",
        chapterNumber: "01",
        status: "published",
        component: Sec1_3,
      },
      {
        slug: "1-4-braille-e-modos",
        number: "1.4",
        title: "Braille e indicadores de modo",
        chapterNumber: "01",
        status: "published",
        component: Sec1_4,
      },
      {
        slug: "1-5-sinal-codigo-bit-e-byte",
        number: "1.5",
        title: "Sinal, código, bit e byte",
        chapterNumber: "01",
        status: "published",
        component: Sec1_5,
      },
      {
        slug: "1-6-deteccao-de-erros-paridade-checksums",
        number: "1.6",
        title: "Paridade e checksums",
        chapterNumber: "01",
        status: "published",
        component: Sec1_6,
      },
    ],
  },
  {
    number: "02",
    title: "Sistemas Numéricos",
    part: "Parte I · Códigos & Bits",
    subchapters: [
      {
        slug: "2-1-romanos-e-abacos",
        number: "2.1",
        title: "Algarismos romanos e ábacos",
        chapterNumber: "02",
        status: "published",
        component: Sec2_1,
      },
      {
        slug: "2-2-sistema-posicional-e-zero",
        number: "2.2",
        title: "Sistema posicional e zero",
        chapterNumber: "02",
        status: "published",
        component: Sec2_2,
      },
      {
        slug: "2-3-contagem-bases-e-vai-um",
        number: "2.3",
        title: "Bases 10, 8 e 2",
        chapterNumber: "02",
        status: "published",
        component: Sec2_3,
      },
      {
        slug: "2-4-binario-nibbles-e-hex",
        number: "2.4",
        title: "Nibbles e hexadecimal",
        chapterNumber: "02",
        status: "published",
        component: Sec2_4,
      },
      {
        slug: "2-5-conversoes-e-limites",
        number: "2.5",
        title: "Conversões e inteiros sem sinal",
        chapterNumber: "02",
        status: "published",
        component: Sec2_5,
      },
    ],
  },
  {
    number: "03",
    title: "Representação de Dados",
    part: "Parte I · Códigos & Bits",
    subchapters: [
      { slug: "3-1-negativos-e-complemento-de-2", number: "3.1", title: "Sinal-magnitude e complemento de 2", chapterNumber: "03", status: "planned" },
      { slug: "3-2-soma-subtracao-e-overflow", number: "3.2", title: "Aritmética e overflow", chapterNumber: "03", status: "planned" },
      { slug: "3-3-operacoes-bit-a-bit", number: "3.3", title: "Operações bit a bit", chapterNumber: "03", status: "planned" },
      { slug: "3-4-texto-ascii-unicode-utf8", number: "3.4", title: "ASCII, Unicode e UTF-8", chapterNumber: "03", status: "planned" },
      { slug: "3-5-fracoes-ponto-fixo-e-flutuante", number: "3.5", title: "Ponto fixo e ponto flutuante", chapterNumber: "03", status: "planned" },
      { slug: "3-6-ieee-754", number: "3.6", title: "Padrão IEEE 754", chapterNumber: "03", status: "planned" },
      { slug: "3-7-endianness", number: "3.7", title: "Endianness", chapterNumber: "03", status: "planned" },
    ],
  },
  {
    number: "04",
    title: "Eletricidade, Relés e CMOS",
    part: "Parte II · Lógica Digital",
    subchapters: [
      { slug: "4-1-anatomia-de-um-circuito", number: "4.1", title: "Tensão, corrente e resistência", chapterNumber: "04", status: "planned" },
      { slug: "4-2-telegrafo-longa-distancia-e-rele", number: "4.2", title: "Relés eletromecânicos", chapterNumber: "04", status: "planned" },
      { slug: "4-3-transistores-nmos-e-pmos", number: "4.3", title: "Transistores nMOS e pMOS", chapterNumber: "04", status: "planned" },
      { slug: "4-4-portas-not-nand-nor", number: "4.4", title: "Portas NOT, NAND e NOR", chapterNumber: "04", status: "planned" },
      { slug: "4-5-algebra-booleana-and-or-xor", number: "4.5", title: "Álgebra booleana: AND, OR e XOR", chapterNumber: "04", status: "planned" },
    ],
  },
  {
    number: "05",
    title: "Lógica Combinacional",
    part: "Parte II · Lógica Digital",
    subchapters: [
      { slug: "5-1-meio-somador-e-somador-completo", number: "5.1", title: "Meio-somador e somador completo", chapterNumber: "05", status: "planned" },
      { slug: "5-2-somador-cascata-e-subtracao", number: "5.2", title: "Somador em cascata e subtrator", chapterNumber: "05", status: "planned" },
      { slug: "5-3-decodificadores", number: "5.3", title: "Decodificadores", chapterNumber: "05", status: "planned" },
      { slug: "5-4-multiplexadores", number: "5.4", title: "Multiplexadores", chapterNumber: "05", status: "planned" },
      { slug: "5-5-ula-didatica-e-flags", number: "5.5", title: "ULA e flags de condição", chapterNumber: "05", status: "planned" },
    ],
  },
  {
    number: "06",
    title: "Clock, Estado e Memória",
    part: "Parte II · Lógica Digital",
    subchapters: [
      { slug: "6-1-realimentacao-estado-e-clock", number: "6.1", title: "Realimentação e sinal de clock", chapterNumber: "06", status: "planned" },
      { slug: "6-2-latches-sr-e-d", number: "6.2", title: "Latches SR e D", chapterNumber: "06", status: "planned" },
      { slug: "6-3-flip-flops-e-registradores", number: "6.3", title: "Flip-flops e registradores", chapterNumber: "06", status: "planned" },
      { slug: "6-4-temporizacao-propagacao-setup-hold", number: "6.4", title: "Propagação, setup, hold e frequência", chapterNumber: "06", status: "planned" },
      { slug: "6-5-maquinas-de-estados-finitos", number: "6.5", title: "Máquinas de estados finitos", chapterNumber: "06", status: "planned" },
      { slug: "6-6-ram-enderecos-e-palavras", number: "6.6", title: "Organização da RAM", chapterNumber: "06", status: "planned" },
      { slug: "6-7-memoria-volatil-rom-armazenamento-boot", number: "6.7", title: "ROM, memória não volátil e boot", chapterNumber: "06", status: "planned" },
    ],
  },
  {
    number: "07",
    title: "Barramentos e von Neumann",
    part: "Parte III · Organização da CPU",
    subchapters: [
      { slug: "7-1-contencao-e-buffers-tri-state", number: "7.1", title: "Buffers Tri-State", chapterNumber: "07", status: "planned" },
      { slug: "7-2-programa-armazenado", number: "7.2", title: "Programa armazenado", chapterNumber: "07", status: "planned" },
      { slug: "7-3-pc-ir-mar-mdr", number: "7.3", title: "PC, IR, MAR e MDR", chapterNumber: "07", status: "planned" },
      { slug: "7-4-fetch-decode-execute", number: "7.4", title: "Ciclo Fetch–Decode–Execute", chapterNumber: "07", status: "planned" },
    ],
  },
  {
    number: "08",
    title: "ISA e Datapath",
    part: "Parte III · Organização da CPU",
    subchapters: [
      { slug: "8-1-arquitetura-lc3", number: "8.1", title: "Arquitetura LC-3", chapterNumber: "08", status: "planned" },
      { slug: "8-2-formatos-de-instrucao", number: "8.2", title: "Formatos de instrução", chapterNumber: "08", status: "planned" },
      { slug: "8-3-instrucoes-aritmeticas-e-memoria", number: "8.3", title: "Instruções aritméticas e de memória", chapterNumber: "08", status: "planned" },
      { slug: "8-4-enderecamento-e-desvios", number: "8.4", title: "Endereçamento e desvios", chapterNumber: "08", status: "planned" },
      { slug: "8-5-datapath-controle-e-isa", number: "8.5", title: "Datapath e unidade de controle", chapterNumber: "08", status: "planned" },
      { slug: "8-6-camadas-de-transformacao", number: "8.6", title: "Camadas de abstração", chapterNumber: "08", status: "planned" },
    ],
  },
  {
    number: "09",
    title: "Assembly e Montagem",
    part: "Parte IV · Assembly, I/O & C",
    subchapters: [
      { slug: "9-1-codigo-de-maquina-mnemonicos-rotulos", number: "9.1", title: "Mnemônicos e rótulos", chapterNumber: "09", status: "planned" },
      { slug: "9-2-pseudo-instrucoes-e-diretivas", number: "9.2", title: "Pseudo-instruções e diretivas", chapterNumber: "09", status: "planned" },
      { slug: "9-3-montagem-duas-passagens", number: "9.3", title: "Montador em duas passagens", chapterNumber: "09", status: "planned" },
      { slug: "9-4-arquivos-objeto-e-ligacao", number: "9.4", title: "Arquivos objeto e linking", chapterNumber: "09", status: "planned" },
    ],
  },
  {
    number: "10",
    title: "Entrada/Saída, Pilha e Interrupções",
    part: "Parte IV · Assembly, I/O & C",
    subchapters: [
      { slug: "10-1-io-mapeado-em-memoria", number: "10.1", title: "I/O mapeado em memória", chapterNumber: "10", status: "planned" },
      { slug: "10-2-polling-e-interrupcoes", number: "10.2", title: "Polling e interrupções", chapterNumber: "10", status: "planned" },
      { slug: "10-3-dma", number: "10.3", title: "Acesso direto à memória (DMA)", chapterNumber: "10", status: "planned" },
      { slug: "10-4-pilha-sub-rotinas-e-retorno", number: "10.4", title: "Pilha e sub-rotinas", chapterNumber: "10", status: "planned" },
      { slug: "10-5-syscalls-excecoes-trap-kernel", number: "10.5", title: "Syscalls, exceções e modo kernel", chapterNumber: "10", status: "planned" },
    ],
  },
  {
    number: "11",
    title: "De C até a Máquina",
    part: "Parte IV · Assembly, I/O & C",
    subchapters: [
      { slug: "11-1-variaveis-e-expressoes", number: "11.1", title: "Variáveis e expressões", chapterNumber: "11", status: "planned" },
      { slug: "11-2-if-lacos-e-desvios", number: "11.2", title: "Condicionais e laços", chapterNumber: "11", status: "planned" },
      { slug: "11-3-funcoes-stack-frames-e-recursao", number: "11.3", title: "Funções, stack frames e recursão", chapterNumber: "11", status: "planned" },
      { slug: "11-4-arrays-ponteiros-e-enderecos", number: "11.4", title: "Arrays e ponteiros", chapterNumber: "11", status: "planned" },
      { slug: "11-5-memoria-dinamica-e-heap", number: "11.5", title: "Memória dinâmica e heap", chapterNumber: "11", status: "planned" },
    ],
  },
  {
    number: "12",
    title: "Hierarquia de Memória e Caches",
    part: "Parte V · Microarquitetura & GPUs",
    subchapters: [
      { slug: "12-1-hierarquia-latencia-vazao-localidade", number: "12.1", title: "Latência, vazão e localidade", chapterNumber: "12", status: "planned" },
      { slug: "12-2-mapeamento-direto-e-associatividade", number: "12.2", title: "Mapeamento direto e associativo", chapterNumber: "12", status: "planned" },
      { slug: "12-3-substituicao-escrita-icache-dcache", number: "12.3", title: "Substituição, escrita e I/D-cache", chapterNumber: "12", status: "planned" },
      { slug: "12-4-caches-multinivel-e-coerencia", number: "12.4", title: "Caches multinível e coerência", chapterNumber: "12", status: "planned" },
    ],
  },
  {
    number: "13",
    title: "Pipeline e Predição de Desvios",
    part: "Parte V · Microarquitetura & GPUs",
    subchapters: [
      { slug: "13-1-ciclo-unico-e-pipeline", number: "13.1", title: "Ciclo único, caminho crítico e pipeline", chapterNumber: "13", status: "planned" },
      { slug: "13-2-hazards-estruturais-e-dados", number: "13.2", title: "Hazards estruturais e de dados", chapterNumber: "13", status: "planned" },
      { slug: "13-3-forwarding-stalls-e-controle", number: "13.3", title: "Forwarding, stalls e controle", chapterNumber: "13", status: "planned" },
      { slug: "13-4-predicao-de-desvios", number: "13.4", title: "Predição de desvios", chapterNumber: "13", status: "planned" },
    ],
  },
  {
    number: "14",
    title: "Concorrência e GPUs",
    part: "Parte V · Microarquitetura & GPUs",
    subchapters: [
      { slug: "14-1-concorrencia-corrida-sincronizacao", number: "14.1", title: "Condições de corrida e sincronização", chapterNumber: "14", status: "planned" },
      { slug: "14-2-latencia-vazao-e-trabalho", number: "14.2", title: "Latência vs. vazão em CPUs e GPUs", chapterNumber: "14", status: "planned" },
      { slug: "14-3-sms-threads-e-warps", number: "14.3", title: "SMs, threads e warps", chapterNumber: "14", status: "planned" },
      { slug: "14-4-memoria-gpu-coalescing-shared", number: "14.4", title: "Coalescing e shared memory", chapterNumber: "14", status: "planned" },
      { slug: "14-5-intensidade-aritmetica-roofline", number: "14.5", title: "Intensidade aritmética e Roofline", chapterNumber: "14", status: "planned" },
    ],
  },
];

export const ALL_SUBCHAPTERS: SubchapterMeta[] = BOOK_CHAPTERS.flatMap(
  (ch) => ch.subchapters
);

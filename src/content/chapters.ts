import type { ComponentType } from "react";
import Sec1_1 from "./ch01/1-1-comunicar-a-distancia.mdx";
import Sec1_2 from "./ch01/1-2-telegrafo-e-morse.mdx";
import Sec1_3 from "./ch01/1-3-arvore-prefixos-e-pausa.mdx";
import Sec1_4 from "./ch01/1-4-braille-e-modos.mdx";
import Sec1_5 from "./ch01/1-5-sinal-codigo-bit-e-byte.mdx";
import Sec2_1 from "./ch02/2-1-romanos-e-abacos.mdx";
import Sec2_2 from "./ch02/2-2-sistema-posicional-e-zero.mdx";
import Sec2_3 from "./ch02/2-3-contagem-bases-e-vai-um.mdx";
import Sec2_4 from "./ch02/2-4-binario-nibbles-e-hex.mdx";
import Sec2_5 from "./ch02/2-5-conversoes-e-limites.mdx";
import Sec2_6 from "./ch02/2-6-deteccao-de-erros-paridade-checksums.mdx";
import Sec3_1 from "./ch03/3-1-negativos-e-complemento-de-2.mdx";
import Sec3_2 from "./ch03/3-2-aritmetica-extensao-e-overflow.mdx";
import Sec3_3 from "./ch03/3-3-fracoes-ponto-fixo-e-flutuante.mdx";
import Sec3_4 from "./ch03/3-4-ieee-754-precisao-nan-subnormais.mdx";
import Sec3_5 from "./ch03/3-5-texto-ascii-unicode-utf8.mdx";
import Sec4_1 from "./ch04/4-1-algebra-booleana-e-tabelas-verdade.mdx";
import Sec4_2 from "./ch04/4-2-identidades-e-leis-de-de-morgan.mdx";
import Sec4_3 from "./ch04/4-3-da-tabela-verdade-a-expressao.mdx";
import Sec4_4 from "./ch04/4-4-universalidade-nand-e-nor.mdx";
import Sec5_1 from "./ch05/5-1-anatomia-de-um-circuito.mdx";
import Sec5_2 from "./ch05/5-2-telegrafo-longa-distancia-e-rele.mdx";
import Sec5_3 from "./ch05/5-3-transistores-nmos-e-pmos.mdx";
import Sec5_4 from "./ch05/5-4-portas-not-nand-nor-cmos.mdx";
import Sec5_5 from "./ch05/5-5-portas-compostas-e-xor-em-circuitos.mdx";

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
      {
        slug: "2-6-deteccao-de-erros-paridade-checksums",
        number: "2.6",
        title: "Paridade e checksums",
        chapterNumber: "02",
        status: "published",
        component: Sec2_6,
      },
    ],
  },
  {
    number: "03",
    title: "Representação de Dados",
    part: "Parte I · Códigos & Bits",
    subchapters: [
      {
        slug: "3-1-negativos-e-complemento-de-2",
        number: "3.1",
        title: "Sinal-magnitude e complemento de 2",
        chapterNumber: "03",
        status: "published",
        component: Sec3_1,
      },
      {
        slug: "3-2-aritmetica-extensao-e-overflow",
        number: "3.2",
        title: "Aritmética, extensão de sinal e overflow",
        chapterNumber: "03",
        status: "published",
        component: Sec3_2,
      },
      {
        slug: "3-3-fracoes-ponto-fixo-e-flutuante",
        number: "3.3",
        title: "Ponto fixo e ponto flutuante",
        chapterNumber: "03",
        status: "published",
        component: Sec3_3,
      },
      {
        slug: "3-4-ieee-754-precisao-nan-subnormais",
        number: "3.4",
        title: "IEEE 754: precisão, NaN e subnormais",
        chapterNumber: "03",
        status: "published",
        component: Sec3_4,
      },
      {
        slug: "3-5-texto-ascii-unicode-utf8",
        number: "3.5",
        title: "ASCII, Unicode e UTF-8",
        chapterNumber: "03",
        status: "published",
        component: Sec3_5,
      },
    ],
  },
  {
    number: "04",
    title: "Lógica Booleana",
    part: "Parte II · Lógica Digital",
    subchapters: [
      {
        slug: "4-1-algebra-booleana-e-tabelas-verdade",
        number: "4.1",
        title: "Álgebra booleana e tabelas-verdade",
        chapterNumber: "04",
        status: "published",
        component: Sec4_1,
      },
      {
        slug: "4-2-identidades-e-leis-de-de-morgan",
        number: "4.2",
        title: "Identidades e Leis de De Morgan",
        chapterNumber: "04",
        status: "published",
        component: Sec4_2,
      },
      {
        slug: "4-3-da-tabela-verdade-a-expressao",
        number: "4.3",
        title: "Da tabela-verdade à expressão (soma de produtos)",
        chapterNumber: "04",
        status: "published",
        component: Sec4_3,
      },
      {
        slug: "4-4-universalidade-nand-e-nor",
        number: "4.4",
        title: "Universalidade de NAND e NOR",
        chapterNumber: "04",
        status: "published",
        component: Sec4_4,
      },
    ],
  },
  {
    number: "05",
    title: "Eletricidade, Relés e CMOS",
    part: "Parte II · Lógica Digital",
    subchapters: [
      {
        slug: "5-1-anatomia-de-um-circuito",
        number: "5.1",
        title: "Tensão, corrente e resistência",
        chapterNumber: "05",
        status: "published",
        component: Sec5_1,
      },
      {
        slug: "5-2-telegrafo-longa-distancia-e-rele",
        number: "5.2",
        title: "Relés eletromecânicos",
        chapterNumber: "05",
        status: "published",
        component: Sec5_2,
      },
      {
        slug: "5-3-transistores-nmos-e-pmos",
        number: "5.3",
        title: "Transistores nMOS e pMOS",
        chapterNumber: "05",
        status: "published",
        component: Sec5_3,
      },
      {
        slug: "5-4-portas-not-nand-nor-cmos",
        number: "5.4",
        title: "Portas NOT, NAND e NOR em CMOS",
        chapterNumber: "05",
        status: "published",
        component: Sec5_4,
      },
      {
        slug: "5-5-portas-compostas-e-xor-em-circuitos",
        number: "5.5",
        title: "Portas compostas e XOR em circuitos",
        chapterNumber: "05",
        status: "published",
        component: Sec5_5,
      },
    ],
  },
  {
    number: "06",
    title: "Lógica Combinacional",
    part: "Parte II · Lógica Digital",
    subchapters: [
      { slug: "6-1-minimizacao-e-mapas-de-karnaugh", number: "6.1", title: "Minimização e mapas de Karnaugh", chapterNumber: "06", status: "planned" },
      { slug: "6-2-meio-somador-e-somador-completo", number: "6.2", title: "Meio-somador e somador completo", chapterNumber: "06", status: "planned" },
      { slug: "6-3-somador-cascata-e-subtrator", number: "6.3", title: "Somador em cascata e subtrator", chapterNumber: "06", status: "planned" },
      { slug: "6-4-carry-lookahead-multiplicador-shifter", number: "6.4", title: "Carry-lookahead, multiplicador e shifter", chapterNumber: "06", status: "planned" },
      { slug: "6-5-decodificadores", number: "6.5", title: "Decodificadores", chapterNumber: "06", status: "planned" },
      { slug: "6-6-multiplexadores", number: "6.6", title: "Multiplexadores", chapterNumber: "06", status: "planned" },
      { slug: "6-7-alu-operacoes-bit-a-bit-flags", number: "6.7", title: "ALU, operações bit a bit e flags", chapterNumber: "06", status: "planned" },
    ],
  },
  {
    number: "07",
    title: "Clock, Estado e Memória",
    part: "Parte II · Lógica Digital",
    subchapters: [
      { slug: "7-1-realimentacao-estado-e-clock", number: "7.1", title: "Realimentação e sinal de clock", chapterNumber: "07", status: "planned" },
      { slug: "7-2-latches-sr-e-d", number: "7.2", title: "Latches SR e D", chapterNumber: "07", status: "planned" },
      { slug: "7-3-flip-flops-registradores-contadores", number: "7.3", title: "Flip-flops, registradores e contadores", chapterNumber: "07", status: "planned" },
      { slug: "7-4-propagacao-setup-hold-metaestabilidade", number: "7.4", title: "Propagação, setup, hold e metaestabilidade", chapterNumber: "07", status: "planned" },
      { slug: "7-5-maquinas-de-estados-finitos", number: "7.5", title: "Máquinas de estados finitos", chapterNumber: "07", status: "planned" },
      { slug: "7-6-sram-dram-refresh", number: "7.6", title: "SRAM vs. DRAM e refresh", chapterNumber: "07", status: "planned" },
      { slug: "7-7-organizacao-da-ram-e-endianness", number: "7.7", title: "Organização da RAM e endianness", chapterNumber: "07", status: "planned" },
      { slug: "7-8-rom-memoria-nao-volatil-boot", number: "7.8", title: "ROM, memória não volátil e boot", chapterNumber: "07", status: "planned" },
    ],
  },
  {
    number: "08",
    title: "Barramentos e von Neumann",
    part: "Parte III · Organização da CPU",
    subchapters: [
      { slug: "8-1-contencao-e-buffers-tri-state", number: "8.1", title: "Buffers Tri-State", chapterNumber: "08", status: "planned" },
      { slug: "8-2-programa-armazenado", number: "8.2", title: "Programa armazenado", chapterNumber: "08", status: "planned" },
      { slug: "8-3-pc-ir-mar-mdr", number: "8.3", title: "PC, IR, MAR e MDR", chapterNumber: "08", status: "planned" },
      { slug: "8-4-fetch-decode-execute", number: "8.4", title: "Ciclo Fetch–Decode–Execute", chapterNumber: "08", status: "planned" },
    ],
  },
  {
    number: "09",
    title: "ISA e Datapath",
    part: "Parte III · Organização da CPU",
    subchapters: [
      { slug: "9-1-arquitetura-lc3", number: "9.1", title: "Arquitetura LC-3", chapterNumber: "09", status: "planned" },
      { slug: "9-2-formatos-de-instrucao", number: "9.2", title: "Formatos de instrução", chapterNumber: "09", status: "planned" },
      { slug: "9-3-instrucoes-aritmeticas-e-memoria", number: "9.3", title: "Instruções aritméticas e de memória", chapterNumber: "09", status: "planned" },
      { slug: "9-4-enderecamento-e-desvios", number: "9.4", title: "Endereçamento e desvios", chapterNumber: "09", status: "planned" },
      { slug: "9-5-datapath-controle-cablado-microprogramado", number: "9.5", title: "Datapath, controle cablado e microprogramado", chapterNumber: "09", status: "planned" },
      { slug: "9-6-risc-cisc-transicao-16-64-bits", number: "9.6", title: "RISC, CISC e transição de 16 para 64 bits", chapterNumber: "09", status: "planned" },
      { slug: "9-7-camadas-de-abstracao", number: "9.7", title: "Camadas de abstração", chapterNumber: "09", status: "planned" },
    ],
  },
  {
    number: "10",
    title: "Assembly e Montagem",
    part: "Parte IV · Assembly, I/O & C",
    subchapters: [
      { slug: "10-1-codigo-de-maquina-mnemonicos-rotulos", number: "10.1", title: "Mnemônicos e rótulos", chapterNumber: "10", status: "planned" },
      { slug: "10-2-pseudo-instrucoes-e-diretivas", number: "10.2", title: "Pseudo-instruções e diretivas", chapterNumber: "10", status: "planned" },
      { slug: "10-3-pilha-e-sub-rotinas", number: "10.3", title: "Pilha e sub-rotinas", chapterNumber: "10", status: "planned" },
      { slug: "10-4-montagem-duas-passagens", number: "10.4", title: "Montador em duas passagens", chapterNumber: "10", status: "planned" },
      { slug: "10-5-arquivos-objeto-e-linking-estatico", number: "10.5", title: "Arquivos objeto e linking estático", chapterNumber: "10", status: "planned" },
    ],
  },
  {
    number: "11",
    title: "Entrada/Saída e Interrupções",
    part: "Parte IV · Assembly, I/O & C",
    subchapters: [
      { slug: "11-1-io-mapeado-em-memoria", number: "11.1", title: "I/O mapeado em memória", chapterNumber: "11", status: "planned" },
      { slug: "11-2-polling-vetores-prioridades-interrupcao", number: "11.2", title: "Polling, vetores e prioridades de interrupção", chapterNumber: "11", status: "planned" },
      { slug: "11-3-dma", number: "11.3", title: "Acesso direto à memória (DMA)", chapterNumber: "11", status: "planned" },
      { slug: "11-4-syscalls-excecoes-trap-kernel", number: "11.4", title: "Syscalls, exceções e modo kernel", chapterNumber: "11", status: "planned" },
      { slug: "11-5-timer-interrupt-troca-contexto", number: "11.5", title: "Timer interrupt e troca de contexto", chapterNumber: "11", status: "planned" },
    ],
  },
  {
    number: "12",
    title: "De C até a Máquina",
    part: "Parte IV · Assembly, I/O & C",
    subchapters: [
      { slug: "12-1-variaveis-e-expressoes", number: "12.1", title: "Variáveis e expressões", chapterNumber: "12", status: "planned" },
      { slug: "12-2-if-lacos-e-desvios", number: "12.2", title: "Condicionais e laços", chapterNumber: "12", status: "planned" },
      { slug: "12-3-funcoes-abi-stack-frames", number: "12.3", title: "Funções, ABI e stack frames", chapterNumber: "12", status: "planned" },
      { slug: "12-4-arrays-ponteiros-alinhamento-padding", number: "12.4", title: "Arrays, ponteiros, alinhamento e padding", chapterNumber: "12", status: "planned" },
      { slug: "12-5-memoria-dinamica-e-heap", number: "12.5", title: "Memória dinâmica e heap", chapterNumber: "12", status: "planned" },
      { slug: "12-6-linking-dinamico-loader-mapa-processo", number: "12.6", title: "Linking dinâmico, loader e mapa do processo", chapterNumber: "12", status: "planned" },
    ],
  },
  {
    number: "13",
    title: "Hierarquia de Memória e Caches",
    part: "Parte V · Memória Virtual, Microarquitetura & GPUs",
    subchapters: [
      { slug: "13-1-latencia-vazao-dram-row-buffer-3cs", number: "13.1", title: "Latência, vazão, DRAM row buffer e 3Cs", chapterNumber: "13", status: "planned" },
      { slug: "13-2-mapeamento-direto-e-associatividade", number: "13.2", title: "Mapeamento direto e associativo", chapterNumber: "13", status: "planned" },
      { slug: "13-3-substituicao-escrita-prefetch-icache-dcache", number: "13.3", title: "Substituição, escrita, prefetch e I/D-cache", chapterNumber: "13", status: "planned" },
      { slug: "13-4-caches-multinivel-coerencia-false-sharing", number: "13.4", title: "Caches multinível, coerência e false sharing", chapterNumber: "13", status: "planned" },
    ],
  },
  {
    number: "14",
    title: "Memória Virtual e Paginação",
    part: "Parte V · Memória Virtual, Microarquitetura & GPUs",
    subchapters: [
      { slug: "14-1-enderecos-virtuais-fisicos-isolamento", number: "14.1", title: "Endereços virtuais, físicos e isolamento", chapterNumber: "14", status: "planned" },
      { slug: "14-2-tabelas-paginas-multinivel-page-faults", number: "14.2", title: "Tabelas de páginas multinível e page faults", chapterNumber: "14", status: "planned" },
      { slug: "14-3-tlb-e-traducao-rapida", number: "14.3", title: "TLB e tradução rápida", chapterNumber: "14", status: "planned" },
      { slug: "14-4-interacao-memoria-virtual-caches", number: "14.4", title: "Interação entre memória virtual e caches", chapterNumber: "14", status: "planned" },
    ],
  },
  {
    number: "15",
    title: "Pipeline e Predição de Desvios",
    part: "Parte V · Memória Virtual, Microarquitetura & GPUs",
    subchapters: [
      { slug: "15-1-ciclo-unico-caminho-critico-pipeline", number: "15.1", title: "Ciclo único, caminho crítico e pipeline", chapterNumber: "15", status: "planned" },
      { slug: "15-2-hazards-estruturais-e-dados", number: "15.2", title: "Hazards estruturais e de dados", chapterNumber: "15", status: "planned" },
      { slug: "15-3-forwarding-stalls-hazards-controle", number: "15.3", title: "Forwarding, stalls e hazards de controle", chapterNumber: "15", status: "planned" },
      { slug: "15-4-preditores-desvios-btb-ras", number: "15.4", title: "Preditores de desvios, BTB e RAS", chapterNumber: "15", status: "planned" },
      { slug: "15-5-potencia-dinamica-escala-dennard", number: "15.5", title: "Potência dinâmica e fim da escala de Dennard", chapterNumber: "15", status: "planned" },
    ],
  },
  {
    number: "16",
    title: "Execução Fora de Ordem e SIMD",
    part: "Parte V · Memória Virtual, Microarquitetura & GPUs",
    subchapters: [
      { slug: "16-1-emissao-superescalar-e-ilp", number: "16.1", title: "Emissão superescalar e ILP", chapterNumber: "16", status: "planned" },
      { slug: "16-2-renomeacao-registradores-tomasulo", number: "16.2", title: "Renomeação de registradores e Tomasulo", chapterNumber: "16", status: "planned" },
      { slug: "16-3-reorder-buffer-execucao-especulativa", number: "16.3", title: "Reorder Buffer e execução especulativa", chapterNumber: "16", status: "planned" },
      { slug: "16-4-paralelismo-dados-simd-vetorizacao", number: "16.4", title: "Paralelismo de dados: SIMD e vetorização", chapterNumber: "16", status: "planned" },
    ],
  },
  {
    number: "17",
    title: "Concorrência e GPUs",
    part: "Parte V · Memória Virtual, Microarquitetura & GPUs",
    subchapters: [
      { slug: "17-1-consistencia-memoria-sincronizacao", number: "17.1", title: "Consistência de memória e sincronização", chapterNumber: "17", status: "planned" },
      { slug: "17-2-condicoes-corrida-atomicas-fences", number: "17.2", title: "Condições de corrida, atômicas e fences", chapterNumber: "17", status: "planned" },
      { slug: "17-3-latencia-vazao-cpus-gpus", number: "17.3", title: "Latência vs. vazão em CPUs e GPUs", chapterNumber: "17", status: "planned" },
      { slug: "17-4-sms-threads-warps-divergencia-simt", number: "17.4", title: "SMs, threads, warps e divergência SIMT", chapterNumber: "17", status: "planned" },
      { slug: "17-5-coalescing-shared-memory-bank-conflicts", number: "17.5", title: "Coalescing, shared memory e bank conflicts", chapterNumber: "17", status: "planned" },
      { slug: "17-6-intensidade-aritmetica-roofline-tensor-cores", number: "17.6", title: "Intensidade aritmética, Roofline e Tensor Cores", chapterNumber: "17", status: "planned" },
    ],
  },
];

export const ALL_SUBCHAPTERS: SubchapterMeta[] = BOOK_CHAPTERS.flatMap(
  (ch) => ch.subchapters
);

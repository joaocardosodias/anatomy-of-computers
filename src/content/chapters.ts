import type { ComponentType } from "react";
import Chapter01 from "./01-codigos-sinais-e-bit.mdx";

export interface ChapterMeta {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  part: string;
  sources?: string;
  status: "published" | "planned";
  component?: ComponentType<{ components?: Record<string, ComponentType<any>> }>;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    slug: "01-codigos-sinais-e-bit",
    number: "01",
    title: "Códigos, Sinais e o Nascimento do Bit",
    subtitle: "Da lanterna e do código Morse ao Braille (6 bits), código de escape e byte.",
    part: "Parte I · Códigos & Bits",
    sources: "Code caps. 1–3, 9",
    status: "published",
    component: Chapter01,
  },
  {
    slug: "02-sistemas-numericos",
    number: "02",
    title: "Sistemas Numéricos: Decimal, Binário, Octal e Hex",
    subtitle: "Algarismos romanos vs. sistema posicional, zero, base 2, nibbles e base 16.",
    part: "Parte I · Códigos & Bits",
    sources: "Code caps. 7–9",
    status: "planned",
  },
  {
    slug: "03-dados-negativos-texto-e-ponto-flutuante",
    number: "03",
    title: "Dados em Bits: Negativos, Texto e Ponto Flutuante",
    subtitle: "Complemento de 2, overflow, ASCII/Unicode, IEEE 754 e leitura por contexto.",
    part: "Parte I · Códigos & Bits",
    sources: "Patt & Patel cap. 2 · Code cap. 25",
    status: "planned",
  },
  {
    slug: "04-eletricidade-reles-e-transistores-cmos",
    number: "04",
    title: "Eletricidade, Relés e Transistores CMOS",
    subtitle: "Do circuito elétrico e relé aos transistores nMOS/pMOS e portas lógicas no silício.",
    part: "Parte II · Lógica Digital",
    sources: "Code caps. 5–7, 11 · Patt & Patel cap. 3.1–3.2",
    status: "planned",
  },
  {
    slug: "05-logica-combinacional-somadores-mux-ula",
    number: "05",
    title: "Lógica Combinacional: Somadores, Mux e ULA",
    subtitle: "Meio-somador, somador completo, decodificadores, multiplexadores e uma ULA básica.",
    part: "Parte II · Lógica Digital",
    sources: "Code caps. 14–16 · Patt & Patel cap. 3.3",
    status: "planned",
  },
  {
    slug: "06-clock-realimentacao-flip-flops-e-memoria",
    number: "06",
    title: "Clock, Realimentação, Flip-Flops e Memória",
    subtitle: "Osciladores, latches SR/D, flip-flops, registradores, matrizes de RAM e FSMs.",
    part: "Parte II · Lógica Digital",
    sources: "Code caps. 17–19 · Patt & Patel cap. 3.4–3.6",
    status: "planned",
  },
  {
    slug: "07-tri-state-e-von-neumann",
    number: "07",
    title: "Buffers Tri-State & Arquitetura de von Neumann",
    subtitle: "Barramento compartilhado, alta impedância (Hi-Z), MAR/MDR/PC/IR e ciclo Fetch–Decode–Execute.",
    part: "Parte III · Organização da CPU",
    sources: "Code caps. 20–21 · Patt & Patel cap. 4",
    status: "planned",
  },
  {
    slug: "08-isa-e-datapath",
    number: "08",
    title: "Conjunto de Instruções (ISA) e Datapath",
    subtitle: "Instruções em binário, datapath completo (LC-3), desvios e modos de endereçamento.",
    part: "Parte III · Organização da CPU",
    sources: "Code caps. 22–23 · Patt & Patel cap. 5",
    status: "planned",
  },
  {
    slug: "09-assembly-e-montagem",
    number: "09",
    title: "Assembly e o Processo de Montagem",
    subtitle: "Mnemônicos, rótulos, tabela de símbolos, montador em duas passagens e linking.",
    part: "Parte IV · Assembly, I/O & C",
    sources: "Code cap. 24 · Patt & Patel caps. 6–7",
    status: "planned",
  },
  {
    slug: "10-entrada-saida-pilha-e-interrupcoes",
    number: "10",
    title: "Entrada/Saída, Pilha e Interrupções",
    subtitle: "I/O mapeado em memória, polling vs. interrupções, sub-rotinas com pilha e rotinas TRAP.",
    part: "Parte IV · Assembly, I/O & C",
    sources: "Code cap. 26 · Patt & Patel caps. 8–10",
    status: "planned",
  },
  {
    slug: "11-de-c-ate-a-maquina",
    number: "11",
    title: "De C até a Máquina: Stack Frames e Ponteiros",
    subtitle: "Como funções, variáveis locais (activation records), ponteiros e arrays viram instruções na RAM.",
    part: "Parte IV · Assembly, I/O & C",
    sources: "Code cap. 27 · Patt & Patel caps. 11–19",
    status: "planned",
  },
  {
    slug: "12-pipeline-e-branch-prediction",
    number: "12",
    title: "Pipeline, Hazards & Branch Prediction",
    subtitle: "Por que sobrepor instruções acelera a CPU — e o custo de um desvio errado.",
    part: "Parte V · Microarquitetura & GPUs",
    status: "planned",
  },
  {
    slug: "13-hierarquia-de-caches",
    number: "13",
    title: "Hierarquia de Memória & Caches L1–L3",
    subtitle: "Localidade espacial, temporal e o combate ao gargalo de von Neumann.",
    part: "Parte V · Microarquitetura & GPUs",
    status: "planned",
  },
  {
    slug: "14-gpus-e-programacao-paralela",
    number: "14",
    title: "Arquitetura de GPUs & Programação Paralela",
    subtitle: "SMs, warps, coalescing de memória, shared memory e modelo Roofline.",
    part: "Parte V · Microarquitetura & GPUs",
    status: "planned",
  },
];

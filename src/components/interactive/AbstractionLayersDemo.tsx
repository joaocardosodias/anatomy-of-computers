import React, { useEffect, useState } from "react";
import {
  MidArrow,
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";

type Domain = "SOFTWARE" | "FRONTEIRA ISA" | "HARDWARE";

interface LayerDef {
  id: string;
  index: number;
  name: string;
  shortTag: string;
  domain: Domain;
  exampleSummary: string;
  translatorTitle: string;
  translatorLines: [string, string?];
  abstractsText: string;
  translatesText: string;
}

const LAYERS: LayerDef[] = [
  {
    id: "problema",
    index: 0,
    name: "Problema",
    shortTag: "01",
    domain: "SOFTWARE",
    exampleSummary: "Somar dois inteiros e guardar o resultado.",
    translatorTitle: "Análise e formulação algorítmica",
    translatorLines: [
      "Converte a intenção em passos finitos,",
      "ordenados e sem ambiguidade.",
    ],
    abstractsText:
      "Descarta detalhes de memória, linguagem e circuitos elétricos, isolando apenas a especificação da tarefa.",
    translatesText:
      "É formalizado em um algoritmo com entradas, operação e saída bem definidas.",
  },
  {
    id: "algoritmo",
    index: 1,
    name: "Algoritmo",
    shortTag: "02",
    domain: "SOFTWARE",
    exampleSummary: "ler a <- 5; ler b <- 3; c <- a + b; gravar c",
    translatorTitle: "Implementação em linguagem de programação",
    translatorLines: [
      "Traduz os passos abstratos para sintaxe,",
      "tipos e variáveis de uma linguagem formal.",
    ],
    abstractsText:
      "Independe da sintaxe de uma linguagem específica ou da arquitetura do processador alvo.",
    translatesText:
      "Um programador codifica cada passo em uma linguagem de alto nível como C.",
  },
  {
    id: "linguagem",
    index: 2,
    name: "Linguagem (C)",
    shortTag: "03",
    domain: "SOFTWARE",
    exampleSummary: "int a = 5, b = 3; int c = a + b;",
    translatorTitle: "Compilador (ex.: gcc / clang)",
    translatorLines: [
      "Aloca variáveis em registradores e emite",
      "instruções da ISA alvo (ex.: LC-3).",
    ],
    abstractsText:
      "Esconde registradores físicos, modos de endereçamento e codificação binária das instruções.",
    translatesText:
      "O compilador traduz o código-fonte para instruções Assembly/binárias compatíveis com a ISA.",
  },
  {
    id: "isa",
    index: 3,
    name: "ISA (LC-3 / Assembly)",
    shortTag: "04",
    domain: "FRONTEIRA ISA",
    exampleSummary: "ADD R0, R0, R1 -> 0001 000 000 0 00 001 (0x1001)",
    translatorTitle: "Implementação de hardware (microarquitetura)",
    translatorLines: [
      "O montador gera 0x1001; a unidade de controle",
      "decodifica opcode e operandos na CPU.",
    ],
    abstractsText:
      "Define o contrato do que o processador executa (opcodes, registradores e memória), ocultando como o circuito é construído.",
    translatesText:
      "É a fronteira software/hardware: o montador converte o mnemônico em bits executados pela microarquitetura.",
  },
  {
    id: "microarquitetura",
    index: 4,
    name: "Microarquitetura",
    shortTag: "05",
    domain: "HARDWARE",
    exampleSummary:
      "R0 (5) e R1 (3) entram na ALU; ALU=ADD gera 8 no barramento de volta a R0.",
    translatorTitle: "Síntese em lógica digital (portas e flip-flops)",
    translatorLines: [
      "Cada bloco (ALU, registradores, multiplexadores)",
      "é construído com redes combinacionais e sequenciais.",
    ],
    abstractsText:
      "Trata barramentos, registradores e ALU como blocos funcionais sem expor portas lógicas individuais.",
    translatesText:
      "Cada operação da ALU é implementada por circuitos digitais com portas XOR, AND e OR.",
  },
  {
    id: "logica",
    index: 5,
    name: "Lógica Digital",
    shortTag: "06",
    domain: "HARDWARE",
    exampleSummary:
      "Somadores completos XOR/AND/OR: 0101 + 0011 = 1000 com propagação de carry.",
    translatorTitle: "Implementação física com transistores CMOS",
    translatorLines: [
      "Cada porta lógica corresponde a pares",
      "complementares de transistores nMOS e pMOS.",
    ],
    abstractsText:
      "Opera sobre níveis lógicos discretos 0 e 1, ignorando curvas contínuas de tensão e corrente.",
    translatesText:
      "As portas booleanas são realizadas fisicamente por chaves CMOS ligadas entre Vdd e 0 V.",
  },
  {
    id: "dispositivos",
    index: 6,
    name: "Dispositivos (CMOS)",
    shortTag: "07",
    domain: "HARDWARE",
    exampleSummary:
      "Tensões 0 V = 0 e Vdd = 1 chaveando transistores nMOS e pMOS no silício.",
    translatorTitle: "Base física · limite da pilha",
    translatorLines: [
      "Física de semicondutores (dopagem e campo elétrico)",
      "sustenta os estados binários usados acima.",
    ],
    abstractsText:
      "É o nível físico analisado neste mapa: separa tensão elétrica do modelo algébrico das portas.",
    translatesText:
      "Abaixo desta camada restam apenas física do estado sólido, fabricação litográfica e termodinâmica.",
  },
];

// Geometria vertical da pilha à esquerda (viewBox 760 x 388)
const BOX_X = 28;
const BOX_W = 268;
const BOX_RIGHT = BOX_X + BOX_W; // 296
const BOX_CX = BOX_X + BOX_W / 2; // 162
const BOX_H = 36;

// Espaçamento maior acima e abaixo da ISA (camada 3) para rotular SOFTWARE ↑ / HARDWARE ↓
const BOX_Y: number[] = [20, 69, 118, 176, 234, 283, 332];
const BOX_CY: number[] = BOX_Y.map((y) => y + BOX_H / 2);

// Painel inspetor à direita
const PANEL_X = 344;
const PANEL_Y = 20;
const PANEL_W = 388;
const PANEL_H = 348;

// Área interna do diagrama/código dentro do inspetor
const STAGE_X = 364;
const STAGE_Y = 112;
const STAGE_W = 348;
const STAGE_H = 160;

function LayerExampleGraphic({
  layerIdx,
  idPrefix,
}: {
  layerIdx: number;
  idPrefix: string;
}) {
  switch (layerIdx) {
    case 0:
      return (
        <g>
          <text
            x={STAGE_X + 16}
            y={STAGE_Y + 34}
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="14.5"
            fill="var(--ink)"
          >
            “Somar dois inteiros e guardar
          </text>
          <text
            x={STAGE_X + 16}
            y={STAGE_Y + 54}
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="14.5"
            fill="var(--ink)"
          >
            o resultado.”
          </text>
          <line
            x1={STAGE_X + 16}
            y1={STAGE_Y + 72}
            x2={STAGE_X + STAGE_W - 16}
            y2={STAGE_Y + 72}
            stroke="var(--rule)"
            strokeWidth="1"
          />
          <text
            x={STAGE_X + 16}
            y={STAGE_Y + 96}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.8"
            fill="var(--accent)"
          >
            entrada
          </text>
          <text
            x={STAGE_X + 78}
            y={STAGE_Y + 96}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fill="var(--ink)"
          >
            dois números inteiros (5 e 3)
          </text>
          <text
            x={STAGE_X + 16}
            y={STAGE_Y + 118}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.8"
            fill="var(--accent)"
          >
            ação
          </text>
          <text
            x={STAGE_X + 78}
            y={STAGE_Y + 118}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fill="var(--ink)"
          >
            calcular a soma aritmética
          </text>
          <text
            x={STAGE_X + 16}
            y={STAGE_Y + 140}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.8"
            fill="var(--accent)"
          >
            saída
          </text>
          <text
            x={STAGE_X + 78}
            y={STAGE_Y + 140}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fill="var(--ink)"
          >
            armazenar o resultado (8)
          </text>
        </g>
      );

    case 1: {
      const steps = [
        { num: "01", code: "ler a <- 5", note: "primeiro operando" },
        { num: "02", code: "ler b <- 3", note: "segundo operando" },
        { num: "03", code: "c <- a + b", note: "soma = 8", accent: true },
        { num: "04", code: "gravar c", note: "salva o resultado" },
      ];
      return (
        <g>
          {steps.map((s, i) => {
            const ry = STAGE_Y + 28 + i * 27;
            return (
              <g key={s.num}>
                {s.accent && (
                  <rect
                    x={STAGE_X + 12}
                    y={ry - 14}
                    width={STAGE_W - 24}
                    height="22"
                    fill="var(--accent-wash)"
                    stroke="var(--accent)"
                    strokeWidth="0.9"
                  />
                )}
                <text
                  x={STAGE_X + 20}
                  y={ry}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.4"
                  fill="var(--ink-muted)"
                >
                  {s.num}
                </text>
                <text
                  x={STAGE_X + 46}
                  y={ry}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="11"
                  fontWeight={s.accent ? "500" : "400"}
                  fill={s.accent ? "var(--accent-deep)" : "var(--ink)"}
                >
                  {s.code}
                </text>
                <text
                  x={STAGE_X + STAGE_W - 20}
                  y={ry}
                  textAnchor="end"
                  fontFamily="Newsreader, Georgia, serif"
                  fontStyle="italic"
                  fontSize="10.2"
                  fill="var(--ink-muted)"
                >
                  {s.note}
                </text>
              </g>
            );
          })}
          <line
            x1={STAGE_X + 16}
            y1={STAGE_Y + 128}
            x2={STAGE_X + STAGE_W - 16}
            y2={STAGE_Y + 128}
            stroke="var(--rule)"
            strokeWidth="1"
          />
          <text
            x={STAGE_X + 16}
            y={STAGE_Y + 146}
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="10.8"
            fill="var(--ink-muted)"
          >
            Sequência lógica independente de linguagem e de hardware.
          </text>
        </g>
      );
    }

    case 2:
      return (
        <g>
          <text
            x={STAGE_X + 18}
            y={STAGE_Y + 34}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11.2"
            fill="var(--ink)"
          >
            <tspan fill="var(--accent)" fontWeight="500">
              int
            </tspan>{" "}
            a = 5, b = 3;
          </text>
          <text
            x={STAGE_X + 18}
            y={STAGE_Y + 56}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11.2"
            fill="var(--ink)"
          >
            <tspan fill="var(--accent)" fontWeight="500">
              int
            </tspan>{" "}
            c = a + b;
          </text>
          <text
            x={STAGE_X + 18}
            y={STAGE_Y + 76}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.2"
            fill="var(--ink-muted)"
          >
            /* c recebe 8 em tempo de execução */
          </text>

          <line
            x1={STAGE_X + 16}
            y1={STAGE_Y + 92}
            x2={STAGE_X + STAGE_W - 16}
            y2={STAGE_Y + 92}
            stroke="var(--rule)"
            strokeWidth="1"
          />

          {[
            { name: "a", val: "5", x: STAGE_X + 26, hi: false },
            { name: "b", val: "3", x: STAGE_X + 132, hi: false },
            { name: "c", val: "8", x: STAGE_X + 238, hi: true },
          ].map((v) => (
            <g key={v.name}>
              <rect
                x={v.x}
                y={STAGE_Y + 106}
                width="84"
                height="36"
                fill={v.hi ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                stroke={v.hi ? "var(--accent)" : "var(--ink)"}
                strokeWidth={v.hi ? "1.3" : "1"}
              />
              {v.hi && (
                <rect
                  x={v.x + 4}
                  y={STAGE_Y + 110}
                  width="76"
                  height="28"
                  fill="var(--paper)"
                />
              )}
              <text
                x={v.x + 42}
                y={STAGE_Y + 122}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8.5"
                fill={v.hi ? "var(--accent)" : "var(--ink-muted)"}
              >
                var {v.name}
              </text>
              <text
                x={v.x + 42}
                y={STAGE_Y + 136}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11.5"
                fontWeight="500"
                fill={v.hi ? "var(--accent-deep)" : "var(--ink)"}
              >
                {v.val}
              </text>
            </g>
          ))}
        </g>
      );

    case 3: {
      const fields = [
        { bits: "0001", label: "op=ADD", x: STAGE_X + 17, w: 72, hi: true },
        { bits: "000", label: "DR=R0", x: STAGE_X + 94, w: 54, hi: false },
        { bits: "000", label: "SR1=R0", x: STAGE_X + 153, w: 54, hi: false },
        { bits: "0", label: "reg", x: STAGE_X + 212, w: 22, hi: false },
        { bits: "00", label: "00", x: STAGE_X + 239, w: 36, hi: false },
        { bits: "001", label: "SR2=R1", x: STAGE_X + 280, w: 54, hi: false },
      ];
      return (
        <g>
          <text
            x={STAGE_X + 17}
            y={STAGE_Y + 30}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="12.5"
            fontWeight="500"
            fill="var(--accent-deep)"
          >
            ADD R0, R0, R1
          </text>
          <text
            x={STAGE_X + STAGE_W - 14}
            y={STAGE_Y + 30}
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fill="var(--ink-muted)"
          >
            LC-3 · 16 bits
          </text>

          <line
            x1={STAGE_X + 17}
            y1={STAGE_Y + 42}
            x2={STAGE_X + STAGE_W - 14}
            y2={STAGE_Y + 42}
            stroke="var(--rule)"
            strokeWidth="1"
          />

          <text
            x={STAGE_X + 17}
            y={STAGE_Y + 58}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.6"
            fill="var(--ink-muted)"
          >
            15..12
          </text>
          <text
            x={STAGE_X + 334}
            y={STAGE_Y + 58}
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.6"
            fill="var(--ink-muted)"
          >
            2..0
          </text>

          {fields.map((f) => (
            <g key={f.label}>
              <rect
                x={f.x}
                y={STAGE_Y + 64}
                width={f.w}
                height="34"
                fill={f.hi ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                stroke={f.hi ? "var(--accent)" : "var(--ink)"}
                strokeWidth={f.hi ? "1.3" : "1"}
              />
              {f.hi && (
                <rect
                  x={f.x + 3}
                  y={STAGE_Y + 68}
                  width={f.w - 6}
                  height="26"
                  fill="var(--paper)"
                />
              )}
              <text
                x={f.x + f.w / 2}
                y={STAGE_Y + 85}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="10.2"
                fontWeight="500"
                fill={f.hi ? "var(--accent-deep)" : "var(--ink)"}
              >
                {f.bits}
              </text>
              <text
                x={f.x + f.w / 2}
                y={STAGE_Y + 112}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="7.8"
                fill={f.hi ? "var(--accent)" : "var(--ink-muted)"}
              >
                {f.label}
              </text>
            </g>
          ))}

          <line
            x1={STAGE_X + 17}
            y1={STAGE_Y + 126}
            x2={STAGE_X + STAGE_W - 14}
            y2={STAGE_Y + 126}
            stroke="var(--rule)"
            strokeWidth="1"
          />
          <text
            x={STAGE_X + 17}
            y={STAGE_Y + 145}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.4"
            fill="var(--ink)"
          >
            0001 000 000 0 00 001{" "}
            <tspan fill="var(--accent)" fontWeight="500">
              (0x1001)
            </tspan>
          </text>
        </g>
      );
    }

    case 4:
      return (
        <g>
          {/* Controle ALU=ADD */}
          <text
            x={STAGE_X + 176}
            y={STAGE_Y + 20}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            fontWeight="500"
            fill="var(--accent)"
          >
            ALU=ADD
          </text>
          <line
            x1={STAGE_X + 176}
            y1={STAGE_Y + 24}
            x2={STAGE_X + 176}
            y2={STAGE_Y + 38}
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />

          {/* R0 e R1 */}
          <rect
            x={STAGE_X + 20}
            y={STAGE_Y + 34}
            width="74"
            height="28"
            fill={`url(#${idPrefix}-red-hatch)`}
            stroke="var(--accent)"
            strokeWidth="1.3"
          />
          <rect
            x={STAGE_X + 24}
            y={STAGE_Y + 38}
            width="66"
            height="20"
            fill="var(--paper)"
          />
          <text
            x={STAGE_X + 57}
            y={STAGE_Y + 52}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="var(--accent-deep)"
          >
            R0 = 5
          </text>

          <rect
            x={STAGE_X + 20}
            y={STAGE_Y + 80}
            width="74"
            height="28"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.1"
          />
          <text
            x={STAGE_X + 57}
            y={STAGE_Y + 98}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="var(--ink)"
          >
            R1 = 3
          </text>

          {/* Fios R0/R1 -> ULA */}
          <line
            x1={STAGE_X + 94}
            y1={STAGE_Y + 48}
            x2={STAGE_X + 136}
            y2={STAGE_Y + 48}
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <MidArrow x={STAGE_X + 115} y={STAGE_Y + 48} dir="right" />
          <line
            x1={STAGE_X + 94}
            y1={STAGE_Y + 94}
            x2={STAGE_X + 136}
            y2={STAGE_Y + 94}
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <MidArrow x={STAGE_X + 115} y={STAGE_Y + 94} dir="right" />

          {/* Símbolo chanfrado da ULA */}
          <polygon
            points={`${STAGE_X + 136},${STAGE_Y + 28} ${STAGE_X + 216},${STAGE_Y + 48} ${STAGE_X + 216},${STAGE_Y + 94} ${STAGE_X + 136},${STAGE_Y + 114} ${STAGE_X + 136},${STAGE_Y + 81} ${STAGE_X + 150},${STAGE_Y + 71} ${STAGE_X + 136},${STAGE_Y + 61}`}
            fill={`url(#${idPrefix}-red-hatch)`}
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
          <rect
            x={STAGE_X + 156}
            y={STAGE_Y + 55}
            width="48"
            height="32"
            fill="var(--paper)"
          />
          <text
            x={STAGE_X + 180}
            y={STAGE_Y + 69}
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fontWeight="600"
            fill="var(--accent-deep)"
          >
            ALU
          </text>
          <text
            x={STAGE_X + 180}
            y={STAGE_Y + 82}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.2"
            fill="var(--accent)"
          >
            5+3=8
          </text>

          {/* Saída ULA -> resultado 8 */}
          <line
            x1={STAGE_X + 216}
            y1={STAGE_Y + 71}
            x2={STAGE_X + 258}
            y2={STAGE_Y + 71}
            stroke="var(--accent)"
            strokeWidth="1.4"
          />
          <MidArrow
            x={STAGE_X + 237}
            y={STAGE_Y + 71}
            dir="right"
            color="var(--accent)"
          />
          <rect
            x={STAGE_X + 258}
            y={STAGE_Y + 57}
            width="68"
            height="28"
            fill="var(--accent-wash)"
            stroke="var(--accent)"
            strokeWidth="1.2"
          />
          <text
            x={STAGE_X + 292}
            y={STAGE_Y + 75}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="var(--accent-deep)"
          >
            res = 8
          </text>

          {/* Barramento de retorno para R0 */}
          <path
            d={`M ${STAGE_X + 292} ${STAGE_Y + 85} L ${STAGE_X + 292} ${STAGE_Y + 124} L ${STAGE_X + 12} ${STAGE_Y + 124} L ${STAGE_X + 12} ${STAGE_Y + 48} L ${STAGE_X + 20} ${STAGE_Y + 48}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.2"
            strokeDasharray="4 2"
          />
          <MidArrow
            x={STAGE_X + 152}
            y={STAGE_Y + 124}
            dir="left"
            color="var(--accent)"
          />

          <text
            x={STAGE_X + STAGE_W / 2}
            y={STAGE_Y + 146}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            fill="var(--ink-muted)"
          >
            barramento grava 8 de volta em R0
          </text>
        </g>
      );

    case 5: {
      // 0101 (5) + 0011 (3) = 1000 (8), da esquerda (MSB) para direita (LSB)
      const cols = [
        { idx: "b3", a: "0", b: "0", s: "1", cout: "0", x: STAGE_X + 26 },
        { idx: "b2", a: "1", b: "0", s: "0", cout: "1", x: STAGE_X + 106 },
        { idx: "b1", a: "0", b: "1", s: "0", cout: "1", x: STAGE_X + 186 },
        { idx: "b0", a: "1", b: "1", s: "0", cout: "1", x: STAGE_X + 266 },
      ];
      const boxW = 54;
      const boxY = STAGE_Y + 46;
      const boxH = 44;
      return (
        <g>
          <text
            x={STAGE_X + 16}
            y={STAGE_Y + 20}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fill="var(--ink-muted)"
          >
            somadores completos (ripple-carry)
          </text>
          <text
            x={STAGE_X + STAGE_W - 14}
            y={STAGE_Y + 20}
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            fill="var(--accent)"
          >
            XOR / AND / OR
          </text>

          {cols.map((c, i) => {
            const cx = c.x + boxW / 2;
            const hasCarryIn = c.cout === "1" || i === 0;
            return (
              <g key={c.idx}>
                <text
                  x={cx}
                  y={STAGE_Y + 38}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.2"
                  fill="var(--ink)"
                >
                  {c.a} + {c.b}
                </text>
                <rect
                  x={c.x}
                  y={boxY}
                  width={boxW}
                  height={boxH}
                  fill={c.s === "1" ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                  stroke={hasCarryIn && c.cout === "1" ? "var(--accent)" : "var(--ink)"}
                  strokeWidth={c.cout === "1" ? "1.3" : "1"}
                />
                {c.s === "1" && (
                  <rect
                    x={c.x + 4}
                    y={boxY + 4}
                    width={boxW - 8}
                    height={boxH - 8}
                    fill="var(--paper)"
                  />
                )}
                <text
                  x={cx}
                  y={boxY + 19}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.5"
                  fontWeight="500"
                  fill="var(--ink)"
                >
                  FA{3 - i}
                </text>
                <text
                  x={cx}
                  y={boxY + 33}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7"
                  fill="var(--ink-muted)"
                >
                  XOR·AND
                </text>

                {/* Seta de carry (direita -> esquerda) */}
                {i > 0 && (
                  <g>
                    <line
                      x1={c.x}
                      y1={boxY + boxH / 2}
                      x2={cols[i - 1].x + boxW}
                      y2={boxY + boxH / 2}
                      stroke={c.cout === "1" ? "var(--accent)" : "var(--ink-muted)"}
                      strokeWidth={c.cout === "1" ? "1.4" : "1"}
                    />
                    <MidArrow
                      x={(c.x + cols[i - 1].x + boxW) / 2}
                      y={boxY + boxH / 2}
                      dir="left"
                      color={c.cout === "1" ? "var(--accent)" : "var(--ink-muted)"}
                    />
                    <text
                      x={(c.x + cols[i - 1].x + boxW) / 2}
                      y={boxY + boxH / 2 - 7}
                      textAnchor="middle"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="7.8"
                      fill={c.cout === "1" ? "var(--accent)" : "var(--ink-muted)"}
                    >
                      c={c.cout}
                    </text>
                  </g>
                )}

                {/* Saída S */}
                <line
                  x1={cx}
                  y1={boxY + boxH}
                  x2={cx}
                  y2={STAGE_Y + 104}
                  stroke="var(--ink)"
                  strokeWidth="1.1"
                />
                <text
                  x={cx}
                  y={STAGE_Y + 118}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="11.5"
                  fontWeight="500"
                  fill={c.s === "1" ? "var(--accent-deep)" : "var(--ink)"}
                >
                  {c.s}
                </text>
              </g>
            );
          })}

          <line
            x1={STAGE_X + 16}
            y1={STAGE_Y + 128}
            x2={STAGE_X + STAGE_W - 16}
            y2={STAGE_Y + 128}
            stroke="var(--rule)"
            strokeWidth="1"
          />
          <text
            x={STAGE_X + STAGE_W / 2}
            y={STAGE_Y + 146}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.6"
            fill="var(--ink)"
          >
            0101 (5) + 0011 (3) ={" "}
            <tspan fill="var(--accent)" fontWeight="500">
              1000 (8)
            </tspan>
          </text>
        </g>
      );
    }

    case 6:
      return (
        <g>
          {/* Inversor CMOS simplificado à esquerda */}
          {/* Trilho Vdd */}
          <line
            x1={STAGE_X + 48}
            y1={STAGE_Y + 24}
            x2={STAGE_X + 108}
            y2={STAGE_Y + 24}
            stroke="var(--accent)"
            strokeWidth="1.6"
          />
          <text
            x={STAGE_X + 78}
            y={STAGE_Y + 18}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.6"
            fontWeight="500"
            fill="var(--accent)"
          >
            Vdd (1)
          </text>

          {/* Canal pMOS */}
          <line
            x1={STAGE_X + 78}
            y1={STAGE_Y + 24}
            x2={STAGE_X + 78}
            y2={STAGE_Y + 38}
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <rect
            x={STAGE_X + 64}
            y={STAGE_Y + 38}
            width="28"
            height="22"
            fill="var(--accent-wash)"
            stroke="var(--accent)"
            strokeWidth="1.1"
          />
          <text
            x={STAGE_X + 97}
            y={STAGE_Y + 52}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.2"
            fill="var(--accent)"
          >
            pMOS
          </text>
          <circle
            cx={STAGE_X + 60}
            cy={STAGE_Y + 49}
            r="3"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.1"
          />

          {/* Nó de saída Vout */}
          <line
            x1={STAGE_X + 78}
            y1={STAGE_Y + 60}
            x2={STAGE_X + 78}
            y2={STAGE_Y + 88}
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <circle cx={STAGE_X + 78} cy={STAGE_Y + 74} r="2.8" fill="var(--ink)" />
          <line
            x1={STAGE_X + 78}
            y1={STAGE_Y + 74}
            x2={STAGE_X + 132}
            y2={STAGE_Y + 74}
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <text
            x={STAGE_X + 136}
            y={STAGE_Y + 77}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            fontWeight="500"
            fill="var(--ink)"
          >
            Vout
          </text>

          {/* Canal nMOS */}
          <rect
            x={STAGE_X + 64}
            y={STAGE_Y + 88}
            width="28"
            height="22"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.1"
          />
          <text
            x={STAGE_X + 97}
            y={STAGE_Y + 102}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.2"
            fill="var(--ink)"
          >
            nMOS
          </text>
          <line
            x1={STAGE_X + 78}
            y1={STAGE_Y + 110}
            x2={STAGE_X + 78}
            y2={STAGE_Y + 124}
            stroke="var(--ink)"
            strokeWidth="1.2"
          />

          {/* Trilho GND / 0 V */}
          <line
            x1={STAGE_X + 54}
            y1={STAGE_Y + 124}
            x2={STAGE_X + 102}
            y2={STAGE_Y + 124}
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <text
            x={STAGE_X + 78}
            y={STAGE_Y + 138}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.4"
            fill="var(--ink-muted)"
          >
            0 V (GND)
          </text>

          {/* Entrada Vin para ambos os gates */}
          <line
            x1={STAGE_X + 34}
            y1={STAGE_Y + 74}
            x2={STAGE_X + 48}
            y2={STAGE_Y + 74}
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <polyline
            points={`${STAGE_X + 57},${STAGE_Y + 49} ${STAGE_X + 48},${STAGE_Y + 49} ${STAGE_X + 48},${STAGE_Y + 99} ${STAGE_X + 64},${STAGE_Y + 99}`}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <text
            x={STAGE_X + 14}
            y={STAGE_Y + 77}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.6"
            fill="var(--ink)"
          >
            Vin
          </text>

          {/* Separador vertical */}
          <line
            x1={STAGE_X + 174}
            y1={STAGE_Y + 16}
            x2={STAGE_X + 174}
            y2={STAGE_Y + 142}
            stroke="var(--rule)"
            strokeWidth="1"
          />

          {/* Tabela tensão -> chaveamento CMOS */}
          <text
            x={STAGE_X + 184}
            y={STAGE_Y + 28}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.4"
            letterSpacing="0.06em"
            fill="var(--ink-muted)"
          >
            TENSÃO NO SILÍCIO
          </text>

          <rect
            x={STAGE_X + 184}
            y={STAGE_Y + 38}
            width="152"
            height="42"
            fill="var(--accent-wash)"
            stroke="var(--accent)"
            strokeWidth="1"
          />
          <text
            x={STAGE_X + 192}
            y={STAGE_Y + 54}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.2"
            fontWeight="500"
            fill="var(--accent-deep)"
          >
            Vdd → 1 (Vin = 0 V)
          </text>
          <text
            x={STAGE_X + 192}
            y={STAGE_Y + 70}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="9.2"
            fill="var(--ink)"
          >
            pMOS conduz · nMOS corta
          </text>

          <rect
            x={STAGE_X + 184}
            y={STAGE_Y + 88}
            width="152"
            height="42"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1"
          />
          <text
            x={STAGE_X + 192}
            y={STAGE_Y + 104}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.2"
            fontWeight="500"
            fill="var(--ink)"
          >
            0 V → 0 (Vin = Vdd)
          </text>
          <text
            x={STAGE_X + 192}
            y={STAGE_Y + 120}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="9.2"
            fill="var(--ink)"
          >
            pMOS corta · nMOS conduz
          </text>

          <text
            x={STAGE_X + 184}
            y={STAGE_Y + 146}
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="10"
            fill="var(--ink-muted)"
          >
            Chaveamento define 0 e 1 acima.
          </text>
        </g>
      );

    default:
      return null;
  }
}

export function AbstractionLayersDemo() {
  const idPrefix = `ab-${React.useId().replace(/:/g, "")}`;
  const [layerIdx, setLayerIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const layer = LAYERS[layerIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setLayerIdx((prev) => {
        if (prev >= LAYERS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1850);
    return () => window.clearInterval(timer);
  }, [playing]);

  const handleSelect = (idx: number) => {
    setPlaying(false);
    setLayerIdx(idx);
  };

  const handleUp = () => {
    setPlaying(false);
    setLayerIdx((i) => Math.max(0, i - 1));
  };

  const handleDown = () => {
    setPlaying(false);
    setLayerIdx((i) => Math.min(LAYERS.length - 1, i + 1));
  };

  const handleReset = () => {
    setPlaying(false);
    setLayerIdx(0);
  };

  const handleToggleAuto = () => {
    if (layerIdx >= LAYERS.length - 1) {
      setLayerIdx(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  // Segmentos animados em ordem causal: descida vertical até a camada ativa + fio horizontal até o inspetor.
  // Todos começam com M x0 y0 L x1 y1 e terminam com L xn yn para garantir máscaras de borda.
  const flowSegments: FlowSegment[] = [];
  for (let i = 0; i < layerIdx; i++) {
    const y0 = BOX_Y[i] + BOX_H;
    const y1 = BOX_Y[i + 1];
    flowSegments.push({
      path: `M ${BOX_CX} ${y0} L ${BOX_CX} ${y1}`,
      dur: 0.45,
      color: "var(--accent)",
    });
  }
  flowSegments.push({
    path: `M ${BOX_RIGHT} ${BOX_CY[layerIdx]} L ${PANEL_X} ${BOX_CY[layerIdx]}`,
    dur: 0.9,
    color: "var(--accent)",
  });

  const isBoundary = layer.domain === "FRONTEIRA ISA";

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 8.7 · PILHA DE ABSTRAÇÃO
          </div>
          <h3 className="interactive-lab-title">
            As 7 camadas de transformação (Patt &amp; Patel)
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Camada {layerIdx + 1} de {LAYERS.length} ·{" "}
          <strong style={{ color: "var(--accent)" }}>{layer.domain}</strong>
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 760 388"
          role="img"
          aria-label="Pilha interativa das 7 camadas de abstração de Patt e Patel com inspetor sincronizado da soma 5 + 3 = 8"
        >
          <RedHatchDefs prefix={idPrefix} />

          {/* Divisórias tracejadas marcando a fronteira ISA (SOFTWARE ↑ / HARDWARE ↓) */}
          <line
            x1="14"
            y1="165"
            x2="310"
            y2="165"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <rect x="218" y="158" width="80" height="14" fill="var(--paper)" />
          <text
            x="294"
            y="168"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.8"
            fontWeight="500"
            letterSpacing="0.08em"
            fill="var(--accent)"
          >
            SOFTWARE ↑
          </text>

          <line
            x1="14"
            y1="223"
            x2="310"
            y2="223"
            stroke="var(--accent)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <rect x="218" y="216" width="80" height="14" fill="var(--paper)" />
          <text
            x="294"
            y="226"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.8"
            fontWeight="500"
            letterSpacing="0.08em"
            fill="var(--accent)"
          >
            HARDWARE ↓
          </text>

          {/* Fios verticais conectando as camadas na pilha esquerda */}
          {LAYERS.slice(0, -1).map((item, i) => {
            const y0 = BOX_Y[i] + BOX_H;
            const y1 = BOX_Y[i + 1];
            const activeWire = i < layerIdx;
            return (
              <g key={`wire-${item.id}`}>
                <line
                  x1={BOX_CX}
                  y1={y0}
                  x2={BOX_CX}
                  y2={y1}
                  stroke={activeWire ? "var(--accent)" : "var(--ink)"}
                  strokeWidth={activeWire ? "1.6" : "1.1"}
                />
                {!activeWire && (
                  <MidArrow
                    x={BOX_CX}
                    y={(y0 + y1) / 2}
                    dir="down"
                    color="var(--ink-muted)"
                  />
                )}
              </g>
            );
          })}

          {/* Fio horizontal ligando a camada ativa ao painel inspetor */}
          <line
            x1={BOX_RIGHT}
            y1={BOX_CY[layerIdx]}
            x2={PANEL_X}
            y2={BOX_CY[layerIdx]}
            stroke="var(--accent)"
            strokeWidth="1.6"
          />

          {/* Coluna esquerda: 7 caixas clicáveis */}
          {LAYERS.map((item, i) => {
            const y = BOX_Y[i];
            const active = i === layerIdx;
            const visited = i < layerIdx;
            const isIsa = item.domain === "FRONTEIRA ISA";
            return (
              <g
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`Camada ${i + 1}: ${item.name}`}
                style={{ cursor: "pointer" }}
                onClick={() => handleSelect(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(i);
                  }
                }}
              >
                <rect
                  x={BOX_X}
                  y={y}
                  width={BOX_W}
                  height={BOX_H}
                  fill={active ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
                  stroke={
                    active || isIsa
                      ? "var(--accent)"
                      : visited
                        ? "var(--accent-deep)"
                        : "var(--ink)"
                  }
                  strokeWidth={active ? "1.5" : isIsa ? "1.25" : "1.1"}
                  strokeDasharray={isIsa && !active ? "4 2" : undefined}
                />
                {active && (
                  <rect
                    x={BOX_X + 4}
                    y={y + 4}
                    width={BOX_W - 8}
                    height={BOX_H - 8}
                    fill="var(--paper)"
                  />
                )}
                <text
                  x={BOX_X + 16}
                  y={y + 22}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.4"
                  fontWeight={active || visited ? "500" : "400"}
                  fill={active || isIsa ? "var(--accent)" : "var(--ink-muted)"}
                >
                  {item.shortTag}
                </text>
                <text
                  x={BOX_X + 40}
                  y={y + 22.5}
                  fontFamily="Newsreader, Georgia, serif"
                  fontSize="13.2"
                  fontWeight={active ? "600" : "500"}
                  fill={active ? "var(--accent-deep)" : "var(--ink)"}
                >
                  {item.name}
                </text>
                <text
                  x={BOX_RIGHT - 14}
                  y={y + 21.5}
                  textAnchor="end"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7.4"
                  letterSpacing="0.06em"
                  fill={active || isIsa ? "var(--accent)" : "var(--ink-muted)"}
                >
                  {isIsa ? "CONTRATO" : active ? "ATIVA" : ""}
                </text>
              </g>
            );
          })}

          {/* Coluna direita: painel inspetor editorial sincronizado */}
          <rect
            x={PANEL_X}
            y={PANEL_Y}
            width={PANEL_W}
            height={PANEL_H}
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.25"
          />
          <rect
            x={PANEL_X}
            y={PANEL_Y}
            width={PANEL_W}
            height="3"
            fill="var(--accent)"
          />

          {/* Cabeçalho do inspetor */}
          <text
            x={PANEL_X + 20}
            y={PANEL_Y + 26}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            CAMADA {layerIdx + 1} DE {LAYERS.length}
          </text>

          <rect
            x={PANEL_X + PANEL_W - 122}
            y={PANEL_Y + 13}
            width="102"
            height="18"
            fill={isBoundary ? "var(--accent-wash)" : "var(--paper)"}
            stroke={isBoundary ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth="1"
          />
          <text
            x={PANEL_X + PANEL_W - 71}
            y={PANEL_Y + 25}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="7.8"
            fontWeight="500"
            letterSpacing="0.08em"
            fill={isBoundary ? "var(--accent-deep)" : "var(--ink)"}
          >
            {layer.domain}
          </text>

          <text
            x={PANEL_X + 20}
            y={PANEL_Y + 52}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="18.5"
            fontWeight="600"
            fill="var(--ink)"
          >
            {layer.name}
          </text>

          <line
            x1={PANEL_X + 20}
            y1={PANEL_Y + 64}
            x2={PANEL_X + PANEL_W - 20}
            y2={PANEL_Y + 64}
            stroke="var(--rule)"
            strokeWidth="1"
          />

          {/* Sub-seção de tradução concreta 5 + 3 = 8 */}
          <text
            x={PANEL_X + 20}
            y={PANEL_Y + 83}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.3"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            EXEMPLO CONCRETO · 5 + 3 = 8
          </text>

          <rect
            x={STAGE_X}
            y={STAGE_Y}
            width={STAGE_W}
            height={STAGE_H}
            fill="var(--paper-subtle)"
            stroke="var(--rule-strong)"
            strokeWidth="1"
          />
          <LayerExampleGraphic layerIdx={layerIdx} idPrefix={idPrefix} />

          {/* Rodapé do inspetor: ferramenta / mecanismo de tradução */}
          <line
            x1={PANEL_X + 20}
            y1={PANEL_Y + 266}
            x2={PANEL_X + PANEL_W - 20}
            y2={PANEL_Y + 266}
            stroke="var(--rule)"
            strokeWidth="1"
          />
          <text
            x={PANEL_X + 20}
            y={PANEL_Y + 283}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.1"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            {layerIdx < LAYERS.length - 1
              ? "TRADUÇÃO PARA A CAMADA INFERIOR"
              : "LIMITE INFERIOR DA ABSTRAÇÃO"}
          </text>
          <text
            x={PANEL_X + 20}
            y={PANEL_Y + 301}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fontWeight="500"
            fill="var(--accent)"
          >
            {layer.translatorTitle}
          </text>
          <text
            x={PANEL_X + 20}
            y={PANEL_Y + 318}
            fontFamily="Newsreader, Georgia, serif"
            fontSize="11.2"
            fill="var(--ink)"
          >
            {layer.translatorLines[0]}
          </text>
          {layer.translatorLines[1] && (
            <text
              x={PANEL_X + 20}
              y={PANEL_Y + 333}
              fontFamily="Newsreader, Georgia, serif"
              fontSize="11.2"
              fill="var(--ink)"
            >
              {layer.translatorLines[1]}
            </text>
          )}

          {/* Seta sequencial animada da pilha até o inspetor */}
          <SequentialPathFlow key={layerIdx} segments={flowSegments} />
        </svg>

        <div className="interactive-controls">
          <button
            type="button"
            className="editorial-btn"
            onClick={handleUp}
            disabled={layerIdx === 0}
          >
            ↑ Subir camada
          </button>
          <button
            type="button"
            className="editorial-btn editorial-btn--active"
            onClick={handleDown}
            disabled={layerIdx >= LAYERS.length - 1}
          >
            ↓ Descer camada
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={handleToggleAuto}
          >
            {playing ? "Pausar" : "Auto"}
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={handleReset}
          >
            Reiniciar
          </button>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">
            {layer.domain} · {layer.name}
          </span>
          <strong>O que abstrai:</strong> {layer.abstractsText}{" "}
          <strong>Como traduz para baixo:</strong> {layer.translatesText}
        </div>
      </div>
    </div>
  );
}

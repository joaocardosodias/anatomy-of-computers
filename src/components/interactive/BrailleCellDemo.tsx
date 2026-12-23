import React, { useState } from "react";
import {
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";

type BrailleDots = [boolean, boolean, boolean, boolean, boolean, boolean];

// Pontos Braille (1–6): coluna esquerda 1,2,3; coluna direita 4,5,6.
const BRAILLE_LETTERS: Record<string, string> = {
  "100000": "A",
  "110000": "B",
  "100100": "C",
  "100110": "D",
  "100010": "E",
  "110100": "F",
  "110110": "G",
  "110010": "H",
  "010100": "I",
  "010110": "J",
  "101000": "K",
  "111000": "L",
  "101100": "M",
  "101110": "N",
  "101010": "O",
  "111100": "P",
  "111110": "Q",
  "111010": "R",
  "011100": "S",
  "011110": "T",
  "101001": "U",
  "111001": "V",
  "010111": "W",
  "101101": "X",
  "101111": "Y",
  "101011": "Z",
};

const BRAILLE_NUMBERS: Record<string, string> = {
  "100000": "1",
  "110000": "2",
  "100100": "3",
  "100110": "4",
  "100010": "5",
  "110100": "6",
  "110110": "7",
  "110010": "8",
  "010100": "9",
  "010110": "0",
};

const NUMBER_ESCAPE_KEY = "001111"; // pontos 3,4,5,6 (⠼)

const DOT_POSITIONS: { idx: number; num: number; cx: number; cy: number }[] = [
  { idx: 0, num: 1, cx: 92, cy: 106 },
  { idx: 1, num: 2, cx: 92, cy: 162 },
  { idx: 2, num: 3, cx: 92, cy: 218 },
  { idx: 3, num: 4, cx: 160, cy: 106 },
  { idx: 4, num: 5, cx: 160, cy: 162 },
  { idx: 5, num: 6, cx: 160, cy: 218 },
];

export function BrailleCellDemo() {
  const idPrefix = `braille-${React.useId().replace(/:/g, "")}`;
  const [dots, setDots] = useState<BrailleDots>([
    true,
    false,
    false,
    false,
    false,
    false,
  ]);
  const [numberMode, setNumberMode] = useState(false);

  const bitKey = dots.map((d) => (d ? "1" : "0")).join("");
  const patternNum = Number.parseInt(bitKey, 2);
  const isNumberPrefix = bitKey === NUMBER_ESCAPE_KEY;
  const decoded = isNumberPrefix
    ? "⠼"
    : numberMode
      ? BRAILLE_NUMBERS[bitKey] ?? null
      : BRAILLE_LETTERS[bitKey] ?? null;

  const activeDotNums = DOT_POSITIONS.filter((p) => dots[p.idx]).map(
    (p) => p.num
  );

  const toggleDot = (idx: number) => {
    setDots((prev) => {
      const next = [...prev] as BrailleDots;
      next[idx] = !next[idx];
      return next;
    });
  };

  const clearCell = () => {
    setDots([false, false, false, false, false, false]);
    setNumberMode(false);
  };

  const flowSegments: FlowSegment[] = [
    { path: "M 220 162 L 270 162", dur: 0.9, color: "var(--accent)" },
    { path: "M 470 162 L 520 162", dur: 0.9, color: "var(--accent)" },
  ];

  const outputSubtitle = isNumberPrefix
    ? "prefixo de escape: ativa números"
    : numberMode
      ? decoded
        ? `lido como dígito (modo números)`
        : "padrão sem dígito neste modo"
      : decoded
        ? `lido como letra (modo letras)`
        : patternNum === 0
          ? "espaço (todos lisos)"
          : "símbolo / pontuação / livre";

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 1.2 · CÉLULA DE 6 BITS
          </div>
          <h3 className="interactive-lab-title">
            Grade Braille (3×2 pontos) e código de escape
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Clique nos 6 pontos ou alterne o modo de interpretação.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 760 306"
          role="img"
          aria-label="Célula Braille de 6 pontos conectada a um seletor de modo letras ou números e à saída decodificada"
        >
          <RedHatchDefs prefix={idPrefix} />

          {/* Rótulos das três colunas */}
          <text
            x="126"
            y="34"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            CÉLULA TÁTIL (6 PONTOS)
          </text>
          <text
            x="370"
            y="34"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill={numberMode || isNumberPrefix ? "var(--accent)" : "var(--ink-muted)"}
          >
            CONTEXTO / ESCAPE
          </text>
          <text
            x="624"
            y="34"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.12em"
            fill="var(--ink-muted)"
          >
            INTERPRETAÇÃO
          </text>

          {/* Fios horizontais entre os 3 blocos */}
          <line
            x1="220"
            y1="162"
            x2="270"
            y2="162"
            stroke="var(--accent)"
            strokeWidth="1.6"
          />
          <line
            x1="470"
            y1="162"
            x2="520"
            y2="162"
            stroke="var(--accent)"
            strokeWidth="1.6"
          />

          {/* Seta sequencial mascarada percorrendo os 2 fios */}
          <SequentialPathFlow
            key={`br-${bitKey}-${numberMode ? "N" : "L"}`}
            segments={flowSegments}
          />

          {/* Bloco esquerdo: célula Braille 3×2 */}
          <rect
            x="32"
            y="54"
            width="188"
            height="216"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="1.25"
          />
          <text
            x="126"
            y="76"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="11.5"
            fontStyle="italic"
            fill="var(--ink-muted)"
          >
            liso = 0 · relevo = 1
          </text>

          {DOT_POSITIONS.map((pos) => {
            const raised = dots[pos.idx];
            return (
              <g
                key={pos.num}
                onClick={() => toggleDot(pos.idx)}
                style={{ cursor: "pointer" }}
                role="button"
                tabIndex={0}
                aria-pressed={raised}
                aria-label={`Alternar ponto ${pos.num} (${raised ? "relevo" : "liso"})`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleDot(pos.idx);
                  }
                }}
              >
                <circle
                  cx={pos.cx}
                  cy={pos.cy}
                  r="19"
                  fill={raised ? "var(--accent)" : "var(--paper)"}
                  stroke={raised ? "var(--accent)" : "var(--ink)"}
                  strokeWidth={raised ? "1.6" : "1.2"}
                />
                {raised && (
                  <circle
                    cx={pos.cx}
                    cy={pos.cy}
                    r="23"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="0.9"
                    strokeDasharray="2 2"
                  />
                )}
                <text
                  x={pos.cx}
                  y={pos.cy + 4.5}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="12"
                  fontWeight="500"
                  fill={raised ? "var(--paper)" : "var(--ink)"}
                >
                  {pos.num}
                </text>
              </g>
            );
          })}

          <text
            x="126"
            y="256"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            fill="var(--ink-muted)"
          >
            {activeDotNums.length > 0
              ? `pontos: ${activeDotNums.join(", ")}`
              : "nenhum ponto ativo"}
          </text>

          {/* Bloco central: seletor de contexto / escape + faixa de 6 bits */}
          <rect
            x="270"
            y="72"
            width="200"
            height="180"
            fill={
              numberMode || isNumberPrefix
                ? `url(#${idPrefix}-red-hatch)`
                : "var(--paper)"
            }
            stroke={numberMode || isNumberPrefix ? "var(--accent)" : "var(--ink)"}
            strokeWidth={numberMode || isNumberPrefix ? "1.4" : "1.2"}
          />
          <rect x="276" y="78" width="188" height="168" fill="var(--paper)" />

          {/* Chave clicável de modo */}
          <g
            onClick={() => setNumberMode((m) => !m)}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-pressed={numberMode}
            aria-label="Alternar modo letras e números"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setNumberMode((m) => !m);
              }
            }}
          >
            <rect
              x="288"
              y="92"
              width="164"
              height="38"
              fill={numberMode ? "var(--accent)" : "var(--paper)"}
              stroke={numberMode ? "var(--accent)" : "var(--ink)"}
              strokeWidth="1.2"
            />
            <text
              x="370"
              y="108"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.8"
              letterSpacing="0.08em"
              fill={numberMode ? "var(--accent-wash)" : "var(--ink-muted)"}
            >
              MODO ATUAL (CLIQUE)
            </text>
            <text
              x="370"
              y="123"
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="10.5"
              fontWeight="500"
              fill={numberMode ? "var(--paper)" : "var(--ink)"}
            >
              {numberMode ? "NÚMEROS (prefixo ⠼)" : "LETRAS (padrão)"}
            </text>
          </g>

          <text
            x="370"
            y="156"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.4"
            letterSpacing="0.08em"
            fill="var(--ink-muted)"
          >
            PADRÃO DE 6 BITS (p1 → p6)
          </text>

          {/* 6 células de bits */}
          {dots.map((raised, idx) => {
            const bx = 295 + idx * 25.5;
            return (
              <g key={idx}>
                <rect
                  x={bx}
                  y="166"
                  width="22"
                  height="26"
                  fill={raised ? "var(--accent)" : "var(--paper)"}
                  stroke={raised ? "var(--accent)" : "var(--ink)"}
                  strokeWidth="1"
                />
                <text
                  x={bx + 11}
                  y="183.5"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="12"
                  fontWeight="500"
                  fill={raised ? "var(--paper)" : "var(--ink)"}
                >
                  {raised ? "1" : "0"}
                </text>
                <text
                  x={bx + 11}
                  y="204"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8"
                  fill="var(--ink-muted)"
                >
                  p{idx + 1}
                </text>
              </g>
            );
          })}

          <text
            x="370"
            y="230"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fill="var(--accent-deep)"
          >
            padrão #{patternNum} de 64 (2⁶)
          </text>

          {/* Bloco direito: saída decodificada */}
          <rect
            x="520"
            y="72"
            width="208"
            height="180"
            fill={decoded ? `url(#${idPrefix}-red-hatch)` : "var(--paper)"}
            stroke={decoded ? "var(--accent)" : "var(--ink-muted)"}
            strokeWidth={decoded ? "1.5" : "1.15"}
          />
          <rect x="528" y="80" width="192" height="164" fill="var(--paper)" />
          <text
            x="624"
            y="108"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.8"
            letterSpacing="0.1em"
            fill="var(--ink-muted)"
          >
            SÍMBOLO LIDO
          </text>
          <text
            x="624"
            y="184"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize={decoded ? "68" : "46"}
            fontWeight="500"
            fill={decoded ? "var(--accent-deep)" : "var(--ink-muted)"}
          >
            {decoded ?? "—"}
          </text>
          <text
            x="624"
            y="224"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="11.5"
            fill="var(--ink-muted)"
          >
            {outputSubtitle}
          </text>
        </svg>

        <div className="interactive-controls">
          <button
            type="button"
            className={
              numberMode
                ? "editorial-btn editorial-btn--active"
                : "editorial-btn"
            }
            onClick={() => setNumberMode((m) => !m)}
          >
            {numberMode
              ? "Modo: Números (⠼) — voltar p/ Letras"
              : "Modo: Letras — ativar Números (⠼)"}
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={clearCell}
          >
            Limpar
          </button>
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">
            {`PADRÃO ${patternNum} de 64`}
          </span>
          Os seis pontos formam a sequência <code>{bitKey}</code> (
          <strong>padrão #{patternNum}</strong> entre os{" "}
          <code>
            2<sup>6</sup> = 64
          </code>{" "}
          possíveis).{" "}
          {isNumberPrefix ? (
            <>
              O sinal <code>⠼</code> (pontos 3, 4, 5 e 6) funciona como um{" "}
              <strong>código de escape</strong>: ele não imprime um dígito, mas
              avisa ao leitor que as células seguintes devem ser lidas como
              números.
            </>
          ) : numberMode ? (
            <>
              Com o modo <strong>números</strong> ativo (
              <code>A–I = 1–9, J = 0</code>), o mesmo relevo ganha outro
              significado sem mudar um único ponto no papel (
              {decoded ? (
                <>
                  aqui vira <strong>{decoded}</strong>
                </>
              ) : (
                "aqui não há dígito associado"
              )}
              ). Alterne para <em>Letras</em> para ver a outra leitura.
            </>
          ) : (
            <>
              No modo <strong>letras</strong>, este relevo é lido como{" "}
              <strong>{decoded ?? "nenhuma letra"}</strong>. Clique no botão de
              modo para ver como o prefixo de escape <code>⠼</code> reaproveita
              os mesmos padrões de <code>A–J</code> para escrever{" "}
              <code>1–9</code> e <code>0</code>.
            </>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState } from "react";

/* ==========================================================================
   Figuras da Seção 5.3: do relé ao transistor, dopagem do silício,
   formação do canal no MOSFET e qualidade dos níveis transmitidos.
   Paleta estrita do livro (papel, tinta e acento cobalto) via variáveis CSS,
   para funcionar nos temas claro e escuro.
   ========================================================================== */

const PAPER = "var(--paper)";
const PAPER_SUBTLE = "var(--paper-subtle)";
const INK = "var(--ink)";
const MUTED = "var(--ink-muted)";
const RULE = "var(--rule)";
const RULE_STRONG = "var(--rule-strong)";
const ACCENT = "var(--accent)";
const ACCENT_DEEP = "var(--accent-deep)";
const ACCENT_WASH = "var(--accent-wash)";
const SERIF = "var(--font-serif)";
const MONO = "var(--font-mono)";

const VDD = 3.3;
const VTH = 0.7;

function fmt(v: number, digits = 1): string {
  return v.toFixed(digits).replace(".", ",");
}

function useSvgId(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
}

function GroundGlyph({ cx, y, color = INK }: { cx: number; y: number; color?: string }) {
  return (
    <g stroke={color} strokeWidth="1.4" strokeLinecap="round">
      <line x1={cx - 10} y1={y} x2={cx + 10} y2={y} />
      <line x1={cx - 6.5} y1={y + 4.5} x2={cx + 6.5} y2={y + 4.5} />
      <line x1={cx - 3} y1={y + 9} x2={cx + 3} y2={y + 9} />
    </g>
  );
}

function Lamp({ cx, cy, lit }: { cx: number; cy: number; lit: boolean }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="15" fill={lit ? ACCENT_WASH : PAPER} stroke={lit ? ACCENT : INK} strokeWidth="1.6" />
      <path
        d={`M ${cx - 10} ${cy + 2} Q ${cx - 5} ${cy - 10} ${cx} ${cy + 2} Q ${cx + 5} ${cy - 10} ${cx + 10} ${cy + 2}`}
        fill="none"
        stroke={lit ? ACCENT : INK}
        strokeWidth="1.2"
      />
      {lit &&
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i * 45 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={cx + Math.cos(a) * 20}
              y1={cy + Math.sin(a) * 20}
              x2={cx + Math.cos(a) * 26}
              y2={cy + Math.sin(a) * 26}
              stroke={ACCENT}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          );
        })}
    </g>
  );
}

/** Portador de carga desenhado como círculo com sinal: elétron (−) ou lacuna (+). */
function Carrier({
  x,
  y,
  kind,
  r = 5.2,
  emphasis = false,
}: {
  x: number;
  y: number;
  kind: "e" | "h";
  r?: number;
  emphasis?: boolean;
}) {
  const isElectron = kind === "e";
  const stroke = emphasis ? ACCENT_DEEP : isElectron ? INK : MUTED;
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={isElectron ? (emphasis ? ACCENT : PAPER) : PAPER}
        stroke={stroke}
        strokeWidth="1.1"
        strokeDasharray={isElectron ? undefined : "2 1.4"}
      />
      <line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} stroke={emphasis && isElectron ? PAPER : stroke} strokeWidth="1.1" />
      {!isElectron && (
        <line x1={x} y1={y - r * 0.5} x2={x} y2={y + r * 0.5} stroke={stroke} strokeWidth="1.1" />
      )}
    </g>
  );
}

/* ==========================================================================
   Figura estática: a mesma ideia do relé, sem peças móveis
   ========================================================================== */
export function RelayToMosfetDiagram({
  caption = "O relé e o MOSFET resolvem o mesmo problema com mecanismos diferentes. No relé, a corrente na bobina cria uma força magnética que move um contato de metal. No MOSFET, a tensão no gate cria um campo elétrico que, sem mover nada, transforma uma faixa do silício em condutor. Nos dois casos, o terminal de controle fica isolado do caminho que ele liga e desliga.",
}: {
  caption?: string;
}) {
  const rows: [string, string, string][] = [
    ["Terminal de controle", "bobina", "gate"],
    ["O que separa controle e chave", "ar e mola", "óxido isolante"],
    ["O que fecha o caminho", "contato de metal", "canal no silício"],
    ["Agente físico", "força magnética", "campo elétrico"],
    ["Partes móveis", "armadura e mola", "nenhuma"],
  ];

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 400" role="img" aria-label={caption}>
        <rect x="0" y="0" width="680" height="400" fill={PAPER} />

        {/* Painel do relé */}
        <rect x="16" y="16" width="312" height="196" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="16" y1="16" x2="328" y2="16" stroke={INK} strokeWidth="1.4" />
        <text x="28" y="36" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          RELÉ (SEÇÃO 5.2)
        </text>
        <line x1="26" y1="46" x2="318" y2="46" stroke={RULE} strokeWidth="0.9" />

        {/* bobina simplificada */}
        <rect x="70" y="120" width="60" height="70" rx="3" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.3" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M 66 ${128 + i * 10} Q 100 ${133 + i * 10} 134 ${128 + i * 10}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth="1.6"
          />
        ))}
        <text x="100" y="206" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={ACCENT_DEEP} fontWeight="700">
          ① bobina
        </text>
        {/* armadura e contato */}
        <circle cx="70" cy="96" r="3.6" fill={INK} />
        <line x1="70" y1="96" x2="230" y2="104" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="236" cy="104" r="3.6" fill={INK} />
        <line x1="236" y1="104" x2="300" y2="104" stroke={INK} strokeWidth="1.4" />
        <line x1="40" y1="96" x2="70" y2="96" stroke={INK} strokeWidth="1.4" />
        <text x="236" y="92" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={INK} fontWeight="700">
          ③ contato
        </text>
        {/* mola e espaço de ar */}
        <path
          d="M 170 58 L 170 64 L 165 68 L 175 72 L 165 76 L 175 80 L 170 84 L 170 99"
          fill="none"
          stroke={MUTED}
          strokeWidth="1.2"
        />
        <text x="182" y="72" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          ② mola e ar
        </text>
        <path d="M 100 116 L 100 104" stroke={ACCENT} strokeWidth="1.2" strokeDasharray="2.5 2.5" />
        <text x="150" y="160" fontFamily={SERIF} fontSize="11" fill={INK}>
          corrente na bobina
        </text>
        <text x="150" y="174" fontFamily={SERIF} fontSize="11" fill={INK}>
          → ímã puxa o metal
        </text>
        <text x="150" y="188" fontFamily={SERIF} fontSize="11" fill={INK}>
          → o contato fecha
        </text>

        {/* Painel do MOSFET */}
        <rect x="352" y="16" width="312" height="196" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <line x1="352" y1="16" x2="664" y2="16" stroke={ACCENT} strokeWidth="1.4" />
        <text x="364" y="36" fontFamily={MONO} fontSize="9.5" fontWeight="700" fill={INK}>
          TRANSISTOR MOSFET (EM CORTE)
        </text>
        <line x1="362" y1="46" x2="654" y2="46" stroke={RULE} strokeWidth="0.9" />

        {/* silício */}
        <rect x="372" y="122" width="272" height="72" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.2" />
        <path d="M 384 122 L 384 146 Q 384 156 394 156 L 446 156 Q 456 156 456 146 L 456 122" fill={ACCENT_WASH} stroke={INK} strokeWidth="1.1" />
        <path d="M 560 122 L 560 146 Q 560 156 570 156 L 622 156 Q 632 156 632 146 L 632 122" fill={ACCENT_WASH} stroke={INK} strokeWidth="1.1" />
        <text x="420" y="144" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={INK}>
          S
        </text>
        <text x="596" y="144" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={INK}>
          D
        </text>
        {/* canal */}
        <rect x="456" y="122" width="104" height="7" fill={ACCENT} opacity="0.55" />
        <text x="508" y="146" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={ACCENT_DEEP} fontWeight="700">
          ③ canal
        </text>
        {/* óxido e gate */}
        <rect x="456" y="114" width="104" height="8" fill={RULE} stroke={INK} strokeWidth="0.9" />
        <rect x="462" y="92" width="92" height="22" fill={INK} />
        <text x="508" y="107" textAnchor="middle" fontFamily={MONO} fontSize="8.4" fill={PAPER} fontWeight="700">
          ① gate
        </text>
        <line x1="562" y1="118" x2="600" y2="80" stroke={MUTED} strokeWidth="0.9" />
        <text x="602" y="76" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
          ② óxido
        </text>
        <text x="372" y="70" fontFamily={SERIF} fontSize="11" fill={INK}>
          tensão no gate → campo elétrico
        </text>
        <text x="372" y="84" fontFamily={SERIF} fontSize="11" fill={INK}>
          → o silício sob o óxido vira condutor
        </text>
        <text x="508" y="208" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={MUTED}>
          substrato de silício
        </text>

        {/* Tabela de correspondência */}
        <rect x="16" y="228" width="648" height="156" fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
        <rect x="16" y="228" width="648" height="24" fill={PAPER_SUBTLE} />
        <text x="30" y="244" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={MUTED}>
          PAPEL
        </text>
        <text x="330" y="244" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={MUTED}>
          RELÉ
        </text>
        <text x="500" y="244" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={ACCENT_DEEP}>
          MOSFET
        </text>
        {rows.map(([role, relay, mos], i) => {
          const y = 252 + i * 26;
          return (
            <g key={role}>
              <line x1="16" y1={y} x2="664" y2={y} stroke={RULE} strokeWidth="0.8" />
              <text x="30" y={y + 17} fontFamily={SERIF} fontSize="11.5" fill={INK}>
                {role}
              </text>
              <text x="330" y={y + 17} fontFamily={MONO} fontSize="9.4" fill={INK}>
                {relay}
              </text>
              <text x="500" y={y + 17} fontFamily={MONO} fontSize="9.4" fontWeight="700" fill={ACCENT_DEEP}>
                {mos}
              </text>
            </g>
          );
        })}
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

/* ==========================================================================
   FIGURA 5.15: dopagem do silício (silício puro, tipo N e tipo P)
   ========================================================================== */
type DopingMode = "pure" | "n" | "p";

const DOPING_MODES: { id: DopingMode; label: string }[] = [
  { id: "pure", label: "Silício puro" },
  { id: "n", label: "Tipo N (fósforo)" },
  { id: "p", label: "Tipo P (boro)" },
];

const LATTICE_COLS = 5;
const LATTICE_ROWS = 3;
const atomX = (c: number) => 80 + c * 120;
const atomY = (r: number) => 46 + r * 92;
const DOPANT = { c: 2, r: 1 };

export function DopingLatticeDemo() {
  const [mode, setMode] = useState<DopingMode>("pure");
  const uid = useSvgId("dop");
  const dx = atomX(DOPANT.c);
  const dy = atomY(DOPANT.r);
  const dopantSymbol = mode === "n" ? "P" : mode === "p" ? "B" : "Si";

  // Ligações: cada uma com dois elétrons compartilhados.
  const bonds: { x1: number; y1: number; x2: number; y2: number; key: string; touchesDopant: boolean; side: string }[] = [];
  for (let r = 0; r < LATTICE_ROWS; r++) {
    for (let c = 0; c < LATTICE_COLS; c++) {
      if (c < LATTICE_COLS - 1) {
        const touches = r === DOPANT.r && (c === DOPANT.c || c + 1 === DOPANT.c);
        bonds.push({
          x1: atomX(c) + 18,
          y1: atomY(r),
          x2: atomX(c + 1) - 18,
          y2: atomY(r),
          key: `h-${r}-${c}`,
          touchesDopant: touches,
          side: touches && c === DOPANT.c ? "right" : touches ? "left" : "",
        });
      }
      if (r < LATTICE_ROWS - 1) {
        const touches = c === DOPANT.c && (r === DOPANT.r || r + 1 === DOPANT.r);
        bonds.push({
          x1: atomX(c),
          y1: atomY(r) + 18,
          x2: atomX(c),
          y2: atomY(r + 1) - 18,
          key: `v-${r}-${c}`,
          touchesDopant: touches,
          side: touches && r === DOPANT.r ? "down" : touches ? "up" : "",
        });
      }
    }
  }


  // Trajetória do elétron livre (tipo N), pelos espaços entre os átomos.
  const wander = [
    [dx + 60, dy - 46],
    [dx + 180, dy - 46],
    [dx + 180, dy + 46],
    [dx + 60, dy + 46],
    [dx - 60, dy + 46],
    [dx - 180, dy + 46],
    [dx - 180, dy - 46],
    [dx - 60, dy - 46],
    [dx + 60, dy - 46],
  ];
  const wanderKeyframes = wander
    .map(([x, y], i) => `${Math.round((i / (wander.length - 1)) * 100)}% { transform: translate(${x}px, ${y}px); }`)
    .join(" ");

  // Saltos da lacuna (tipo P): de ligação em ligação, para a direita e voltando.
  // Posições exatas de elétrons de ligação: a lacuna ocupa uma delas por vez.
  const hops = [
    [dx + 70, dy],
    [dx + 120, dy - 39],
    [dx + 170, dy],
    [dx + 120, dy + 39],
    [dx + 70, dy],
  ];
  const hopKeyframes = hops
    .map(([x, y], i) => {
      const pct = Math.round((i / (hops.length - 1)) * 100);
      return `${pct}% { transform: translate(${x}px, ${y}px); }`;
    })
    .join(" ");

  const readout =
    mode === "pure"
      ? {
          tag: "SILÍCIO PURO",
          text: "Cada átomo divide seus quatro elétrons de valência com quatro vizinhos. Todos os elétrons estão presos nas ligações, e quase nenhum fica livre para conduzir corrente: o cristal puro conduz muito mal.",
        }
      : mode === "n"
        ? {
            tag: "TIPO N",
            text: "O fósforo tem cinco elétrons de valência. Quatro fecham as ligações com os vizinhos, e o quinto (em azul) não cabe em nenhuma ligação: fica livre para vagar pelo cristal. Os portadores de carga são elétrons, negativos.",
          }
        : {
            tag: "TIPO P",
            text: "O boro tem só três elétrons de valência. Uma das ligações fica com um elétron a menos: essa vaga é a lacuna (círculo tracejado). Quando um elétron vizinho salta para a vaga, a lacuna aparece onde ele estava. A lacuna se move como se fosse uma carga positiva.",
          };

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 5.15 · CRISTAL INTERATIVO</div>
          <h3 className="interactive-lab-title">Dopagem: como o silício ganha portadores livres</h3>
        </div>
        <span className="interactive-lab-hint">
          Troque o átomo central do cristal e observe o que sobra ou o que falta nas ligações.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{ marginTop: 0, paddingTop: 0, borderTop: "none", paddingBottom: "0.75rem", borderBottom: "1px solid var(--rule)" }}
        >
          {DOPING_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={m.id === mode ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={m.id === mode}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 640 312"
          role="img"
          aria-label={`Cristal de silício em grade. Modo atual: ${readout.tag}. ${readout.text}`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.6rem" }}
        >
          <style>{`
            @keyframes ${uid}-wander { ${wanderKeyframes} }
            @keyframes ${uid}-hop { ${hopKeyframes} }
            .${uid}-wander { animation: ${uid}-wander 9s ease-in-out infinite; }
            .${uid}-hop { animation: ${uid}-hop 6s steps(1, end) infinite; }
          `}</style>
          <rect x="0" y="0" width="640" height="312" fill={PAPER} />

          {/* Ligações (pares de elétrons) */}
          {bonds.map((b) => {
            const mx1 = b.x1 + (b.x2 - b.x1) * 0.38;
            const my1 = b.y1 + (b.y2 - b.y1) * 0.38;
            const mx2 = b.x1 + (b.x2 - b.x1) * 0.62;
            const my2 = b.y1 + (b.y2 - b.y1) * 0.62;
            return (
              <g key={b.key}>
                <line x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} stroke={RULE_STRONG} strokeWidth="1.2" />
                <circle cx={mx1} cy={my1} r="3" fill={INK} />
                <circle cx={mx2} cy={my2} r="3" fill={INK} />
              </g>
            );
          })}

          {/* Átomos */}
          {Array.from({ length: LATTICE_ROWS }).map((_, r) =>
            Array.from({ length: LATTICE_COLS }).map((__, c) => {
              const isDopant = r === DOPANT.r && c === DOPANT.c && mode !== "pure";
              return (
                <g key={`a-${r}-${c}`}>
                  <circle
                    cx={atomX(c)}
                    cy={atomY(r)}
                    r="18"
                    fill={isDopant ? ACCENT_WASH : PAPER_SUBTLE}
                    stroke={isDopant ? ACCENT_DEEP : INK}
                    strokeWidth={isDopant ? 1.8 : 1.2}
                  />
                  <text
                    x={atomX(c)}
                    y={atomY(r) + 4}
                    textAnchor="middle"
                    fontFamily={MONO}
                    fontSize="11"
                    fontWeight="700"
                    fill={isDopant ? ACCENT_DEEP : INK}
                  >
                    {r === DOPANT.r && c === DOPANT.c ? dopantSymbol : "Si"}
                  </text>
                </g>
              );
            }),
          )}

          {/* Elétron livre (tipo N) */}
          {mode === "n" && (
            <g className={`${uid}-wander`}>
              <Carrier x={0} y={0} kind="e" r={6.4} emphasis />
            </g>
          )}

          {/* Lacuna (tipo P) */}
          {mode === "p" && (
            <g className={`${uid}-hop`}>
              <circle cx={0} cy={0} r={7.5} fill={PAPER} stroke={ACCENT_DEEP} strokeWidth="1.5" strokeDasharray="2.6 1.8" />
              <line x1={-3.5} y1={0} x2={3.5} y2={0} stroke={ACCENT_DEEP} strokeWidth="1.4" />
              <line x1={0} y1={-3.5} x2={0} y2={3.5} stroke={ACCENT_DEEP} strokeWidth="1.4" />
            </g>
          )}

          {/* Legenda */}
          <g>
            <circle cx="24" cy="296" r="3" fill={INK} />
            <text x="32" y="299" fontFamily={MONO} fontSize="8.6" fill={MUTED}>
              elétron preso numa ligação
            </text>
            <circle cx="214" cy="296" r="5" fill={ACCENT} stroke={ACCENT_DEEP} strokeWidth="1" />
            <text x="224" y="299" fontFamily={MONO} fontSize="8.6" fill={MUTED}>
              elétron livre
            </text>
            <circle cx="330" cy="296" r="5" fill={PAPER} stroke={ACCENT_DEEP} strokeWidth="1.2" strokeDasharray="2 1.4" />
            <text x="340" y="299" fontFamily={MONO} fontSize="8.6" fill={MUTED}>
              lacuna (vaga de elétron)
            </text>
          </g>
        </svg>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">{readout.tag}</span>
          {readout.text}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 5.16: formação do canal em um MOSFET (nMOS ou pMOS)
   ========================================================================== */
type MosKind = "n" | "p";

export function MosfetChannelDemo() {
  const [kind, setKind] = useState<MosKind>("n");
  const [vg, setVg] = useState<number>(0);
  const uid = useSvgId("mos");

  const isN = kind === "n";
  // Tensão de controle efetiva: entre gate e source.
  const vControl = isN ? vg : VDD - vg;
  const on = vControl > VTH + 1e-9;
  const depletion = vControl > 0.05;
  const strength = on ? Math.min(1, (vControl - VTH) / (VDD - VTH)) : 0;

  // Geometria do corte
  const subTop = 168;
  const subBot = 300;
  const sX1 = 110;
  const sX2 = 232;
  const dX1 = 448;
  const dX2 = 570;
  const chX1 = sX2;
  const chX2 = dX1;

  const regionLetter = isN ? "N" : "P";
  const substrateLetter = isN ? "P" : "N";
  const minority: "e" | "h" = isN ? "e" : "h";
  const majority: "e" | "h" = isN ? "h" : "e";

  // Portadores majoritários do substrato (pontos fixos), afastados do óxido quando há campo.
  const subCarriers: [number, number][] = [
    [140, 236], [190, 270], [250, 206], [300, 250], [350, 214], [400, 262], [440, 236], [520, 272], [578, 244],
    [130, 262], [480, 252], [330, 276], [230, 246], [420, 198], [560, 262],
  ];
  const pushedDown = (x: number, y: number): [number, number] => {
    if (!depletion || x < chX1 - 4 || x > chX2 + 4) return [x, y];
    const depth = 26 + Math.min(1, vControl / VDD) * 28;
    return [x, Math.max(y, subTop + depth + 10)];
  };

  // Portadores do canal: aparecem quando a tensão passa do limiar.
  const channelCount = on ? Math.round(4 + strength * 7) : 0;
  const channelDepth = on ? 7 + strength * 9 : 0;
  const channelCarriers = Array.from({ length: channelCount }, (_, i) => chX1 + 12 + (i * (chX2 - chX1 - 24)) / Math.max(1, channelCount - 1));

  const flowDuration = on ? 4.2 - strength * 2.6 : 0;
  const currentMa = on ? Math.round(2 + strength * 18) : 0;

  const fieldOpacity = Math.min(1, Math.abs(vControl) / VDD);
  const lampOn = on;


  const state = !depletion
    ? {
        tag: "SEM CAMPO",
        text: isN
          ? `Gate a ${fmt(vg)} V, a mesma tensão do source. Não há campo elétrico: o substrato tipo P separa as duas ilhas N, e nenhuma corrente passa. Chave aberta.`
          : `Gate a ${fmt(vg)} V, a mesma tensão do source (VDD). Não há campo elétrico: o substrato tipo N separa as duas ilhas P, e nenhuma corrente passa. Chave aberta.`,
        alert: false,
      }
    : !on
      ? {
          tag: "ABAIXO DO LIMIAR",
          text: `A diferença entre gate e source é de ${fmt(vControl)} V, menor que o limiar de ${fmt(VTH)} V. O campo já empurra para longe os portadores do substrato, mas ainda não junta portadores suficientes para formar o canal. Chave aberta.`,
          alert: false,
        }
      : {
          tag: "CANAL FORMADO",
          text: isN
            ? `A diferença entre gate e source é de ${fmt(vControl)} V, acima do limiar de ${fmt(VTH)} V. O campo atrai elétrons para logo abaixo do óxido e forma uma faixa tipo N que liga source e drain. Chave fechada: os elétrons fluem e a lâmpada acende. A corrente no gate continua nula, porque o óxido isola.`
            : `A diferença entre source e gate é de ${fmt(vControl)} V, acima do limiar de ${fmt(VTH)} V. O campo atrai lacunas para logo abaixo do óxido e forma uma faixa tipo P que liga source e drain. Chave fechada: a corrente flui e a lâmpada acende. A corrente no gate continua nula, porque o óxido isola.`,
          alert: true,
        };

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 5.16 · CORTE INTERATIVO</div>
          <h3 className="interactive-lab-title">Como o gate abre e fecha o canal de um MOSFET</h3>
        </div>
        <span className="interactive-lab-hint">
          Arraste a tensão do gate e observe o canal surgir quando ela passa do limiar.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{ marginTop: 0, paddingTop: 0, borderTop: "none", paddingBottom: "0.75rem", borderBottom: "1px solid var(--rule)" }}
        >
          {(["n", "p"] as MosKind[]).map((k) => (
            <button
              key={k}
              type="button"
              className={k === kind ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={k === kind}
              onClick={() => {
                setKind(k);
                setVg(k === "n" ? 0 : VDD);
              }}
            >
              {k === "n" ? "nMOS" : "pMOS"}
            </button>
          ))}
          <span style={{ flex: 1 }} />
          <button type="button" className="editorial-btn" onClick={() => setVg(0)}>
            Gate = 0 (0 V)
          </button>
          <button type="button" className="editorial-btn" onClick={() => setVg(VDD)}>
            Gate = 1 (3,3 V)
          </button>
        </div>

        <div style={{ padding: "0.75rem 0 0.25rem" }}>
          <label
            htmlFor={`${uid}-vg`}
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--ink-muted)", letterSpacing: "0.04em" }}
          >
            TENSÃO NO GATE: <strong style={{ color: "var(--accent-deep)" }}>{fmt(vg, 2)} V</strong>
            {"  ·  "}DIFERENÇA ENTRE GATE E SOURCE: <strong style={{ color: "var(--ink)" }}>{fmt(isN ? vg : vg - VDD, 2)} V</strong>
          </label>
          <input
            id={`${uid}-vg`}
            type="range"
            min={0}
            max={VDD}
            step={0.05}
            value={vg}
            onChange={(e) => setVg(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--accent)", cursor: "pointer" }}
          />
        </div>

        <svg
          viewBox="0 0 680 330"
          role="img"
          aria-label={`Corte de um transistor ${isN ? "nMOS" : "pMOS"} com o gate a ${fmt(vg, 2)} volts. ${state.text}`}
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          <style>{`
            @keyframes ${uid}-flow { from { transform: translateX(0px); } to { transform: translateX(${chX2 - chX1 + 60}px); } }
            .${uid}-flow { animation: ${uid}-flow ${flowDuration.toFixed(2)}s linear infinite; }
          `}</style>
          <rect x="0" y="0" width="680" height="330" fill={PAPER} />

          {/* Fiação: source à esquerda, drain à direita com lâmpada */}
          {/* Source */}
          <path d={`M 171 158 L 171 100 L 70 100 L 70 ${isN ? 120 : 80}`} fill="none" stroke={on ? ACCENT : INK} strokeWidth="1.8" />
          {isN ? (
            <GroundGlyph cx={70} y={120} color={on ? ACCENT : INK} />
          ) : (
            <text x="70" y="72" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={on ? ACCENT : INK}>
              VDD
            </text>
          )}
          <text x="180" y="128" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
            S · source
          </text>

          {/* Drain com lâmpada: no nMOS, a lâmpada vai para o VDD (acima);
              no pMOS, vai para o GND (abaixo, à direita do substrato). */}
          {isN ? (
            <g>
              <path d="M 509 158 L 509 100 L 610 100 L 610 86" fill="none" stroke={on ? ACCENT : INK} strokeWidth="1.8" />
              <Lamp cx={610} cy={70} lit={lampOn} />
              <path d="M 610 55 L 610 40" fill="none" stroke={on ? ACCENT : INK} strokeWidth="1.8" />
              <text x="610" y="30" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={on ? ACCENT : INK}>
                VDD
              </text>
            </g>
          ) : (
            <g>
              <path d="M 509 158 L 509 100 L 632 100 L 632 186" fill="none" stroke={on ? ACCENT : INK} strokeWidth="1.8" />
              <Lamp cx={632} cy={202} lit={lampOn} />
              <path d="M 632 217 L 632 240" fill="none" stroke={on ? ACCENT : INK} strokeWidth="1.8" />
              <GroundGlyph cx={632} y={240} color={on ? ACCENT : INK} />
            </g>
          )}
          <text x="500" y="128" textAnchor="end" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
            D · drain
          </text>

          {/* Gate */}
          <path d="M 340 136 L 340 46" fill="none" stroke={depletion ? ACCENT : INK} strokeWidth="1.8" />
          <text x="340" y="36" textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={depletion ? ACCENT_DEEP : INK}>
            G · gate = {fmt(vg, 2)} V
          </text>

          {/* Substrato */}
          <rect x="90" y={subTop} width="500" height={subBot - subTop} fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.3" />
          <text x="100" y={subBot - 8} fontFamily={MONO} fontSize="8.6" fill={MUTED}>
            substrato tipo {substrateLetter} (ligado ao {isN ? "GND" : "VDD"})
          </text>

          {/* Portadores majoritários do substrato */}
          {subCarriers.map(([x, y], i) => {
            const [px, py] = pushedDown(x, y);
            return <Carrier key={i} x={px} y={py} kind={majority} r={4.6} />;
          })}

          {/* Região de depleção */}
          {depletion && (
            <rect
              x={chX1}
              y={subTop}
              width={chX2 - chX1}
              height={26 + Math.min(1, vControl / VDD) * 28}
              fill="none"
              stroke={MUTED}
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
          )}
          {depletion && !on && (
            <text
              x={(chX1 + chX2) / 2}
              y={subTop + (26 + Math.min(1, vControl / VDD) * 28) / 2 + 3}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize="8.2"
              fill={MUTED}
            >
              região sem portadores
            </text>
          )}

          {/* Ilhas de source e drain */}
          {[
            [sX1, sX2],
            [dX1, dX2],
          ].map(([x1, x2], i) => (
            <g key={i}>
              <path
                d={`M ${x1} ${subTop} L ${x1} ${subTop + 40} Q ${x1} ${subTop + 52} ${x1 + 12} ${subTop + 52} L ${x2 - 12} ${subTop + 52} Q ${x2} ${subTop + 52} ${x2} ${subTop + 40} L ${x2} ${subTop}`}
                fill={ACCENT_WASH}
                stroke={INK}
                strokeWidth="1.2"
              />
              <text x={(x1 + x2) / 2} y={subTop + 46} textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={ACCENT_DEEP}>
                {regionLetter}
              </text>
              {[0, 1, 2, 3].map((j) => (
                <Carrier key={j} x={x1 + 22 + j * 26} y={subTop + 20 + (j % 2) * 8} kind={minority} r={4.6} />
              ))}
            </g>
          ))}

          {/* Contatos metálicos de source e drain */}
          <rect x="155" y="158" width="32" height="10" fill={INK} />
          <rect x="493" y="158" width="32" height="10" fill={INK} />

          {/* Canal */}
          {on && (
            <rect x={chX1} y={subTop} width={chX2 - chX1} height={channelDepth} fill={ACCENT} opacity={0.18 + strength * 0.32} />
          )}
          {channelCarriers.map((x, i) => (
            <Carrier key={i} x={x} y={subTop + 5 + (i % 2) * Math.max(0, channelDepth - 10)} kind={minority} r={4.4} emphasis />
          ))}

          {/* Portadores em movimento pelo canal (de S para D) */}
          {on && (
            <g clipPath={`url(#${uid}-clip)`}>
              <defs>
                <clipPath id={`${uid}-clip`}>
                  <rect x={chX1 - 30} y={subTop} width={chX2 - chX1 + 60} height={channelDepth + 2} />
                </clipPath>
              </defs>
              {[0, 1, 2].map((i) => (
                <g key={i} className={`${uid}-flow`} style={{ animationDelay: `${(-i * flowDuration) / 3}s` }}>
                  <Carrier x={chX1 - 30} y={subTop + channelDepth / 2} kind={minority} r={4.8} emphasis />
                </g>
              ))}
            </g>
          )}

          {/* Óxido e gate */}
          <rect x={chX1} y={154} width={chX2 - chX1} height={14} fill={RULE} stroke={INK} strokeWidth="1" />
          <text x={chX2 + 6} y={150} fontFamily={MONO} fontSize="8.2" fill={MUTED}>
            óxido
          </text>
          <rect x={chX1 + 8} y={136} width={chX2 - chX1 - 16} height={18} fill={depletion ? ACCENT : INK} />

          {/* Linhas de campo atravessando o óxido */}
          {depletion &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const x = chX1 + 26 + i * 32;
              const down = isN;
              return (
                <g key={i} opacity={0.3 + fieldOpacity * 0.7}>
                  <line x1={x} y1={down ? 156 : 178} x2={x} y2={down ? 176 : 158} stroke={ACCENT_DEEP} strokeWidth="1.2" strokeDasharray="2 2" />
                  <polyline
                    points={down ? `${x - 3},${172} ${x},${178} ${x + 3},${172}` : `${x - 3},${162} ${x},${156} ${x + 3},${162}`}
                    fill="none"
                    stroke={ACCENT_DEEP}
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}

          {/* Indicador de corrente */}
          <text x="340" y="322" textAnchor="middle" fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={on ? ACCENT_DEEP : MUTED}>
            {on
              ? `chave fechada · corrente entre source e drain ≈ ${currentMa} mA · corrente no gate = 0`
              : "chave aberta · corrente entre source e drain = 0 · corrente no gate = 0"}
          </text>
        </svg>

        <div className={state.alert ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">{state.tag}</span>
          {state.text}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Figura estática: 0 forte e 1 fraco (nMOS) · 1 forte e 0 fraco (pMOS)
   ========================================================================== */
export function PassStrengthDiagram({
  caption = "Cada painel mostra a tensão de saída ao longo do tempo quando o transistor tenta levar o nó de saída a 0 V ou a 3,3 V. O nMOS desce até 0 V, mas para de subir em VDD − Vth ≈ 2,6 V, porque nesse ponto a diferença entre gate e source cai até o limiar e o canal se desfaz. O pMOS faz o contrário: sobe até 3,3 V e para de descer em |Vth| ≈ 0,7 V.",
}: {
  caption?: string;
}) {
  const panels: {
    x: number;
    y: number;
    title: string;
    from: number;
    to: number;
    stop: number;
    strong: boolean;
    note: string;
  }[] = [
    { x: 16, y: 16, title: "nMOS levando a saída a 0", from: VDD, to: 0, stop: 0, strong: true, note: "chega a 0 V: 0 forte" },
    { x: 352, y: 16, title: "nMOS levando a saída a 1", from: 0, to: VDD, stop: VDD - VTH, strong: false, note: "para em 2,6 V: 1 fraco" },
    { x: 16, y: 178, title: "pMOS levando a saída a 1", from: 0, to: VDD, stop: VDD, strong: true, note: "chega a 3,3 V: 1 forte" },
    { x: 352, y: 178, title: "pMOS levando a saída a 0", from: VDD, to: 0, stop: VTH, strong: false, note: "para em 0,7 V: 0 fraco" },
  ];
  const W = 312;
  const H = 150;
  const plotX = 52;
  const plotW = 236;
  const plotTop = 44;
  const plotH = 84;
  const vy = (v: number) => plotTop + plotH - (v / VDD) * plotH;

  return (
    <figure className="diagram-figure">
      <svg viewBox="0 0 680 344" role="img" aria-label={caption}>
        <rect x="0" y="0" width="680" height="344" fill={PAPER} />
        {panels.map((p) => {
          const pts: string[] = [];
          for (let i = 0; i <= 40; i++) {
            const t = i / 40;
            const v = p.stop + (p.from - p.stop) * Math.exp(-4.2 * t);
            pts.push(`${(p.x + plotX + t * plotW).toFixed(1)},${(p.y + vy(v)).toFixed(1)}`);
          }
          const stopY = p.y + vy(p.stop);
          const targetY = p.y + vy(p.to);
          return (
            <g key={p.title}>
              <rect x={p.x} y={p.y} width={W} height={H} fill={PAPER} stroke={RULE_STRONG} strokeWidth="1" />
              <line x1={p.x} y1={p.y} x2={p.x + W} y2={p.y} stroke={p.strong ? ACCENT : INK} strokeWidth="1.4" />
              <text x={p.x + 12} y={p.y + 20} fontFamily={MONO} fontSize="9.2" fontWeight="700" fill={INK}>
                {p.title.toUpperCase()}
              </text>
              {/* eixos */}
              <line x1={p.x + plotX} y1={p.y + plotTop} x2={p.x + plotX} y2={p.y + plotTop + plotH} stroke={INK} strokeWidth="1" />
              <line x1={p.x + plotX} y1={p.y + plotTop + plotH} x2={p.x + plotX + plotW} y2={p.y + plotTop + plotH} stroke={INK} strokeWidth="1" />
              <text x={p.x + plotX - 6} y={p.y + vy(VDD) + 3} textAnchor="end" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
                3,3 V
              </text>
              <text x={p.x + plotX - 6} y={p.y + vy(0) + 3} textAnchor="end" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
                0 V
              </text>
              <text x={p.x + plotX + plotW} y={p.y + plotTop + plotH + 13} textAnchor="end" fontFamily={MONO} fontSize="7.6" fill={MUTED}>
                tempo →
              </text>
              {/* alvo desejado */}
              <line
                x1={p.x + plotX}
                y1={targetY}
                x2={p.x + plotX + plotW}
                y2={targetY}
                stroke={RULE_STRONG}
                strokeWidth="0.9"
                strokeDasharray="3 3"
              />
              {!p.strong && (
                <>
                  <line x1={p.x + plotX} y1={stopY} x2={p.x + plotX + plotW} y2={stopY} stroke={MUTED} strokeWidth="0.9" strokeDasharray="1.5 2.5" />
                  <text x={p.x + plotX - 6} y={stopY + 3} textAnchor="end" fontFamily={MONO} fontSize="7.8" fill={MUTED}>
                    {fmt(p.stop)} V
                  </text>
                  {/* falta até o alvo */}
                  <line x1={p.x + plotX + plotW - 18} y1={stopY} x2={p.x + plotX + plotW - 18} y2={targetY} stroke={INK} strokeWidth="1" />
                  <text
                    x={p.x + plotX + plotW - 24}
                    y={(stopY + targetY) / 2 + 3}
                    textAnchor="end"
                    fontFamily={MONO}
                    fontSize="7.8"
                    fill={INK}
                  >
                    falta Vth
                  </text>
                </>
              )}
              <polyline points={pts.join(" ")} fill="none" stroke={p.strong ? ACCENT : INK} strokeWidth="2" strokeLinejoin="round" />
              <text
                x={p.x + 12}
                y={p.y + H - 6}
                fontFamily={MONO}
                fontSize="8.6"
                fontWeight="700"
                fill={p.strong ? ACCENT_DEEP : MUTED}
              >
                {p.note}
              </text>
            </g>
          );
        })}
      </svg>
      {caption && <figcaption className="diagram-caption">{caption}</figcaption>}
    </figure>
  );
}

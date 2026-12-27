import React, { useState } from "react";
import { renderRichText, renderSvgText } from "../RichText";
import { AnimatedWire, PetzoldBulb, PetzoldGround } from "./Ch05AnimatedCircuits";

/* ==========================================================================
   Figuras interativas da Seção 5.3:
   - 5.14 Silício puro (grade 3×3 estática)
   - 5.15 Silício tipo N (fósforo)
   - 5.16 Silício tipo P (boro)
   - 5.17 Transistor nMOS em ação
   - 5.18 Transistor pMOS em ação
   Paleta estrita do livro via variáveis CSS para temas claro e escuro.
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
const MONO = "var(--font-mono)";

function useSvgId(base: string): string {
  return `${base}-${React.useId().replace(/:/g, "")}`;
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
  const symbolColor = emphasis ? (isElectron ? PAPER : ACCENT_DEEP) : stroke;
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={isElectron ? (emphasis ? ACCENT : PAPER) : PAPER}
        stroke={stroke}
        strokeWidth={emphasis ? "1.4" : "1.1"}
        strokeDasharray={isElectron ? undefined : "2.4 1.6"}
      />
      <line
        x1={x - r * 0.48}
        y1={y}
        x2={x + r * 0.48}
        y2={y}
        stroke={symbolColor}
        strokeWidth={emphasis ? "1.4" : "1.1"}
        strokeLinecap="round"
      />
      {!isElectron && (
        <line
          x1={x}
          y1={y - r * 0.48}
          x2={x}
          y2={y + r * 0.48}
          stroke={symbolColor}
          strokeWidth={emphasis ? "1.4" : "1.1"}
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

/* ==========================================================================
   Utilitários para as grades cristalinas 3×3 (Figuras 5.14, 5.15 e 5.16)
   ========================================================================== */
const LATTICE_COLS = 3;
const LATTICE_ROWS = 3;
const ATOM_R = 22;
const colX = (c: number) => 176 + c * 144;

interface LatticeBond {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  e: [{ x: number; y: number }, { x: number; y: number }];
}

function buildLatticeBonds(rowY: (r: number) => number): LatticeBond[] {
  const bonds: LatticeBond[] = [];
  for (let r = 0; r < LATTICE_ROWS; r++) {
    for (let c = 0; c < LATTICE_COLS; c++) {
      if (c < LATTICE_COLS - 1) {
        const x1 = colX(c) + ATOM_R;
        const x2 = colX(c + 1) - ATOM_R;
        const y = rowY(r);
        bonds.push({
          key: `h-${r}-${c}`,
          x1,
          y1: y,
          x2,
          y2: y,
          e: [
            { x: x1 + (x2 - x1) * 0.34, y },
            { x: x1 + (x2 - x1) * 0.66, y },
          ],
        });
      }
      if (r < LATTICE_ROWS - 1) {
        const x = colX(c);
        const y1 = rowY(r) + ATOM_R;
        const y2 = rowY(r + 1) - ATOM_R;
        bonds.push({
          key: `v-${r}-${c}`,
          x1: x,
          y1,
          x2: x,
          y2,
          e: [
            { x, y: y1 + (y2 - y1) * 0.34 },
            { x, y: y1 + (y2 - y1) * 0.66 },
          ],
        });
      }
    }
  }
  return bonds;
}

function LatticeAtoms({
  rowY,
  centerSymbol = "Si",
  highlightCenter = false,
}: {
  rowY: (r: number) => number;
  centerSymbol?: string;
  highlightCenter?: boolean;
}) {
  return (
    <g>
      {Array.from({ length: LATTICE_ROWS }).map((_, r) =>
        Array.from({ length: LATTICE_COLS }).map((__, c) => {
          const isCenter = r === 1 && c === 1;
          const isDopant = isCenter && highlightCenter;
          return (
            <g key={`a-${r}-${c}`}>
              <circle
                cx={colX(c)}
                cy={rowY(r)}
                r={ATOM_R}
                fill={isDopant ? ACCENT_WASH : PAPER_SUBTLE}
                stroke={isDopant ? ACCENT_DEEP : INK}
                strokeWidth={isDopant ? 2 : 1.4}
              />
              <text
                x={colX(c)}
                y={rowY(r) + 4.5}
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="12.5"
                fontWeight="700"
                fill={isDopant ? ACCENT_DEEP : INK}
              >
                {isCenter ? centerSymbol : "Si"}
              </text>
            </g>
          );
        }),
      )}
    </g>
  );
}

function BiasElectrodes({
  y,
  height,
  labelY,
  fieldY,
  biasOn,
}: {
  y: number;
  height: number;
  labelY: number;
  fieldY: number;
  biasOn: boolean;
}) {
  const midY = y + height / 2 + 7;
  return (
    <g>
      {/* Eletrodo esquerdo (+) */}
      <g style={{ opacity: biasOn ? 1 : 0.35, transition: "opacity 0.25s ease" }}>
        <rect
          x="44"
          y={y}
          width="32"
          height={height}
          rx="4"
          fill={biasOn ? ACCENT_WASH : PAPER_SUBTLE}
          stroke={biasOn ? ACCENT_DEEP : RULE_STRONG}
          strokeWidth="1.5"
        />
        <text x="60" y={midY} textAnchor="middle" fontFamily={MONO} fontSize="22" fontWeight="700" fill={biasOn ? ACCENT_DEEP : MUTED}>
          +
        </text>
        <text x="60" y={labelY} textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={biasOn ? ACCENT_DEEP : MUTED}>
          POLO +
        </text>
      </g>

      {/* Eletrodo direito (−) */}
      <g style={{ opacity: biasOn ? 1 : 0.35, transition: "opacity 0.25s ease" }}>
        <rect
          x="564"
          y={y}
          width="32"
          height={height}
          rx="4"
          fill={PAPER_SUBTLE}
          stroke={biasOn ? INK : RULE_STRONG}
          strokeWidth="1.5"
        />
        <text x="580" y={midY} textAnchor="middle" fontFamily={MONO} fontSize="22" fontWeight="700" fill={biasOn ? INK : MUTED}>
          −
        </text>
        <text x="580" y={labelY} textAnchor="middle" fontFamily={MONO} fontSize="8" fontWeight="700" fill={biasOn ? INK : MUTED}>
          POLO −
        </text>
      </g>

      {/* Indicação discreta do campo elétrico externo (+ → −) */}
      {biasOn && (
        <g opacity="0.6">
          <line x1="88" y1={fieldY} x2="552" y2={fieldY} stroke={ACCENT} strokeWidth="1.1" strokeDasharray="4 4" />
          <polyline points={`545,${fieldY - 3.5} 553,${fieldY} 545,${fieldY + 3.5}`} fill="none" stroke={ACCENT} strokeWidth="1.2" />
          <text x="320" y={fieldY - 6} textAnchor="middle" fontFamily={MONO} fontSize="7.8" fill={ACCENT_DEEP}>
            campo elétrico (+ → −)
          </text>
        </g>
      )}
    </g>
  );
}

/* ==========================================================================
   FIGURA 5.14: Silício puro (grade 3×3 estática e calma)
   ========================================================================== */
export function SiliconPureDiagram() {
  const rowY = (r: number) => 44 + r * 92;
  const bonds = buildLatticeBonds(rowY);

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 5.14 · SILÍCIO PURO</div>
          <h3 className="interactive-lab-title">Cristal com todas as ligações covalentes completas</h3>
        </div>
        <span className="interactive-lab-hint">
          Cada átomo de silício compartilha quatro elétrons com seus vizinhos.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 640 286"
          role="img"
          aria-label="Grade cristalina 3 por 3 de silício puro. Todas as ligações covalentes entre os átomos de Si possuem pares completos de elétrons presos, sem portadores livres."
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          <rect x="0" y="0" width="640" height="286" fill={PAPER} />

          {/* Ligações covalentes completas */}
          {bonds.map((b) => (
            <g key={b.key}>
              <line x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} stroke={RULE_STRONG} strokeWidth="1.5" />
              {b.e.map((pt, idx) => (
                <circle key={idx} cx={pt.x} cy={pt.y} r="3.6" fill={INK} />
              ))}
            </g>
          ))}

          {/* Átomos de Si */}
          <LatticeAtoms rowY={rowY} />

          {/* Legenda */}
          <g>
            <circle cx="152" cy="270" r="7" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.2" />
            <text x="152" y="272.6" textAnchor="middle" fontFamily={MONO} fontSize="6.5" fontWeight="700" fill={INK}>
              Si
            </text>
            <text x="165" y="273" fontFamily={MONO} fontSize="8.4" fill={MUTED}>
              átomo de silício (4 elétrons)
            </text>

            <circle cx="342" cy="270" r="3.6" fill={INK} />
            <text x="352" y="273" fontFamily={MONO} fontSize="8.4" fill={MUTED}>
              elétron preso na ligação
            </text>
          </g>
        </svg>

        <div className="lab-readout">
          <span className="lab-readout-tag">SILÍCIO PURO</span>
          Todos os elétrons estão ocupados fechando pares covalentes entre os átomos vizinhos. Sem elétrons livres, o cristal puro conduz muito mal.
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 5.15: Silício tipo N (fósforo)
   ========================================================================== */
export function SiliconTypeNDiagram() {
  const [biasOn, setBiasOn] = useState(true);
  const rowY = (r: number) => 68 + r * 92;
  const baseBonds = buildLatticeBonds(rowY);

  // Afasta os pares de elétrons verticais entre a linha 0 e a linha 1
  // para que o 5º elétron livre atravesse o corredor (y=114) sem sobreposição.
  const bonds = baseBonds.map((b) => {
    if (!b.key.startsWith("v-0-")) return b;
    return {
      ...b,
      e: [
        { x: b.x1, y: 98 },
        { x: b.x1, y: 130 },
      ] as [{ x: number; y: number }, { x: number; y: number }],
    };
  });

  // Corredor aberto entre a linha 0 (base y=90) e a linha 1 (topo y=138): centro y=114
  const nElectronBiasPath = "M 550 114 L 86 114";
  const nElectronWanderPath = "M 392 114 L 392 206 L 248 206 L 248 114 Z";

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 5.15 · SILÍCIO TIPO N</div>
          <h3 className="interactive-lab-title">Dopagem com fósforo (P): um elétron extra livre</h3>
        </div>
        <span className="interactive-lab-hint">
          Ligue ou desligue a tensão externa para observar o 5º elétron do fósforo.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "flex-end",
          }}
        >
          <button
            type="button"
            className={biasOn ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={biasOn}
            onClick={() => setBiasOn((v) => !v)}
          >
            Tensão (+ → −): {biasOn ? "LIGADA" : "DESLIGADA"}
          </button>
        </div>

        <svg
          viewBox="0 0 640 318"
          role="img"
          aria-label={`Cristal 3 por 3 dopado com fósforo (tipo N). Tensão ${biasOn ? "ligada: o quinto elétron livre desliza rumo ao polo positivo" : "desligada: o quinto elétron livre vaga ao redor do átomo de fósforo"}.`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="640" height="318" fill={PAPER} />

          <BiasElectrodes y={42} height={236} labelY={292} fieldY={22} biasOn={biasOn} />

          {/* Ligações covalentes e elétrons presos (estáticos e calmos) */}
          {bonds.map((b) => (
            <g key={b.key}>
              <line x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} stroke={RULE_STRONG} strokeWidth="1.5" />
              {b.e.map((pt, idx) => (
                <circle key={idx} cx={pt.x} cy={pt.y} r="3.6" fill={INK} />
              ))}
            </g>
          ))}

          {/* Guia discreto do corredor quando a tensão está ligada */}
          {biasOn && (
            <g opacity="0.32">
              <line x1="94" y1="114" x2="544" y2="114" stroke={ACCENT} strokeWidth="1.1" strokeDasharray="3 4" />
              <polyline points="101,110.5 93,114 101,117.5" fill="none" stroke={ACCENT} strokeWidth="1.2" />
            </g>
          )}

          {/* Átomos com fósforo (P) no centro */}
          <LatticeAtoms rowY={rowY} centerSymbol="P" highlightCenter />

          {/* 5º elétron livre (−) deslizando suavemente pelos corredores abertos */}
          <g>
            <Carrier x={0} y={0} kind="e" r={5.4} emphasis />
            <animateMotion
              key={biasOn ? "n-bias" : "n-free"}
              dur={biasOn ? "2.8s" : "7.2s"}
              repeatCount="indefinite"
              path={biasOn ? nElectronBiasPath : nElectronWanderPath}
            />
          </g>

          {/* Legenda */}
          <g>
            <circle cx="152" cy="303" r="3.6" fill={INK} />
            <text x="162" y="306" fontFamily={MONO} fontSize="8.4" fill={MUTED}>
              elétron preso na ligação
            </text>
            <circle cx="332" cy="303" r="5.2" fill={ACCENT} stroke={ACCENT_DEEP} strokeWidth="1.2" />
            <text x="342" y="306" fontFamily={MONO} fontSize="8.4" fill={MUTED}>
              5º elétron livre (−) do fósforo
            </text>
          </g>
        </svg>

        <div className={biasOn ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">TIPO N</span>
          {biasOn
            ? "Com a tensão ligada, o 5º elétron do fósforo (azul) não tem lugar nas ligações covalentes e desliza suavemente pelos corredores do cristal rumo ao polo positivo (+)."
            : "O fósforo tem cinco elétrons de valência: quatro fecham ligações com o silício e o quinto fica solto, vagando suavemente ao redor do átomo central."}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 5.16: Silício tipo P (boro)
   Caminho contínuo de saltos em arco (POLO − → Si → B → Si → POLO +):
   cada elétron (−) cai em uma vaga e já salta imediatamente para a próxima,
   sem pausas nem reinício visível.
   ========================================================================== */
export function SiliconTypePDiagram() {
  const [biasOn, setBiasOn] = useState(true);
  const rowY = (r: number) => (r === 0 ? 70 : r === 1 ? 174 : 266);
  const baseBonds = buildLatticeBonds(rowY);

  // Ajusta os pares de elétrons verticais entre a linha 0 e a linha 1
  // para abrir um corredor limpo acima dos átomos centrais durante os saltos em arco.
  const bonds = baseBonds.map((b) => {
    if (!b.key.startsWith("v-0-")) return b;
    return {
      ...b,
      e: [
        { x: b.x1, y: 105 },
        { x: b.x1, y: 117 },
      ] as [{ x: number; y: number }, { x: number; y: number }],
    };
  });

  // 6 vagas reais na linha central ligando POLO − (x=564) → Si(2) → B(1) → Si(0) → POLO + (x=76)
  const midY = rowY(1);
  const E_PLUS = 76;
  const E_MINUS = 564;
  const chainSlots = [116, 228, 268, 372, 412, 524] as const;

  // Caminho único contínuo em arcos: cada elétron aterrissa em uma vaga e já pula para a seguinte
  const fullHopPath = [
    `M ${E_MINUS} ${midY}`,
    `Q ${(E_MINUS + chainSlots[5]) / 2} ${midY - 38} ${chainSlots[5]} ${midY}`,
    `Q ${(chainSlots[5] + chainSlots[4]) / 2} ${midY - 68} ${chainSlots[4]} ${midY}`,
    `Q ${(chainSlots[4] + chainSlots[3]) / 2} ${midY - 38} ${chainSlots[3]} ${midY}`,
    `Q ${(chainSlots[3] + chainSlots[2]) / 2} ${midY - 68} ${chainSlots[2]} ${midY}`,
    `Q ${(chainSlots[2] + chainSlots[1]) / 2} ${midY - 38} ${chainSlots[1]} ${midY}`,
    `Q ${(chainSlots[1] + chainSlots[0]) / 2} ${midY - 68} ${chainSlots[0]} ${midY}`,
    `Q ${(chainSlots[0] + E_PLUS) / 2} ${midY - 38} ${E_PLUS} ${midY}`,
  ].join(" ");

  const electronCount = 5;
  const streamDur = 4.2;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 5.16 · SILÍCIO TIPO P</div>
          <h3 className="interactive-lab-title">Dopagem com boro (B): fluxo contínuo de saltos entre lacunas</h3>
        </div>
        <span className="interactive-lab-hint">
          Cada elétron (−) cai em uma vaga e já salta para a próxima, sem parar, do polo − até o polo +.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            justifyContent: "flex-end",
          }}
        >
          <button
            type="button"
            className={biasOn ? "editorial-btn editorial-btn--active" : "editorial-btn"}
            aria-pressed={biasOn}
            onClick={() => setBiasOn((v) => !v)}
          >
            Tensão (+ → −): {biasOn ? "LIGADA" : "DESLIGADA"}
          </button>
        </div>

        <svg
          viewBox="0 0 640 342"
          role="img"
          aria-label={`Cristal 3 por 3 dopado com boro (tipo P). Tensão ${biasOn ? "ligada: elétrons saltam continuamente de vaga em vaga para a esquerda, do polo negativo até o polo positivo, garantindo condução entre o polo positivo e o polo negativo" : "desligada: a lacuna permanece vazia ao lado do átomo de boro"}.`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="640" height="342" fill={PAPER} />

          <BiasElectrodes y={48} height={240} labelY={304} fieldY={18} biasOn={biasOn} />

          {/* Setas didáticas afastadas da grade quando a tensão está ligada */}
          {biasOn && (
            <g>
              <line x1="172" y1="36" x2="210" y2="36" stroke={INK} strokeWidth="1.2" />
              <polyline points="178,32.5 171,36 178,39.5" fill="none" stroke={INK} strokeWidth="1.2" />
              <text x="218" y="39" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={INK}>
                elétrons saltam sem parar para a esquerda (rumo ao polo +)
              </text>

              <text x="320" y="304" textAnchor="middle" fontFamily={MONO} fontSize="8.6" fontWeight="700" fill={ACCENT_DEEP}>
                elétrons saltam de vaga em vaga para conduzir entre polo + e polo − →
              </text>
            </g>
          )}

          {/* Ligações externas discretas conectando o cristal aos polos na linha central */}
          <line x1={E_PLUS} y1={midY} x2={176 - ATOM_R} y2={midY} stroke={RULE_STRONG} strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1={464 + ATOM_R} y1={midY} x2={E_MINUS} y2={midY} stroke={RULE_STRONG} strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Ligações covalentes e elétrons presos (omite linha central controlada pela cadeia) */}
          {bonds.map((b) => (
            <g key={b.key}>
              <line x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} stroke={RULE_STRONG} strokeWidth="1.5" />
              {b.e.map((pt, idx) => {
                if (!biasOn && b.key === "h-1-1" && idx === 0) return null;
                if (biasOn && (b.key === "h-1-0" || b.key === "h-1-1")) return null;
                return <circle key={idx} cx={pt.x} cy={pt.y} r="3.6" fill={INK} />;
              })}
            </g>
          ))}

          {/* Guia único contínuo em arcos atrás dos átomos e dos elétrons */}
          {biasOn && (
            <path
              d={fullHopPath}
              fill="none"
              stroke={ACCENT}
              strokeWidth="1.1"
              strokeDasharray="3 3.5"
              opacity="0.32"
            />
          )}

          {/* Átomos com boro (B) no centro */}
          <LatticeAtoms rowY={rowY} centerSymbol="B" highlightCenter />

          {/* Estado desligado: lacuna vazia fixa ao lado do boro */}
          {!biasOn && (
            <>
              <circle cx={chainSlots[0]} cy={midY} r="3.6" fill={INK} />
              <circle cx={chainSlots[5]} cy={midY} r="3.6" fill={INK} />
              <Carrier x={chainSlots[3]} y={midY} kind="h" r={7.2} emphasis />
            </>
          )}

          {/* Estado ligado: 6 lacunas estacionárias + 5 elétrons saltando continuamente em fluxo único */}
          {biasOn && (
            <g>
              {chainSlots.map((sx) => (
                <Carrier key={sx} x={sx} y={midY} kind="h" r={6.8} emphasis />
              ))}

              {Array.from({ length: electronCount }).map((_, i) => {
                const begin = `${(-i * (streamDur / electronCount)).toFixed(2)}s`;
                const dur = `${streamDur.toFixed(2)}s`;
                return (
                  <g key={`stream-${i}`}>
                    <Carrier x={0} y={0} kind="e" r={5.0} emphasis />
                    <animateMotion
                      dur={dur}
                      begin={begin}
                      repeatCount="indefinite"
                      path={fullHopPath}
                      calcMode="paced"
                    />
                    <animate
                      attributeName="opacity"
                      dur={dur}
                      begin={begin}
                      repeatCount="indefinite"
                      values="0;1;1;0"
                      keyTimes="0;0.04;0.96;1"
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* Legenda */}
          <g>
            <circle cx="118" cy="326" r="3.6" fill={INK} />
            <text x="128" y="329" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
              elétron preso
            </text>
            <circle cx="232" cy="326" r="5" fill={ACCENT} stroke={ACCENT_DEEP} strokeWidth="1.2" />
            <text x="242" y="329" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
              elétron que salta (−)
            </text>
            <circle cx="386" cy="326" r="5.2" fill={PAPER} stroke={ACCENT_DEEP} strokeWidth="1.3" strokeDasharray="2.2 1.5" />
            <text x="396" y="329" fontFamily={MONO} fontSize="8.2" fill={MUTED}>
              lacuna vazia (+)
            </text>
          </g>
        </svg>

        <div className={biasOn ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">TIPO P</span>
          {biasOn
            ? "Com a tensão ligada, elétrons (−) saltam continuamente de vaga em vaga ao longo da fileira, conduzindo a corrente entre o polo + e o polo − sem pausas."
            : "O boro tem apenas três elétrons de valência, deixando uma ligação incompleta (lacuna) vazia ao lado do átomo central."}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   Componente compartilhado de corte MOSFET (Figuras 5.17 e 5.18)
   Geometria rigorosa em viewBox="0 0 680 356", sem sobreposições.
   ========================================================================== */
function MosCutawayBase({
  kind,
  step,
  onStep,
}: {
  kind: "n" | "p";
  step: 1 | 2 | 3;
  onStep: (s: 1 | 2 | 3) => void;
}) {
  const uid = useSvgId(kind === "n" ? "nmos" : "pmos");
  const isN = kind === "n";

  // Etapa 1: Gate desligado (sem campo, sem canal, lâmpada apagada)
  // Etapa 2: Gate ligado formando o canal (atrai minoritários ↑, repele majoritários ↓)
  // Etapa 3: Canal formado conduzindo (6 portadores fluindo + lâmpada acesa)
  const gateActive = step >= 2;
  const conducting = step === 3;
  const gateOn = isN ? gateActive : !gateActive;
  const gateLabel = gateOn ? "Gate = 1 (3,3 V)" : "Gate = 0 (0 V)";

  // Coordenadas exatas da seção transversal (viewBox 680 × 384)
  const subTop = 186;
  const subBot = 350;
  const sX1 = 104;
  const sX2 = 220;
  const dX1 = 460;
  const dX2 = 576;
  const chX1 = sX2;
  const chX2 = dX1;
  const sContactX = 162;
  const dContactX = 518;
  const channelCarrierX = [244, 282, 320, 358, 396, 436] as const;
  const channelMidY = subTop + 11;
  const channelPath = `M ${chX1 - 10} ${channelMidY} L ${chX2 + 10} ${channelMidY}`;
  const flowDuration = 1.65;

  // Lâmpada PetzoldBulb à direita (escala 0,62 → terminais exatos em cx ± 3,1)
  const bulbCx = 604;
  const bulbBaseY = 112;
  const bulbScale = 0.62;
  const bulbLeftX = bulbCx - 3.1;
  const bulbRightX = bulbCx + 3.1;

  const regionLetter = isN ? "N" : "P";
  const substrateLetter = isN ? "P" : "N";
  const minority: "e" | "h" = isN ? "e" : "h";
  const majority: "e" | "h" = isN ? "h" : "e";

  // 6 portadores em repouso nas ilhas de Source e Drain (presentes nas 3 etapas).
  // Na etapa 2, o canal azul e os 6 portadores emergem juntos por trás do Source
  // (x = 220 → 460) uma única vez e travam alinhados sob o óxido.
  const sourceRest: [number, number][] = [
    [128, 204],
    [162, 204],
    [196, 204],
  ];
  const drainRest: [number, number][] = [
    [484, 204],
    [518, 204],
    [552, 204],
  ];

  // Portadores majoritários do substrato (se afastam suavemente para baixo na etapa 2 e 3)
  const subCarriers: [number, number, number][] = [
    // Flanco esquerdo (sob Source, estacionários)
    [114, 260, 260],
    [154, 268, 268],
    [196, 260, 260],
    [126, 294, 294],
    [172, 302, 302],
    [208, 316, 316],
    // Flanco direito (sob Drain, estacionários)
    [480, 260, 260],
    [522, 268, 268],
    [564, 260, 260],
    [494, 296, 296],
    [542, 300, 300],
    [574, 326, 326],
    // Região central superior (repelidos abaixo da zona de depleção y = 282 nas Etapas 2 e 3)
    [242, 218, 294],
    [280, 232, 302],
    [318, 218, 294],
    [360, 232, 302],
    [398, 218, 294],
    [438, 232, 302],
    // Região central inferior (repelidos para a base do substrato)
    [254, 260, 314],
    [294, 274, 320],
    [338, 262, 316],
    [378, 274, 326],
    [418, 260, 318],
    [452, 286, 330],
  ];

  const eyebrow = isN ? "FIGURA 5.17 · TRANSISTOR nMOS EM AÇÃO" : "FIGURA 5.18 · TRANSISTOR pMOS EM AÇÃO";
  const title = isN
    ? "Gate em nível alto forma o canal de elétrons"
    : "Gate em nível baixo forma o canal de lacunas";

  const stepButtons: { id: 1 | 2 | 3; label: string }[] = [
    { id: 1, label: isN ? "1 · Gate = 0 (Aberta)" : "1 · Gate = 1 (Aberta)" },
    { id: 2, label: "2 · Atrai e repele" },
    { id: 3, label: "3 · Conduz (Lâmpada)" },
  ];

  const readoutText = isN
    ? step === 1
      ? "Com Gate = 0 (0 V), não há campo no óxido. Nas fronteiras onde as ilhas Tipo N encostam no substrato Tipo P, forma-se uma barreira isolante (junção N–P) que bloqueia a passagem entre source e drain. O substrato tem apenas lacunas (+)."
      : step === 2
        ? "Com Gate = 1 (3,3 V), a placa fica positiva (+). Seu campo elétrico vertical atravessa o óxido (SiO₂), puxa elétrons (−) a partir do source (em 0 V) para formar o canal sob o óxido e empurra as lacunas (+) do substrato para baixo."
        : "O campo vertical do gate mantém os elétrons presos sob o óxido (I_gate = 0), formando o canal. Já na horizontal, a tensão mais positiva no drain puxa esses elétrons de source → drain e acende a lâmpada."
    : step === 1
      ? "Com Gate = 1 (3,3 V), o gate está no mesmo nível do source (VDD). Nas fronteiras onde as ilhas Tipo P encostam no substrato Tipo N, a barreira isolante (junção P–N) bloqueia a passagem. O substrato tem apenas elétrons (−)."
      : step === 2
        ? "Com Gate = 0 (0 V), a placa fica negativa (−) em relação ao source (VDD). Seu campo vertical atravessa o óxido (SiO₂), puxa lacunas (+) a partir do source para formar o canal sob o óxido e empurra elétrons (−) do substrato para baixo."
        : "O campo vertical do gate mantém as lacunas presas sob o óxido (I_gate = 0). Na horizontal, a diferença entre source (VDD) e drain faz as lacunas fluírem de source → drain e acende a lâmpada.";

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">{eyebrow}</div>
          <h3 className="interactive-lab-title">{title}</h3>
        </div>
        <span className="interactive-lab-hint">
          Avance as 3 etapas para ver atração, repulsão e condução.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          className="interactive-controls"
          style={{
            marginTop: 0,
            paddingTop: 0,
            borderTop: "none",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
            gap: "0.5rem",
          }}
        >
          {stepButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              className={step === btn.id ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={step === btn.id}
              onClick={() => onStep(btn.id)}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <svg
          viewBox="0 0 680 384"
          role="img"
          aria-label={`Corte transversal de um transistor ${isN ? "nMOS" : "pMOS"} com ${gateLabel}, etapa ${step}. ${readoutText.replace(/_/g, " ")}`}
          style={{ width: "100%", height: "auto", display: "block", marginTop: "0.45rem" }}
        >
          <defs>
            <clipPath id={`${uid}-chclip`}>
              <rect x={chX1} y={subTop} width={chX2 - chX1} height="24" />
            </clipPath>
          </defs>

          <rect x="0" y="0" width="680" height="384" fill={PAPER} />

          {/* Mini-quadro SÍMBOLO sincronizado no canto superior esquerdo */}
          <g>
            <rect
              x="16"
              y="14"
              width="108"
              height="68"
              fill={PAPER_SUBTLE}
              stroke={conducting ? ACCENT : RULE_STRONG}
              strokeWidth="1.1"
            />
            <text x="24" y="27" fontFamily={MONO} fontSize="7" fontWeight="700" fill={MUTED} letterSpacing="0.06em">
              {isN ? "SÍMBOLO nMOS" : "SÍMBOLO pMOS"}
            </text>
            <line x1="72" y1="36" x2="72" y2="70" stroke={conducting ? ACCENT_DEEP : INK} strokeWidth="1.8" />
            <line x1="72" y1="42" x2="90" y2="42" stroke={conducting ? ACCENT_DEEP : INK} strokeWidth="1.4" />
            <line x1="72" y1="64" x2="90" y2="64" stroke={conducting ? ACCENT_DEEP : INK} strokeWidth="1.4" />
            <line x1="90" y1="42" x2="90" y2="34" stroke={conducting ? ACCENT_DEEP : INK} strokeWidth="1.4" />
            <line x1="90" y1="64" x2="90" y2="74" stroke={conducting ? ACCENT_DEEP : INK} strokeWidth="1.4" />
            <line x1="65" y1="38" x2="65" y2="68" stroke={gateActive ? ACCENT_DEEP : INK} strokeWidth="1.8" />
            {isN ? (
              <line x1="40" y1="53" x2="65" y2="53" stroke={gateActive ? ACCENT_DEEP : INK} strokeWidth="1.4" />
            ) : (
              <>
                <circle cx="60" cy="53" r="3.6" fill={PAPER} stroke={gateActive ? ACCENT_DEEP : INK} strokeWidth="1.4" />
                <line x1="40" y1="53" x2="56.4" y2="53" stroke={gateActive ? ACCENT_DEEP : INK} strokeWidth="1.4" />
              </>
            )}
            <text x="36" y="56" textAnchor="end" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={gateActive ? ACCENT_DEEP : MUTED}>
              G
            </text>
            <text x="116" y="75" textAnchor="end" fontFamily={MONO} fontSize="6.6" fontWeight="700" fill={conducting ? ACCENT_DEEP : MUTED}>
              {conducting ? "ON" : gateActive ? "CANAL" : "OFF"}
            </text>
          </g>

          {/* ==================== FIAÇÃO EXTERNA (corrente convencional VDD → GND) ==================== */}
          {isN ? (
            <>
              <AnimatedWire
                d={`M 646 52 L 646 126 L ${bulbRightX.toFixed(1)} 126 L ${bulbRightX.toFixed(1)} ${bulbBaseY}`}
                active={conducting}
                flowing={conducting}
                width={1.95}
              />
              <AnimatedWire
                d={`M ${bulbLeftX.toFixed(1)} ${bulbBaseY} L ${bulbLeftX.toFixed(1)} 126 L ${dContactX} 126 L ${dContactX} 174`}
                active={conducting}
                flowing={conducting}
                width={1.95}
              />
              <AnimatedWire
                d={`M ${sContactX} 174 L ${sContactX} 126 L 62 126 L 62 152`}
                active={conducting}
                flowing={conducting}
                width={1.95}
              />
              <PetzoldGround cx={62} y={152} active={conducting} />
              <text x="646" y="41" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={conducting ? ACCENT_DEEP : INK}>
                VDD
              </text>
            </>
          ) : (
            <>
              <AnimatedWire
                d={`M 62 106 L 62 126 L ${sContactX} 126 L ${sContactX} 174`}
                active={conducting}
                flowing={conducting}
                width={1.95}
              />
              <text x="62" y="98" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={conducting ? ACCENT_DEEP : INK}>
                VDD
              </text>
              <AnimatedWire
                d={`M ${dContactX} 174 L ${dContactX} 126 L ${bulbLeftX.toFixed(1)} 126 L ${bulbLeftX.toFixed(1)} ${bulbBaseY}`}
                active={conducting}
                flowing={conducting}
                width={1.95}
              />
              <AnimatedWire
                d={`M ${bulbRightX.toFixed(1)} ${bulbBaseY} L ${bulbRightX.toFixed(1)} 126 L 646 126 L 646 156`}
                active={conducting}
                flowing={conducting}
                width={1.95}
              />
              <PetzoldGround cx={646} y={156} active={conducting} />
            </>
          )}
          <PetzoldBulb cx={bulbCx} baseY={bulbBaseY} lit={conducting} scale={bulbScale} />
          <text x={sContactX} y="116" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
            Source (S)
          </text>
          <text x={dContactX} y="116" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={INK}>
            Drain (D)
          </text>

          {/* ==================== TERMINAL GATE + BADGE I_gate = 0 ==================== */}
          <line x1="340" y1="144" x2="340" y2="40" stroke={gateActive ? ACCENT : INK} strokeWidth="2" />
          <text x="340" y="28" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={gateActive ? ACCENT_DEEP : INK}>
            {gateLabel}
          </text>

          <line x1="340" y1="78" x2="356" y2="78" stroke={RULE_STRONG} strokeWidth="1.2" />
          <rect
            x="356"
            y="66"
            width="144"
            height="24"
            rx="3"
            fill={PAPER_SUBTLE}
            stroke={RULE_STRONG}
            strokeWidth="1"
          />
          <text x="428" y="81" textAnchor="middle" fontFamily={MONO} fontSize="8.2" fontWeight="700" fill={INK}>
            {renderSvgText("I_gate = 0 (óxido isola)")}
          </text>

          {/* ==================== SUBSTRATO (y = 186..350) ==================== */}
          <rect x="88" y={subTop} width="504" height={subBot - subTop} fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.3" />
          <text x="100" y="340" fontFamily={MONO} fontSize="8.4" fill={MUTED}>
            substrato tipo {substrateLetter} (ligado ao {isN ? "GND" : "VDD"})
          </text>

          {/* Zona de depleção (empurrada livre de portadores majoritários) */}
          <rect
            x={chX1}
            y={subTop}
            width={chX2 - chX1}
            height={gateActive ? 96 : 0}
            fill={PAPER}
            fillOpacity={gateActive ? 0.65 : 0}
            stroke={MUTED}
            strokeWidth="0.9"
            strokeDasharray="3 3"
            style={{
              opacity: gateActive ? 1 : 0,
              transition: "height 0.45s ease, opacity 0.3s ease",
            }}
          />

          {/* Portadores majoritários do substrato repelidos fisicamente para baixo */}
          {subCarriers.map(([x, yRest, yRepelled], i) => {
            const shiftY = gateActive ? yRepelled - yRest : 0;
            return (
              <g
                key={i}
                style={{
                  transform: `translateY(${shiftY}px)`,
                  transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <Carrier x={x} y={yRest} kind={majority} r={4.8} />
              </g>
            );
          })}

          {/* ==================== CANAL CONDUTOR (atrás das bordas N/P) ==================== */}
          {/* Etapa 2: canal azul + 6 portadores alinhados sob o óxido (estático, sem animação de entrada) */}
          {step === 2 && (
            <g clipPath={`url(#${uid}-chclip)`}>
              <g>
                <rect
                  x={chX1}
                  y={subTop}
                  width={chX2 - chX1}
                  height="22"
                  fill={ACCENT}
                  opacity="0.52"
                />
                {channelCarrierX.map((cx) => (
                  <Carrier key={cx} x={cx} y={channelMidY} kind={minority} r={5.4} emphasis />
                ))}
              </g>
            </g>
          )}

          {/* Etapa 3: canal cheio estático + 6 portadores fluindo por trás das ilhas N/P */}
          {step === 3 && (
            <>
              <rect
                x={chX1}
                y={subTop}
                width={chX2 - chX1}
                height="22"
                fill={ACCENT}
                opacity="0.52"
              />
              <g clipPath={`url(#${uid}-chclip)`}>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <g key={i}>
                    <Carrier x={0} y={0} kind={minority} r={5.5} emphasis />
                    <animateMotion
                      dur={`${flowDuration.toFixed(2)}s`}
                      begin={`${(-i * (flowDuration / 6)).toFixed(2)}s`}
                      repeatCount="indefinite"
                      path={channelPath}
                    />
                  </g>
                ))}
              </g>
            </>
          )}

          {/* Ilhas de Source e Drain */}
          {[
            [sX1, sX2],
            [dX1, dX2],
          ].map(([x1, x2], i) => (
            <g key={i}>
              <path
                d={`M ${x1} ${subTop} L ${x1} ${subTop + 42} Q ${x1} ${subTop + 54} ${x1 + 12} ${subTop + 54} L ${x2 - 12} ${subTop + 54} Q ${x2} ${subTop + 54} ${x2} ${subTop + 42} L ${x2} ${subTop}`}
                fill={ACCENT_WASH}
                stroke={INK}
                strokeWidth="1.2"
              />
              <text x={(x1 + x2) / 2} y={subTop + 46} textAnchor="middle" fontFamily={MONO} fontSize="10" fontWeight="700" fill={ACCENT_DEEP}>
                {regionLetter}
              </text>
              {[18, 98].map((dx) => (
                <Carrier key={dx} x={x1 + dx} y={subTop + 38} kind={minority} r={4.4} />
              ))}
            </g>
          ))}

          {/* Contorno tracejado sutil das barreiras N–P / P–N na Etapa 1 (aberta) */}
          {step === 1 && (
            <g opacity="0.72">
              <path
                d={`M ${sX1 - 6} ${subTop + 2} L ${sX1 - 6} ${subTop + 44} Q ${sX1 - 6} ${subTop + 60} ${sX1 + 10} ${subTop + 60} L ${sX2 - 10} ${subTop + 60} Q ${sX2 + 6} ${subTop + 60} ${sX2 + 6} ${subTop + 44} L ${sX2 + 6} ${subTop + 2}`}
                fill="none"
                stroke={MUTED}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <path
                d={`M ${dX1 - 6} ${subTop + 2} L ${dX1 - 6} ${subTop + 44} Q ${dX1 - 6} ${subTop + 60} ${dX1 + 10} ${subTop + 60} L ${dX2 - 10} ${subTop + 60} Q ${dX2 + 6} ${subTop + 60} ${dX2 + 6} ${subTop + 44} L ${dX2 + 6} ${subTop + 2}`}
                fill="none"
                stroke={MUTED}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            </g>
          )}

          {/* Contatos metálicos de Source e Drain */}
          <rect x={sContactX - 17} y="174" width="34" height="12" fill={INK} />
          <rect x={dContactX - 17} y="174" width="34" height="12" fill={INK} />

          {/* Etapa 1: aviso de barreira isolante N–P / P–N */}
          {step === 1 && (
            <text x="340" y={subTop + 18} textAnchor="middle" fontFamily={MONO} fontSize="7.5" fontWeight="700" fill={MUTED} letterSpacing="0.04em">
              {isN ? "barreira N–P · substrato bloqueia" : "barreira P–N · substrato bloqueia"}
            </text>
          )}

          {/* Etapa 2: rótulos nítidos de atração (↑) e repulsão (↓) na zona de depleção */}
          {step === 2 && (
            <g>
              <text x="340" y="228" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={ACCENT_DEEP}>
                {isN
                  ? "+ puxa elétrons (−) do source para o canal ↑"
                  : "− puxa lacunas (+) do source para o canal ↑"}
              </text>

              {[268, 340, 412].map((rx) => (
                <g key={rx} stroke={MUTED} strokeWidth="1.2" fill="none" className="circuit-mag-pulse">
                  <line x1={rx} y1="238" x2={rx} y2="256" strokeDasharray="2 2" />
                  <polyline points={`${rx - 3},252 ${rx},257 ${rx + 3},252`} />
                </g>
              ))}

              <text x="340" y="272" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={MUTED}>
                {isN ? "+ repele lacunas (+) ↓" : "− repele elétrons (−) ↓"}
              </text>
            </g>
          )}

          {/* Etapa 3: duas forças simultâneas (vertical mantém o canal + horizontal empurra S → D) */}
          {step === 3 && (
            <g>
              <text x="340" y="224" textAnchor="middle" fontFamily={MONO} fontSize="7.6" fontWeight="700" fill={ACCENT_DEEP}>
                {isN ? "+ mantém elétrons sob o óxido ↑" : "− mantém lacunas sob o óxido ↑"}
              </text>

              <g className="circuit-mag-pulse" stroke={ACCENT_DEEP} strokeWidth="1.25" fill="none">
                <line x1="286" y1="238" x2="394" y2="238" strokeDasharray="3 2.5" />
                <polyline points="389,234.5 395,238 389,241.5" />
              </g>

              <text x="340" y="252" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={ACCENT_DEEP}>
                empurra na horizontal (S → D)
              </text>

              <text x="340" y="272" textAnchor="middle" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={MUTED}>
                {isN ? "+ repele lacunas (+) ↓" : "− repele elétrons (−) ↓"}
              </text>
            </g>
          )}

          {/* Portadores em repouso dentro das ilhas S e D (presentes nas 3 etapas sem piscar) */}
          <g opacity={step === 1 ? 1 : 0.7} style={{ transition: "opacity 0.25s ease" }}>
            {[...sourceRest, ...drainRest].map(([rx, ry], i) => (
              <Carrier key={`island-rest-${i}`} x={rx} y={ry} kind={minority} r={4.5} />
            ))}
          </g>

          {/* ==================== ÓXIDO ISOLANTE (SiO₂) ==================== */}
          <rect x={chX1} y="166" width={chX2 - chX1} height="20" fill={RULE} stroke={INK} strokeWidth="1" />
          <text x={chX2 + 5} y="174" fontFamily={MONO} fontSize="7.4" fontWeight="700" fill={MUTED}>
            Óxido
          </text>
          <text x={chX2 + 5} y="183" fontFamily={MONO} fontSize="7.2" fill={MUTED}>
            (SiO₂)
          </text>

          {/* ==================== PLACA DE GATE (y = 144..166) ==================== */}
          <rect
            x={chX1 + 8}
            y="144"
            width={chX2 - chX1 - 16}
            height="22"
            fill={gateActive ? ACCENT : INK}
            style={{ transition: "fill 0.22s ease" }}
          />
          {gateActive &&
            [0, 1, 2, 3, 4].map((i) => (
              <text
                key={i}
                x={chX1 + 38 + i * 41}
                y="159"
                textAnchor="middle"
                fontFamily={MONO}
                fontSize="11.5"
                fontWeight="700"
                fill={PAPER}
              >
                {isN ? "+" : "−"}
              </text>
            ))}

          {/* 5 setas de atração apontando PARA CIMA através do óxido (puxando os portadores!) */}
          {gateActive && (
            <g className="circuit-mag-pulse">
              {[0, 1, 2, 3, 4].map((i) => {
                const x = chX1 + 38 + i * 41;
                return (
                  <g key={i} stroke={ACCENT_DEEP} strokeWidth="1.25" fill="none">
                    <line x1={x} y1="194" x2={x} y2="168" strokeDasharray="2.2 2" />
                    <polyline points={`${x - 3},172 ${x},166 ${x + 3},172`} />
                  </g>
                );
              })}
            </g>
          )}

          {/* Resumo na base do SVG */}
          <text x="340" y="372" textAnchor="middle" fontFamily={MONO} fontSize="9" fontWeight="700" fill={gateActive ? ACCENT_DEEP : MUTED}>
            {renderSvgText(
              step === 1
                ? "etapa 1: chave aberta · sem canal condutor · corrente no gate = 0"
                : step === 2
                  ? isN
                    ? "etapa 2: placa + puxa elétrons (−) do source ao canal ↑ e repele lacunas (+) ↓"
                    : "etapa 2: placa − puxa lacunas (+) do source ao canal ↑ e repele elétrons (−) ↓"
                  : isN
                    ? "etapa 3: chave fechada · elétrons fluem de source → drain · I_gate = 0"
                    : "etapa 3: chave fechada · lacunas fluem de source → drain · I_gate = 0"
            )}
          </text>
        </svg>

        <div className={gateActive ? "lab-readout lab-readout--alert" : "lab-readout"} aria-live="polite">
          <span className="lab-readout-tag">
            {step === 1 ? "ETAPA 1 · ABERTA" : step === 2 ? "ETAPA 2 · ATRAI E REPELE" : "ETAPA 3 · CONDUZINDO"}
          </span>
          {renderRichText(readoutText)}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 5.17: Transistor nMOS em ação (inicia na Etapa 3: conduzindo)
   ========================================================================== */
export function NmosCutawayDiagram() {
  const [step, setStep] = useState<1 | 2 | 3>(3);
  return <MosCutawayBase kind="n" step={step} onStep={setStep} />;
}

/* ==========================================================================
   FIGURA 5.18: Transistor pMOS em ação (inicia na Etapa 3: conduzindo)
   ========================================================================== */
export function PmosCutawayDiagram() {
  const [step, setStep] = useState<1 | 2 | 3>(3);
  return <MosCutawayBase kind="p" step={step} onStep={setStep} />;
}

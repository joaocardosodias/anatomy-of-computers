import { useState } from "react";
import {
  ACCENT,
  ACCENT_DEEP,
  ACCENT_WASH,
  ArrowHead,
  INK,
  MONO,
  MUTED,
  PAPER,
  PAPER_SUBTLE,
  RULE,
  RULE_STRONG,
} from "../diagrams/diagramTheme";
import {
  AndGate,
  Junction,
  NorGate,
  NotGate,
  SignalDot,
  Wire,
} from "../diagrams/LogicGates";

type Bit = 0 | 1;

/* ==========================================================================
   FIGURA 7.5 · Laboratório Interativo de SR Latch e D Latch
   ========================================================================== */

export function SrAndDLatchLab() {
  const [mode, setMode] = useState<"sr" | "d">("sr");
  const [s, setS] = useState<Bit>(1);
  const [r, setR] = useState<Bit>(0);
  const [srStoredQ, setSrStoredQ] = useState<Bit>(1);

  const [dIn, setDIn] = useState<Bit>(1);
  const [clk, setClk] = useState<Bit>(1);
  const [dStoredQ, setDStoredQ] = useState<Bit>(1);

  const handleSrChange = (nextS: Bit, nextR: Bit) => {
    setS(nextS);
    setR(nextR);
    if (nextS === 1 && nextR === 0) setSrStoredQ(1);
    else if (nextS === 0 && nextR === 1) setSrStoredQ(0);
  };

  const handleDChange = (nextD: Bit) => {
    setDIn(nextD);
    if (clk === 1) setDStoredQ(nextD);
  };

  const handleClkChange = (nextClk: Bit) => {
    setClk(nextClk);
    if (nextClk === 1) setDStoredQ(dIn);
  };

  const isForbidden = mode === "sr" && s === 1 && r === 1;
  const qOut: Bit = mode === "sr" ? (isForbidden ? 0 : srStoredQ) : dStoredQ;
  const qBarOut: Bit =
    mode === "sr"
      ? isForbidden
        ? 0
        : ((1 - srStoredQ) as Bit)
      : ((1 - dStoredQ) as Bit);

  // Sinais internos do D latch
  const dEffS: Bit = clk === 1 && dIn === 1 ? 1 : 0;
  const dEffR: Bit = clk === 1 && dIn === 0 ? 1 : 0;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 7.5 · LATCHES SR E D</div>
          <h3 className="interactive-lab-title">
            Memória por realimentação cruzada e transparência em nível alto
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Alterne entre SR e D Latch para observar retenção, estado proibido e transparência.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.65rem",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            <button
              type="button"
              className={mode === "sr" ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={mode === "sr"}
              onClick={() => setMode("sr")}
            >
              SR Latch (NOR)
            </button>
            <button
              type="button"
              className={mode === "d" ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={mode === "d"}
              onClick={() => setMode("d")}
            >
              D Latch (com CLK)
            </button>
          </div>

          {mode === "sr" ? (
            <div style={{ display: "flex", gap: "0.65rem", alignItems: "center" }}>
              <span style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>S (Set):</span>
              <button
                type="button"
                className={`bit-toggle bit-toggle--md bit-toggle--accent${s === 1 ? " bit-toggle--one" : ""}`}
                aria-pressed={s === 1}
                onClick={() => handleSrChange(s === 1 ? 0 : 1, r)}
              >
                {s}
              </button>
              <span style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>R (Reset):</span>
              <button
                type="button"
                className={`bit-toggle bit-toggle--md bit-toggle--accent${r === 1 ? " bit-toggle--one" : ""}`}
                aria-pressed={r === 1}
                onClick={() => handleSrChange(s, r === 1 ? 0 : 1)}
              >
                {r}
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "0.65rem", alignItems: "center" }}>
              <span style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>D (Dado):</span>
              <button
                type="button"
                className={`bit-toggle bit-toggle--md bit-toggle--accent${dIn === 1 ? " bit-toggle--one" : ""}`}
                aria-pressed={dIn === 1}
                onClick={() => handleDChange(dIn === 1 ? 0 : 1)}
              >
                {dIn}
              </button>
              <span style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>CLK (Enable):</span>
              <button
                type="button"
                className={`bit-toggle bit-toggle--md bit-toggle--accent${clk === 1 ? " bit-toggle--one" : ""}`}
                aria-pressed={clk === 1}
                onClick={() => handleClkChange(clk === 1 ? 0 : 1)}
              >
                {clk}
              </button>
            </div>
          )}
        </div>

        <svg
          viewBox="0 0 680 288"
          className="diagram-svg"
          role="img"
          aria-label={
            mode === "sr"
              ? `SR Latch com S=${s} e R=${r}. Saídas Q=${qOut} e ¬Q=${qBarOut}.`
              : `D Latch com D=${dIn} e CLK=${clk}. Saídas Q=${qOut} e ¬Q=${qBarOut}.`
          }
          style={{ marginTop: "0.55rem" }}
        >
          <rect x="0" y="0" width="680" height="288" fill={PAPER} />

          {mode === "sr" ? (
            <g>
              {/* Entradas R (topo) e S (base) em largura ampliada */}
              <Wire d="M 104 72 L 264 72" active={r === 1} />
              <Wire d="M 104 214 L 264 214" active={s === 1} />
              <SignalDot x={90} y={72} value={r} label="R" align="end" labelOffset={18} />
              <SignalDot x={90} y={214} value={s} label="S" align="end" labelOffset={18} />

              {/* Realimentação cruzada ampla (NOR pinos em cy±10) */}
              <Wire d="M 432 82 L 432 118 L 222 162 L 222 194 L 264 194" active={qOut === 1} />
              <Wire d="M 432 204 L 432 168 L 222 124 L 222 92 L 264 92" active={qBarOut === 1} halo />

              <NorGate x={264} y={82} w={64} h={44} bubbleR={4.8} strokeWidth={1.7} fontSize={9.5} active={qOut === 1} label="NOR1" />
              <NorGate x={264} y={204} w={64} h={44} bubbleR={4.8} strokeWidth={1.7} fontSize={9.5} active={qBarOut === 1} label="NOR2" />

              <Wire d="M 328 82 L 566 82" active={qOut === 1} />
              <Junction x={432} y={82} active={qOut === 1} r={3.2} />
              <SignalDot x={578} y={82} value={qOut} label="Q" align="start" labelOffset={18} />

              <Wire d="M 328 204 L 566 204" active={qBarOut === 1} />
              <Junction x={432} y={204} active={qBarOut === 1} r={3.2} />
              <SignalDot x={578} y={204} value={qBarOut} label="¬Q" align="start" labelOffset={18} />
            </g>
          ) : (
            <g>
              {/* D -> AND_S e NOT -> AND_R */}
              <Wire d="M 80 77 L 208 77" active={dIn === 1} />
              <Junction x={112} y={77} active={dIn === 1} r={3} />
              <Wire d="M 112 77 L 112 213 L 132 213" active={dIn === 1} />
              <NotGate x={132} y={213} w={34} h={24} bubbleR={3.8} strokeWidth={1.6} active={dIn === 0} />
              <Wire d="M 166 213 L 208 213" active={dIn === 0} />

              {/* CLK -> entradas de ambos ANDs */}
              <Wire d="M 80 145 L 188 145" active={clk === 1} />
              <Junction x={188} y={145} active={clk === 1} r={3} />
              <Wire d="M 188 145 L 188 95 L 208 95" active={clk === 1} />
              <Wire d="M 188 145 L 188 195 L 208 195" active={clk === 1} />

              <SignalDot x={68} y={77} value={dIn} label="D" align="end" labelOffset={16} />
              <SignalDot x={68} y={145} value={clk} label="CLK" align="end" labelOffset={16} />

              {/* Portas AND grandes (w=46, h=34) */}
              <AndGate x={208} y={86} w={46} h={34} strokeWidth={1.6} fontSize={9.2} active={dEffS === 1} label="S" />
              <AndGate x={208} y={204} w={46} h={34} strokeWidth={1.6} fontSize={9.2} active={dEffR === 1} label="R" />

              {/* Conexão AND -> NOR e realimentação cruzada ampla (NOR pinos em cy±9) */}
              <Wire d="M 254 86 L 348 86" active={dEffS === 1} />
              <Wire d="M 254 204 L 348 204" active={dEffR === 1} />

              <Wire d="M 484 95 L 484 128 L 312 162 L 312 186 L 348 186" active={qBarOut === 1} />
              <Wire d="M 484 195 L 484 162 L 312 128 L 312 104 L 348 104" active={qOut === 1} halo />

              <NorGate x={348} y={95} w={56} h={40} bubbleR={4.4} strokeWidth={1.65} fontSize={9} active={qBarOut === 1} label="NOR1" />
              <NorGate x={348} y={195} w={56} h={40} bubbleR={4.4} strokeWidth={1.65} fontSize={9} active={qOut === 1} label="NOR2" />

              <Wire d="M 404 95 L 574 95" active={qBarOut === 1} />
              <Junction x={484} y={95} active={qBarOut === 1} r={3} />
              <SignalDot x={586} y={95} value={qBarOut} label="¬Q" align="start" labelOffset={18} />

              <Wire d="M 404 195 L 574 195" active={qOut === 1} />
              <Junction x={484} y={195} active={qOut === 1} r={3} />
              <SignalDot x={586} y={195} value={qOut} label="Q" align="start" labelOffset={18} />
            </g>
          )}
        </svg>

        <div
          className={isForbidden ? "lab-readout lab-readout--alert" : "lab-readout"}
          aria-live="polite"
        >
          {mode === "sr" ? (
            isForbidden ? (
              <>
                <span className="lab-readout-tag">ESTADO PROIBIDO · S=1, R=1</span>
                Ambas as portas NOR recebem entrada <code>1</code>, forçando{" "}
                <strong>Q = 0 e ¬Q = 0</strong>. Este simulador exibe apenas o estado forçado{" "}
                <code>Q = ¬Q = 0</code>, não a corrida física de liberação quando{" "}
                <code>S</code> e <code>R</code> retornam simultaneamente a <code>0</code>.
              </>
            ) : s === 0 && r === 0 ? (
              <>
                <span className="lab-readout-tag">{`RETENÇÃO · Q=${qOut}`}</span>
                Com <code>S=0</code> e <code>R=0</code>, a realimentação mantém{" "}
                <strong>Q = {qOut}</strong> e <strong>¬Q = {qBarOut}</strong> estáveis sem depender das entradas.
              </>
            ) : s === 1 ? (
              <>
                <span className="lab-readout-tag">SET · Q=1</span>
                <code>S=1</code> força <strong>¬Q = 0</strong>, que realimenta a porta superior para gravar <strong>Q = 1</strong>.
              </>
            ) : (
              <>
                <span className="lab-readout-tag">RESET · Q=0</span>
                <code>R=1</code> força <strong>Q = 0</strong>, que realimenta a porta inferior para gravar <strong>¬Q = 1</strong>.
              </>
            )
          ) : clk === 1 ? (
            <>
              <span className="lab-readout-tag">{`TRANSPARENTE (CLK=1) · Q = D = ${qOut}`}</span>
              Com <code>CLK = 1</code>, as portas AND habilitam a escrita e qualquer alteração em <code>D</code> altera <strong>Q</strong> imediatamente.
            </>
          ) : (
            <>
              <span className="lab-readout-tag">{`TRAVADO (CLK=0) · Q = ${qOut}`}</span>
              Com <code>CLK = 0</code>, ambas as portas AND entregam <code>0</code> ao núcleo NOR: <code>D = {dIn}</code> fica bloqueado e <strong>Q = {qOut}</strong> é preservado.
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 7.8 · Flip-Flop Master-Slave vs. Contador Síncrono de 4 bits
   ========================================================================== */

export function EdgeFlipFlopLab() {
  const [mode, setMode] = useState<"ff" | "counter">("ff");

  // Modo 1: Master-Slave
  const [dVal, setDVal] = useState<Bit>(1);
  const [clk, setClk] = useState<Bit>(0);
  const [masterQ, setMasterQ] = useState<Bit>(1);
  const [slaveQ, setSlaveQ] = useState<Bit>(0);

  // Modo 2: Contador 4 bits
  const [count, setCount] = useState<number>(3);
  const [en, setEn] = useState<Bit>(1);
  const [rst, setRst] = useState<Bit>(0);

  const toggleD = () => {
    const nextD: Bit = dVal === 1 ? 0 : 1;
    setDVal(nextD);
    if (clk === 0) setMasterQ(nextD); // Master é transparente quando CLK = 0
  };

  const toggleClk = () => {
    if (clk === 0) {
      // Borda de subida 0 -> 1: Master trava e Slave copia Master
      setClk(1);
      setSlaveQ(masterQ);
    } else {
      // Borda de descida 1 -> 0: Slave trava e Master volta a acompanhar D
      setClk(0);
      setMasterQ(dVal);
    }
  };

  const applyCounter1111Preset = () => {
    setMode("counter");
    setCount(15);
    setEn(1);
    setRst(0);
  };

  const applyDMudaClk1Preset = () => {
    setMode("ff");
    if (clk === 0) {
      setClk(1);
      setSlaveQ(masterQ);
    }
    setDVal((prev) => (prev === 1 ? 0 : 1));
  };

  const stepCounter = () => {
    if (rst === 1) setCount(0);
    else if (en === 1) setCount((c) => (c + 1) & 0xf);
  };

  const nextCounter = rst === 1 ? 0 : en === 1 ? (count + 1) & 0xf : count;

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 7.8 · DISPARO POR BORDA E CONTADOR</div>
          <h3 className="interactive-lab-title">
            D Flip-Flop Master-Slave e contador binário síncrono de 4 bits
          </h3>
        </div>
        <span className="interactive-lab-hint">
          {mode === "ff"
            ? "Altere D com CLK=0 ou CLK=1 para observar a captura única na borda de subida."
            : "Ajuste EN e RST (síncrono) e aplique pulsos de clock para avançar Q[3:0]."}
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.65rem",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            <button
              type="button"
              className={mode === "ff" ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={mode === "ff"}
              onClick={() => setMode("ff")}
            >
              D Flip-Flop (Master-Slave)
            </button>
            <button
              type="button"
              className={mode === "counter" ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={mode === "counter"}
              onClick={() => setMode("counter")}
            >
              Contador Síncrono 4 bits
            </button>
          </div>

          {mode === "ff" ? (
            <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>D:</span>
              <button
                type="button"
                className={`bit-toggle bit-toggle--md bit-toggle--accent${dVal === 1 ? " bit-toggle--one" : ""}`}
                aria-pressed={dVal === 1}
                onClick={toggleD}
              >
                {dVal}
              </button>
              <button
                type="button"
                className={clk === 1 ? "editorial-btn editorial-btn--primary" : "editorial-btn"}
                onClick={toggleClk}
              >
                {clk === 0 ? "Subir CLK (0 → 1) ↑" : "Descer CLK (1 → 0) ↓"}
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "0.55rem", alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>EN:</span>
              <button
                type="button"
                className={`bit-toggle bit-toggle--md bit-toggle--accent${en === 1 ? " bit-toggle--one" : ""}`}
                aria-pressed={en === 1}
                onClick={() => setEn(en === 1 ? 0 : 1)}
              >
                {en}
              </button>
              <span style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>RST (síncrono):</span>
              <button
                type="button"
                className={`bit-toggle bit-toggle--md bit-toggle--accent${rst === 1 ? " bit-toggle--one" : ""}`}
                aria-pressed={rst === 1}
                onClick={() => setRst(rst === 1 ? 0 : 1)}
              >
                {rst}
              </button>
              <button
                type="button"
                className="editorial-btn editorial-btn--primary"
                onClick={stepCounter}
              >
                Pulso ↑ CLK
              </button>
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.4rem",
            alignItems: "center",
            paddingTop: "0.55rem",
          }}
        >
          <span style={{ fontFamily: MONO, fontSize: "0.7rem", color: MUTED }}>
            Cenários:
          </span>
          <button
            type="button"
            className="editorial-btn"
            onClick={applyCounter1111Preset}
          >
            Contador em 1111
          </button>
          <button
            type="button"
            className="editorial-btn"
            onClick={applyDMudaClk1Preset}
          >
            D muda com CLK=1
          </button>
        </div>

        <svg
          viewBox="0 0 680 310"
          className="diagram-svg"
          role="img"
          aria-label={
            mode === "ff"
              ? `D Flip-Flop Master-Slave com D=${dVal}, CLK=${clk}, Qm=${masterQ}, Q=${slaveQ}.`
              : `Contador síncrono em Q=${count} (${count.toString(2).padStart(4, "0")}).`
          }
          style={{ marginTop: "0.55rem" }}
        >
          <rect x="0" y="0" width="680" height="310" fill={PAPER} />

          {mode === "ff" ? (
            <g>
              <Wire d="M 96 112 L 154 112" active={dVal === 1} width={2} />
              <SignalDot x={84} y={112} value={dVal} label="D" align="end" labelOffset={18} />

              {/* Master Latch (transparente com CLK = 0) */}
              <rect
                x="154"
                y="64"
                width="164"
                height="104"
                fill={clk === 0 ? ACCENT_WASH : PAPER_SUBTLE}
                stroke={clk === 0 ? ACCENT_DEEP : RULE_STRONG}
                strokeWidth={clk === 0 ? 2 : 1.5}
              />
              <text x="236" y="100" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={clk === 0 ? ACCENT_DEEP : INK}>
                MASTER (¬CLK)
              </text>
              <text x="236" y="124" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={clk === 0 ? ACCENT_DEEP : MUTED}>
                {clk === 0 ? "ABERTO (amostrando)" : "TRAVADO (imune a D)"}
              </text>
              <text x="236" y="149" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={INK}>
                {`Qm = ${masterQ}`}
              </text>

              <Wire d="M 318 112 L 368 112" active={masterQ === 1} width={2} />

              {/* Slave Latch (transparente com CLK = 1) */}
              <rect
                x="368"
                y="64"
                width="164"
                height="104"
                fill={clk === 1 ? ACCENT_WASH : PAPER_SUBTLE}
                stroke={clk === 1 ? ACCENT_DEEP : RULE_STRONG}
                strokeWidth={clk === 1 ? 2 : 1.5}
              />
              <text x="450" y="100" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={clk === 1 ? ACCENT_DEEP : INK}>
                SLAVE (CLK)
              </text>
              <text x="450" y="124" textAnchor="middle" fontFamily={MONO} fontSize="10.2" fill={clk === 1 ? ACCENT_DEEP : MUTED}>
                {clk === 1 ? "ABERTO (libera Qm)" : "TRAVADO (segura Q)"}
              </text>
              <text x="450" y="149" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={INK}>
                {`Q = ${slaveQ}`}
              </text>

              <Wire d="M 532 112 L 584 112" active={slaveQ === 1} width={2} />
              <SignalDot x={596} y={112} value={slaveQ} label="Q" align="start" labelOffset={18} />

              {/* Linha CLK */}
              <Wire d="M 96 232 L 450 232 L 450 168" active={clk === 1} width={2} />
              <Junction x={162} y={232} active={clk === 1} r={3.6} />
              <NotGate x={182} y={232} w={36} h={24} bubbleR={4} active={clk === 0} />
              <Wire d="M 218 232 L 236 232 L 236 168" active={clk === 0} width={2} />
              <SignalDot x={84} y={232} value={clk} label="CLK" align="end" labelOffset={18} />
            </g>
          ) : (
            <g>
              {/* Bloco Registrador 4 bits -> saída Q[3:0] + somador +1 */}
              <rect x="242" y="54" width="184" height="114" fill={ACCENT_WASH} stroke={ACCENT_DEEP} strokeWidth="2" />
              <text x="334" y="84" textAnchor="middle" fontFamily={MONO} fontSize="11" fontWeight="700" fill={ACCENT_DEEP}>
                REGISTRADOR · Q[3:0]
              </text>
              <text x="334" y="122" textAnchor="middle" fontFamily={MONO} fontSize="26" fontWeight="700" fill={INK}>
                {count.toString(2).padStart(4, "0")}
              </text>
              <text x="334" y="150" textAnchor="middle" fontFamily={MONO} fontSize="11" fill={MUTED}>
                {`decimal: ${count} · 0x${count.toString(16).toUpperCase()}`}
              </text>

              <Wire d="M 426 112 L 542 112" active={count > 0} width={2.3} />
              <Junction x={486} y={112} active={count > 0} r={3.8} />
              <text x="552" y="117" fontFamily={MONO} fontSize="12.5" fontWeight="700" fill={ACCENT_DEEP}>
                {`Q = ${count.toString(2).padStart(4, "0")}₂`}
              </text>

              {/* Caminho +1 -> MUX(EN/RST) -> D */}
              <Wire d="M 486 112 L 486 238 L 408 238" active={true} width={2} />
              <rect x="260" y="206" width="148" height="64" fill={PAPER_SUBTLE} stroke={INK} strokeWidth="1.7" />
              <text x="334" y="232" textAnchor="middle" fontFamily={MONO} fontSize="12" fontWeight="700" fill={INK}>
                + 1 / RST
              </text>
              <text x="334" y="254" textAnchor="middle" fontFamily={MONO} fontSize="10.5" fontWeight="700" fill={ACCENT_DEEP}>
                {`Próx D = ${nextCounter.toString(2).padStart(4, "0")}`}
              </text>

              <Wire d="M 260 238 L 180 238 L 180 112 L 242 112" active={true} width={2} />
              <text x="108" y="106" textAnchor="middle" fontFamily={MONO} fontSize="11.5" fontWeight="700" fill={MUTED}>
                {`D = ${nextCounter.toString(2).padStart(4, "0")}`}
              </text>
              <text x="108" y="128" textAnchor="middle" fontFamily={MONO} fontSize="9.8" fill={MUTED}>
                próxima borda ↑
              </text>
            </g>
          )}
        </svg>

        <div className="lab-readout" aria-live="polite">
          {mode === "ff" ? (
            clk === 0 ? (
              <>
                <span className="lab-readout-tag">{`FASE 1 (CLK=0) · Qm=${masterQ}, Q=${slaveQ}`}</span>
                O Master está transparente e copia <code>D = {dVal}</code> para <code>Qm</code>, enquanto o Slave mantém <strong>Q = {slaveQ}</strong> travado.
              </>
            ) : (
              <>
                <span className="lab-readout-tag">{`FASE 2 (CLK=1) · Q=${slaveQ}`}</span>
                Na borda de subida, o Slave recebeu <code>Qm</code> e o Master fechou: mesmo que você mude <code>D</code> agora, <strong>Q = {slaveQ}</strong> permanece imune até o próximo ciclo.
              </>
            )
          ) : (
            <>
              <span className="lab-readout-tag">{`Q = ${count.toString(2).padStart(4, "0")}₂ (${count})`}</span>
              A lógica combinacional já pré-calculou <strong>D = {nextCounter.toString(2).padStart(4, "0")}₂</strong> (
              {rst === 1 ? "RST síncrono ativo → 0" : en === 1 ? `${count} + 1 mod 16` : "EN=0 mantém Q"}), pronto para entrar na próxima borda de subida de <code>CLK</code>.
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 7.13 · Simulador Interativo de FSM (Detector Moore "101")
   ========================================================================== */

interface FsmStep {
  cycle: number;
  x: Bit | null;
  state: number;
  y: Bit;
}

export function FsmSequenceLab() {
  const [state, setState] = useState<number>(0); // 0=S0, 1=S1, 2=S2, 3=S3
  const [lastEdge, setLastEdge] = useState<string | null>(null);
  const [history, setHistory] = useState<FsmStep[]>([
    { cycle: 0, x: null, state: 0, y: 0 },
  ]);

  const computeNext = (s: number, x: Bit): number => {
    const q1 = (s >> 1) & 1;
    const q0 = s & 1;
    const d1 = ((q1 === 0 && q0 === 1 && x === 0) || (q1 === 1 && q0 === 0 && x === 1)) ? 1 : 0;
    const d0 = x;
    return (d1 << 1) | d0;
  };

  const advance = (x: Bit) => {
    const next = computeNext(state, x);
    const yOut: Bit = next === 3 ? 1 : 0;
    setLastEdge(`${state}->${next}`);
    setState(next);
    setHistory((prev) =>
      [...prev, { cycle: prev[prev.length - 1].cycle + 1, x, state: next, y: yOut }].slice(-9)
    );
  };

  const runSequence101 = () => {
    const seq: Bit[] = [1, 0, 1];
    let cur = 0;
    const steps: FsmStep[] = [{ cycle: 0, x: null, state: 0, y: 0 }];
    seq.forEach((bit, idx) => {
      const next = computeNext(cur, bit);
      steps.push({ cycle: idx + 1, x: bit, state: next, y: next === 3 ? 1 : 0 });
      cur = next;
    });
    setLastEdge("2->3");
    setState(cur);
    setHistory(steps);
  };

  const resetFsm = () => {
    setLastEdge(null);
    setState(0);
    setHistory([{ cycle: 0, x: null, state: 0, y: 0 }]);
  };

  const yNow: Bit = state === 3 ? 1 : 0;
  const q1Now = (state >> 1) & 1;
  const q0Now = state & 1;

  const nodes = [
    { id: 0, cx: 118, cy: 166, label: "S₀ (00)", y: "Y=0", hint: "início" },
    { id: 1, cx: 280, cy: 166, label: "S₁ (01)", y: "Y=0", hint: "viu 1" },
    { id: 2, cx: 442, cy: 166, label: "S₂ (10)", y: "Y=0", hint: "viu 10" },
    { id: 3, cx: 598, cy: 166, label: "S₃ (11)", y: "Y=1", hint: "achou 101" },
  ];

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 7.13 · MÁQUINA DE ESTADOS FINITOS (MOORE)</div>
          <h3 className="interactive-lab-title">
            Simulador passo a passo do detector de sequência &quot;101&quot;
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Aplique X=0 ou X=1 por borda de clock; Y=1 ativa ao entrar em S₃.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            paddingBottom: "0.75rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <button type="button" className="editorial-btn editorial-btn--primary" onClick={() => advance(1)}>
            Pulso CLK com X = 1 ↑
          </button>
          <button type="button" className="editorial-btn" onClick={() => advance(0)}>
            Pulso CLK com X = 0 ↑
          </button>
          <button type="button" className="editorial-btn" onClick={runSequence101}>
            Sequência 1-0-1
          </button>
          <button type="button" className="editorial-btn" onClick={resetFsm}>
            Resetar S₀
          </button>
        </div>

        <svg
          viewBox="0 0 680 330"
          className="diagram-svg"
          role="img"
          aria-label={`Estado atual S${state} (${q1Now}${q0Now}), saída Y=${yNow}.`}
          style={{ marginTop: "0.5rem" }}
        >
          <rect x="0" y="0" width="680" height="330" fill={PAPER} />

          {/* Self-loop S0 -> S0 (X=0) */}
          <path
            d="M 84 148 C 36 122, 36 210, 84 184"
            fill="none"
            stroke={lastEdge === "0->0" ? ACCENT : RULE_STRONG}
            strokeWidth={lastEdge === "0->0" ? 2.4 : 1.5}
          />
          <ArrowHead x={84} y={184} dir="right" color={lastEdge === "0->0" ? ACCENT : RULE_STRONG} size={3.6} />
          <text
            x="40"
            y="170"
            textAnchor="end"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "0->0" ? ACCENT_DEEP : MUTED}
          >
            X=0
          </text>

          {/* Self-loop S1 -> S1 (X=1) */}
          <path
            d="M 262 128 C 250 82, 310 82, 298 128"
            fill="none"
            stroke={lastEdge === "1->1" ? ACCENT : RULE_STRONG}
            strokeWidth={lastEdge === "1->1" ? 2.4 : 1.5}
          />
          <ArrowHead x={298} y={128} dir="down" color={lastEdge === "1->1" ? ACCENT : RULE_STRONG} size={3.6} />
          <text
            x="280"
            y="84"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "1->1" ? ACCENT_DEEP : MUTED}
          >
            X=1
          </text>

          {/* Setas principais S0->S1->S2->S3 */}
          <Wire d="M 158 166 L 236 166" active={lastEdge === "0->1"} width={2} />
          <ArrowHead x={238} y={166} dir="right" color={lastEdge === "0->1" ? ACCENT : RULE_STRONG} size={4.2} />
          <text
            x="198"
            y="153"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "0->1" ? ACCENT_DEEP : MUTED}
          >
            X=1
          </text>

          <Wire d="M 320 166 L 398 166" active={lastEdge === "1->2"} width={2} />
          <ArrowHead x={400} y={166} dir="right" color={lastEdge === "1->2" ? ACCENT : RULE_STRONG} size={4.2} />
          <text
            x="360"
            y="153"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "1->2" ? ACCENT_DEEP : MUTED}
          >
            X=0
          </text>

          <Wire d="M 482 166 L 554 166" active={lastEdge === "2->3"} width={2} />
          <ArrowHead x={556} y={166} dir="right" color={lastEdge === "2->3" ? ACCENT : RULE_STRONG} size={4.2} />
          <text
            x="519"
            y="153"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "2->3" ? ACCENT_DEEP : MUTED}
          >
            X=1
          </text>

          {/* Retorno S2 -> S0 (X=0) */}
          <path
            d="M 442 126 L 442 40 L 118 40 L 118 122"
            fill="none"
            stroke={lastEdge === "2->0" ? ACCENT : RULE_STRONG}
            strokeWidth={lastEdge === "2->0" ? 2.4 : 1.5}
          />
          <ArrowHead x={118} y={124} dir="down" color={lastEdge === "2->0" ? ACCENT : RULE_STRONG} size={3.8} />
          <text
            x="280"
            y="29"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "2->0" ? ACCENT_DEEP : MUTED}
          >
            X=0
          </text>

          {/* Retorno S3 -> S1 (X=1) */}
          <path
            d="M 580 206 L 580 250 L 280 250 L 280 210"
            fill="none"
            stroke={lastEdge === "3->1" ? ACCENT : RULE_STRONG}
            strokeWidth={lastEdge === "3->1" ? 2.4 : 1.5}
          />
          <ArrowHead x={280} y={208} dir="up" color={lastEdge === "3->1" ? ACCENT : RULE_STRONG} size={3.8} />
          <text
            x="430"
            y="241"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "3->1" ? ACCENT_DEEP : MUTED}
          >
            X=1
          </text>

          {/* Retorno S3 -> S0 (X=0) */}
          <path
            d="M 616 206 L 616 300 L 118 300 L 118 210"
            fill="none"
            stroke={lastEdge === "3->0" ? ACCENT : RULE_STRONG}
            strokeWidth={lastEdge === "3->0" ? 2.4 : 1.5}
          />
          <ArrowHead x={118} y={208} dir="up" color={lastEdge === "3->0" ? ACCENT : RULE_STRONG} size={3.8} />
          <text
            x="367"
            y="291"
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="10.2"
            fontWeight="700"
            fill={lastEdge === "3->0" ? ACCENT_DEEP : MUTED}
          >
            X=0
          </text>

          {nodes.map((n) => {
            const isCur = n.id === state;
            return (
              <g key={n.id}>
                <circle
                  cx={n.cx}
                  cy={n.cy}
                  r="40"
                  fill={isCur ? ACCENT : PAPER_SUBTLE}
                  stroke={isCur ? ACCENT_DEEP : RULE_STRONG}
                  strokeWidth={isCur ? "2.4" : "1.5"}
                />
                <text x={n.cx} y={n.cy - 10} textAnchor="middle" fontFamily={MONO} fontSize="11.2" fontWeight="700" fill={isCur ? PAPER : INK}>
                  {n.label}
                </text>
                <text x={n.cx} y={n.cy + 7} textAnchor="middle" fontFamily={MONO} fontSize="10.2" fontWeight="700" fill={isCur ? PAPER : MUTED}>
                  {n.y}
                </text>
                <text x={n.cx} y={n.cy + 22} textAnchor="middle" fontFamily={MONO} fontSize="9.5" fill={isCur ? PAPER : MUTED}>
                  {n.hint}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Histórico de ciclos */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.35rem",
            marginTop: "0.55rem",
            paddingTop: "0.65rem",
            borderTop: "1px solid var(--rule)",
            fontFamily: MONO,
            fontSize: "0.72rem",
          }}
        >
          {history.map((h) => (
            <div
              key={h.cycle}
              style={{
                border: `1px solid ${h.y === 1 ? ACCENT : RULE}`,
                backgroundColor: h.y === 1 ? ACCENT_WASH : PAPER_SUBTLE,
                padding: "0.28rem 0.5rem",
                color: h.y === 1 ? ACCENT_DEEP : INK,
              }}
            >
              {h.x === null
                ? "estado inicial: S₀"
                : `t${h.cycle}: X=${h.x} → S${h.state} (Y=${h.y})`}
            </div>
          ))}
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">{`S${state} (${q1Now}${q0Now}₂) · Y = ${yNow}`}</span>
          {yNow === 1
            ? 'Sequência "101" reconhecida em S₃ (Y = 1). O próximo pulso de clock reinicia a busca em S₀ (se X=0) ou S₁ (se X=1).'
            : `Estado atual S${state}: próximo estado se X=0 será S${computeNext(state, 0)}; se X=1 será S${computeNext(state, 1)}.`}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FIGURA 7.16 · Mapa de Memória Byte a Byte e Endianness (32 bits)
   ========================================================================== */

export function EndiannessMemoryLab() {
  const [rawHex, setRawHex] = useState<string>("12345678");
  const [endian, setEndian] = useState<"little" | "big">("little");

  const cleanHex = rawHex
    .toUpperCase()
    .replace(/[^0-9A-F]/g, "")
    .slice(0, 8)
    .padStart(8, "0");

  const bytesBig = [
    cleanHex.slice(0, 2), // MSB (bits 31..24)
    cleanHex.slice(2, 4), // bits 23..16
    cleanHex.slice(4, 6), // bits 15..8
    cleanHex.slice(6, 8), // LSB (bits 7..0)
  ];

  const orderedBytes =
    endian === "big"
      ? bytesBig.map((b, i) => ({
          addr: `0x${(0x100 + i).toString(16).toUpperCase()}`,
          hex: b,
          role: i === 0 ? "MSB" : i === 3 ? "LSB" : `B${3 - i}`,
        }))
      : [...bytesBig].reverse().map((b, i) => ({
          addr: `0x${(0x100 + i).toString(16).toUpperCase()}`,
          hex: b,
          role: i === 0 ? "LSB" : i === 3 ? "MSB" : `B${i}`,
        }));

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">FIGURA 7.16 · ENDIANNESS EM RAM ENDEREÇÁVEL POR BYTE</div>
          <h3 className="interactive-lab-title">
            Disposição de uma palavra de 32 bits em Little-Endian vs. Big-Endian
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Edite o valor hexadecimal ou troque a ordenação para comparar os endereços 0x100 a 0x103.
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.65rem",
            paddingBottom: "0.85rem",
            borderBottom: "1px solid var(--rule)",
          }}
        >
          <div style={{ display: "flex", gap: "0.45rem", alignItems: "center", flexWrap: "wrap" }}>
            <label htmlFor="endian-hex-input" style={{ fontFamily: MONO, fontSize: "0.74rem", color: MUTED }}>
              Palavra 32 bits: 0x
            </label>
            <input
              id="endian-hex-input"
              type="text"
              value={rawHex}
              maxLength={8}
              onChange={(e) => setRawHex(e.target.value.toUpperCase().replace(/[^0-9A-F]/g, ""))}
              style={{
                fontFamily: MONO,
                fontSize: "0.88rem",
                fontWeight: 700,
                width: "7.5rem",
                padding: "0.35rem 0.5rem",
                border: "1px solid var(--rule-strong)",
                backgroundColor: PAPER,
                color: INK,
                borderRadius: 0,
              }}
            />
            {["12345678", "DEADBEEF", "00000001"].map((preset) => (
              <button
                key={preset}
                type="button"
                className="editorial-btn"
                onClick={() => setRawHex(preset)}
              >
                0x{preset}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: "0.4rem" }}>
            <button
              type="button"
              className={endian === "little" ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={endian === "little"}
              onClick={() => setEndian("little")}
            >
              Little-Endian (x86 / RISC-V)
            </button>
            <button
              type="button"
              className={endian === "big" ? "editorial-btn editorial-btn--active" : "editorial-btn"}
              aria-pressed={endian === "big"}
              onClick={() => setEndian("big")}
            >
              Big-Endian (rede)
            </button>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "0.65rem",
            marginTop: "0.95rem",
          }}
        >
          {orderedBytes.map((cell) => {
            const bin = parseInt(cell.hex, 16).toString(2).padStart(8, "0");
            const isEdge = cell.role === "MSB" || cell.role === "LSB";
            return (
              <div
                key={cell.addr}
                style={{
                  border: `1.5px solid ${cell.role === "LSB" && endian === "little" || cell.role === "MSB" && endian === "big" ? ACCENT : RULE_STRONG}`,
                  backgroundColor: isEdge ? ACCENT_WASH : PAPER_SUBTLE,
                  padding: "0.65rem",
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: MONO, fontSize: "0.72rem", color: MUTED, fontWeight: 600 }}>
                  {cell.addr} · {cell.role}
                </div>
                <div style={{ fontFamily: MONO, fontSize: "1.25rem", fontWeight: 700, color: INK, margin: "0.25rem 0" }}>
                  0x{cell.hex}
                </div>
                <div style={{ fontFamily: MONO, fontSize: "0.72rem", color: ACCENT_DEEP }}>
                  {bin.slice(0, 4)} {bin.slice(4)}
                </div>
              </div>
            );
          })}
        </div>

        <div className="lab-readout" aria-live="polite">
          <span className="lab-readout-tag">{endian === "little" ? "LITTLE-ENDIAN" : "BIG-ENDIAN"}</span>
          Em <code>0x100</code> fica armazenado o byte <strong>0x{orderedBytes[0].hex}</strong> (
          {endian === "little" ? "menos significativo, LSB" : "mais significativo, MSB"}). Os 8 bits internos de cada byte (<code>{parseInt(orderedBytes[0].hex, 16).toString(2).padStart(8, "0")}</code>) não sofrem inversão.
        </div>
      </div>
    </div>
  );
}

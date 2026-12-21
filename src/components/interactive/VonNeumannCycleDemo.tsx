import React, { useEffect, useState } from "react";
import {
  MidArrow,
  RedHatchDefs,
  SequentialPathFlow,
  type FlowSegment,
} from "../EditorialPrimitives";

type Phase = "FETCH" | "DECODE" | "EXECUTE";
type RegId = "PC" | "MAR" | "MDR" | "IR" | "R0" | "R1";
type ActiveTarget =
  | "pc"
  | "ir"
  | "decoder"
  | "r0"
  | "r1"
  | "alu"
  | "mar"
  | "mdr";

interface CycleStep {
  instruction: string;
  phase: Phase;
  title: string;
  explanation: string;
  activeTargets: ActiveTarget[];
  pcToMarActive: boolean;
  /** Segmento [x1, x2] aceso no barramento de dados (null quando inativo). */
  dataSpan: [number, number] | null;
  dataDir: "left" | "right" | null;
  ctrlToAluActive: boolean;
  activeRamAddr: string | null;
  rwMode: "IDLE" | "READ" | "WRITE";
  mem11Value: string;
  changedRegs: RegId[];
  regs: Record<RegId, string>;
}

// Taps no barramento de dados (y=236): MDR=256, IR=372, R0/R1=402, ALU=602
const STEPS: CycleStep[] = [
  {
    instruction: "Reset",
    phase: "FETCH",
    title: "Estado inicial após reset",
    explanation:
      "Instruções (0x00–0x02) e dados (0x0A–0x0B) residem na mesma RAM. PC aponta para a primeira instrução em 0x00.",
    activeTargets: ["pc"],
    pcToMarActive: false,
    dataSpan: null,
    dataDir: null,
    ctrlToAluActive: false,
    activeRamAddr: "0x00",
    rwMode: "IDLE",
    mem11Value: "0",
    changedRegs: ["PC"],
    regs: {
      PC: "0x00",
      MAR: "----",
      MDR: "----",
      IR: "----",
      R0: "0",
      R1: "3",
    },
  },
  {
    instruction: "LOAD R0, [0x0A]",
    phase: "FETCH",
    title: "1. Fetch em 0x00 (PC → MAR → RAM → MDR → IR)",
    explanation:
      "O endereço 0x00 vai pelo barramento de endereços até MAR; a RAM devolve LOAD R0, [0x0A] no barramento de dados até IR, e PC incrementa para 0x01.",
    activeTargets: ["pc", "mar", "mdr", "ir"],
    pcToMarActive: true,
    dataSpan: [256, 372],
    dataDir: "right",
    ctrlToAluActive: false,
    activeRamAddr: "0x00",
    rwMode: "READ",
    mem11Value: "0",
    changedRegs: ["PC", "MAR", "MDR", "IR"],
    regs: {
      PC: "0x01",
      MAR: "0x00",
      MDR: "LOAD 0A",
      IR: "LOAD 0A",
      R0: "0",
      R1: "3",
    },
  },
  {
    instruction: "LOAD R0, [0x0A]",
    phase: "DECODE",
    title: "2. Decode do opcode no decodificador",
    explanation:
      "O decodificador lê os bits de IR e identifica uma operação LOAD: o endereço efetivo do operando é 0x0A.",
    activeTargets: ["ir", "decoder"],
    pcToMarActive: false,
    dataSpan: null,
    dataDir: null,
    ctrlToAluActive: false,
    activeRamAddr: null,
    rwMode: "IDLE",
    mem11Value: "0",
    changedRegs: ["IR"],
    regs: {
      PC: "0x01",
      MAR: "0x00",
      MDR: "LOAD 0A",
      IR: "LOAD 0A",
      R0: "0",
      R1: "3",
    },
  },
  {
    instruction: "LOAD R0, [0x0A]",
    phase: "EXECUTE",
    title: "3. Execute LOAD (RAM[0x0A] → MDR → R0)",
    explanation:
      "MAR recebe 0x0A (vindo de IR), a RAM lê o valor 5 em MDR e o barramento de dados carrega 5 exclusivamente no registrador R0.",
    activeTargets: ["mar", "mdr", "r0"],
    pcToMarActive: false,
    dataSpan: [256, 402],
    dataDir: "right",
    ctrlToAluActive: false,
    activeRamAddr: "0x0A",
    rwMode: "READ",
    mem11Value: "0",
    changedRegs: ["MAR", "MDR", "R0"],
    regs: {
      PC: "0x01",
      MAR: "0x0A",
      MDR: "5",
      IR: "LOAD 0A",
      R0: "5",
      R1: "3",
    },
  },
  {
    instruction: "ADD R0, R1",
    phase: "FETCH",
    title: "4. Fetch em 0x01 (PC → MAR → RAM → MDR → IR)",
    explanation:
      "O barramento de endereços leva 0x01 até MAR. A RAM retorna ADD R0, R1 pelo barramento de dados até IR, e PC avança para 0x02.",
    activeTargets: ["pc", "mar", "mdr", "ir"],
    pcToMarActive: true,
    dataSpan: [256, 372],
    dataDir: "right",
    ctrlToAluActive: false,
    activeRamAddr: "0x01",
    rwMode: "READ",
    mem11Value: "0",
    changedRegs: ["PC", "MAR", "MDR", "IR"],
    regs: {
      PC: "0x02",
      MAR: "0x01",
      MDR: "ADD R0,R1",
      IR: "ADD R0,R1",
      R0: "5",
      R1: "3",
    },
  },
  {
    instruction: "ADD R0, R1",
    phase: "DECODE",
    title: "5. Decode de ADD R0, R1",
    explanation:
      "O decodificador configura a linha de controle da ULA para adição entre os registradores R0 (5) e R1 (3).",
    activeTargets: ["ir", "decoder", "alu"],
    pcToMarActive: false,
    dataSpan: null,
    dataDir: null,
    ctrlToAluActive: true,
    activeRamAddr: null,
    rwMode: "IDLE",
    mem11Value: "0",
    changedRegs: ["IR"],
    regs: {
      PC: "0x02",
      MAR: "0x01",
      MDR: "ADD R0,R1",
      IR: "ADD R0,R1",
      R0: "5",
      R1: "3",
    },
  },
  {
    instruction: "ADD R0, R1",
    phase: "EXECUTE",
    title: "6. Execute ADD na ULA (5 + 3 → R0)",
    explanation:
      "A ULA soma R0 (5) e R1 (3) e grava 8 de volta em R0 pelo segmento interno do barramento de dados, sem acessar a RAM.",
    activeTargets: ["r0", "r1", "alu"],
    pcToMarActive: false,
    dataSpan: [402, 602],
    dataDir: "left",
    ctrlToAluActive: true,
    activeRamAddr: null,
    rwMode: "IDLE",
    mem11Value: "0",
    changedRegs: ["R0"],
    regs: {
      PC: "0x02",
      MAR: "0x01",
      MDR: "ADD R0,R1",
      IR: "ADD R0,R1",
      R0: "8",
      R1: "3",
    },
  },
  {
    instruction: "STORE R0, [0x0B]",
    phase: "FETCH",
    title: "7. Fetch em 0x02 (PC → MAR → RAM → MDR → IR)",
    explanation:
      "MAR recebe 0x02, a RAM envia STORE R0, [0x0B] em MDR e IR, e PC incrementa para 0x03.",
    activeTargets: ["pc", "mar", "mdr", "ir"],
    pcToMarActive: true,
    dataSpan: [256, 372],
    dataDir: "right",
    ctrlToAluActive: false,
    activeRamAddr: "0x02",
    rwMode: "READ",
    mem11Value: "0",
    changedRegs: ["PC", "MAR", "MDR", "IR"],
    regs: {
      PC: "0x03",
      MAR: "0x02",
      MDR: "STORE 0B",
      IR: "STORE 0B",
      R0: "8",
      R1: "3",
    },
  },
  {
    instruction: "STORE R0, [0x0B]",
    phase: "EXECUTE",
    title: "8. Execute STORE (R0 → MDR → RAM[0x0B])",
    explanation:
      "MAR recebe o endereço 0x0B (de IR), R0 envia o valor 8 para MDR pelo barramento de dados e o controle aciona WRITE na célula 0x0B da RAM.",
    activeTargets: ["mar", "mdr", "r0"],
    pcToMarActive: false,
    dataSpan: [256, 402],
    dataDir: "left",
    ctrlToAluActive: false,
    activeRamAddr: "0x0B",
    rwMode: "WRITE",
    mem11Value: "8",
    changedRegs: ["MAR", "MDR"],
    regs: {
      PC: "0x03",
      MAR: "0x0B",
      MDR: "8",
      IR: "STORE 0B",
      R0: "8",
      R1: "3",
    },
  },
];

export function VonNeumannCycleDemo() {
  const idPrefix = `vn-${React.useId().replace(/:/g, "")}`;
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const step = STEPS[stepIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1850);
    return () => window.clearInterval(timer);
  }, [playing]);

  const isTarget = (t: ActiveTarget) => step.activeTargets.includes(t);
  const dataActive = step.dataSpan !== null;
  const r0OnData = isTarget("r0") && dataActive;
  const aluToBus = step.dataSpan !== null && step.dataSpan[1] === 602;
  const anyCtrlActive = step.ctrlToAluActive || step.rwMode !== "IDLE";

  const boxProps = (target: ActiveTarget) => ({
    fill: isTarget(target) ? `url(#${idPrefix}-red-hatch)` : "#fcfcfa",
    stroke: isTarget(target) ? "#1b4f9c" : "#161616",
    strokeWidth: isTarget(target) ? "1.5" : "1.1",
  });

  const handleNext = () => {
    setPlaying(false);
    setStepIdx((i) => Math.min(STEPS.length - 1, i + 1));
  };

  const handlePrev = () => {
    setPlaying(false);
    setStepIdx((i) => Math.max(0, i - 1));
  };

  const handleReset = () => {
    setPlaying(false);
    setStepIdx(0);
  };

  const handleToggleAuto = () => {
    if (stepIdx >= STEPS.length - 1) {
      setStepIdx(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  const ramInstrRows = [
    { addr: "0x00", val: "LOAD  0x0A" },
    { addr: "0x01", val: "ADD   R0,R1" },
    { addr: "0x02", val: "STORE 0x0B" },
  ];
  const ramDataRows = [
    { addr: "0x0A", val: "5" },
    { addr: "0x0B", val: step.mem11Value },
  ];

  // Exatamente UMA seta animada por ciclo seguindo a ordem causal do passo
  const stepSegments: FlowSegment[] = [];
  if (step.phase === "FETCH" && step.dataSpan) {
    stepSegments.push(
      {
        path: "M 164 112 L 122 112 L 122 230 A 6 6 0 0 1 122 242 L 122 355 L 156 355",
        dur: 1.5,
      },
      { path: "M 276 355 L 312 355", dur: 0.7 },
      {
        path: "M 352 162 L 366 162 A 6 6 0 0 1 378 162 L 382 162 L 382 230 A 6 6 0 0 1 382 242 L 382 274",
        dur: 1.1,
      },
      { path: "M 312 313 L 276 313", dur: 0.7 },
      {
        path: "M 256 296 L 256 236 L 372 236 L 372 112 L 352 112",
        dur: 1.5,
      }
    );
  } else if (step.phase === "DECODE" && step.instruction.startsWith("LOAD")) {
    stepSegments.push({ path: "M 307 130 L 307 146", dur: 1.0 });
  } else if (step.phase === "DECODE" && step.instruction.startsWith("ADD")) {
    stepSegments.push(
      { path: "M 307 130 L 307 146", dur: 0.9 },
      {
        path: "M 352 162 L 366 162 A 6 6 0 0 1 378 162 L 382 162 L 382 182 L 556 182 L 556 164",
        dur: 1.3,
      }
    );
  } else if (step.phase === "EXECUTE" && step.instruction.startsWith("LOAD")) {
    stepSegments.push(
      { path: "M 276 355 L 312 355", dur: 0.7 },
      {
        path: "M 352 162 L 366 162 A 6 6 0 0 1 378 162 L 382 162 L 382 230 A 6 6 0 0 1 382 242 L 382 274",
        dur: 1.1,
      },
      { path: "M 312 313 L 276 313", dur: 0.7 },
      {
        path: "M 256 296 L 256 236 L 402 236 L 402 111 L 414 111",
        dur: 1.5,
      }
    );
  } else if (step.phase === "EXECUTE" && step.instruction.startsWith("ADD")) {
    stepSegments.push(
      { path: "M 488 111 L 516 111", dur: 0.7 },
      { path: "M 488 153 L 516 153", dur: 0.7 },
      {
        path: "M 588 132 L 602 132 L 602 236 L 402 236 L 402 111 L 414 111",
        dur: 1.6,
      }
    );
  } else if (step.phase === "EXECUTE" && step.instruction.startsWith("STORE")) {
    stepSegments.push(
      { path: "M 276 355 L 312 355", dur: 0.7 },
      {
        path: "M 414 111 L 402 111 L 402 236 L 256 236 L 256 296",
        dur: 1.5,
      },
      {
        path: "M 352 162 L 366 162 A 6 6 0 0 1 378 162 L 382 162 L 382 230 A 6 6 0 0 1 382 242 L 382 274",
        dur: 1.1,
      },
      { path: "M 276 313 L 312 313", dur: 0.8 }
    );
  }

  return (
    <div className="interactive-lab">
      <div className="interactive-lab-header">
        <div>
          <div className="interactive-lab-eyebrow">
            FIGURA 6.2 · ESQUEMA DE EXECUÇÃO
          </div>
          <h3 className="interactive-lab-title">
            Arquitetura de von Neumann: Fetch → Decode → Execute
          </h3>
        </div>
        <span className="interactive-lab-hint">
          Passo {stepIdx + 1} de {STEPS.length} ·{" "}
          <strong style={{ color: "#1b4f9c" }}>{step.phase}</strong>
        </span>
      </div>

      <div className="interactive-lab-canvas">
        <svg
          viewBox="0 0 760 398"
          role="img"
          aria-label="Esquema ortogonal da arquitetura de von Neumann com barramentos de endereço, dados e controle e células de memória RAM"
        >
          <RedHatchDefs prefix={idPrefix} />

          {/* Estágios no topo */}
          {(["FETCH", "DECODE", "EXECUTE"] as Phase[]).map((phase, i) => {
            const x = 198 + i * 124;
            const active = step.phase === phase;
            return (
              <g key={phase}>
                <rect
                  x={x}
                  y="8"
                  width="112"
                  height="24"
                  fill={active ? `url(#${idPrefix}-red-hatch)` : "#fcfcfa"}
                  stroke={active ? "#1b4f9c" : "#a0a09a"}
                  strokeWidth={active ? "1.4" : "1"}
                />
                <text
                  x={x + 56}
                  y="24"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fontWeight={active ? "500" : "400"}
                  letterSpacing="0.08em"
                  fill={active ? "#133870" : "#5c5c58"}
                >
                  {phase}
                </text>
              </g>
            );
          })}

          {/* Contorno tracejado da CPU */}
          <rect
            x="132"
            y="46"
            width="496"
            height="156"
            fill="none"
            stroke="#b8b8b2"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text
            x="142"
            y="60"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.14em"
            fill="#5c5c58"
          >
            CPU
          </text>

          {/* ================= UNIDADE DE CONTROLE ================= */}
          <rect
            x="150"
            y="68"
            width="216"
            height="122"
            fill="#fcfcfa"
            stroke="#161616"
            strokeWidth="1.2"
          />
          <text
            x="258"
            y="84"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fontWeight="600"
            fill="#161616"
          >
            Unidade de Controle
          </text>

          {/* PC */}
          <rect x="164" y="94" width="84" height="36" {...boxProps("pc")} />
          <rect x="169" y="98" width="74" height="28" fill="#fcfcfa" />
          <text
            x="206"
            y="109"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill={isTarget("pc") ? "#1b4f9c" : "#5c5c58"}
          >
            PC
          </text>
          <text
            x="206"
            y="122"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="500"
            fill="#161616"
          >
            {step.regs.PC}
          </text>

          {/* IR */}
          <rect x="262" y="94" width="90" height="36" {...boxProps("ir")} />
          <rect x="267" y="98" width="80" height="28" fill="#fcfcfa" />
          <text
            x="307"
            y="109"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fill={isTarget("ir") ? "#1b4f9c" : "#5c5c58"}
          >
            IR
          </text>
          <text
            x="307"
            y="122"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10.2"
            fontWeight="500"
            fill="#161616"
          >
            {step.regs.IR}
          </text>

          {/* Decodificador */}
          <rect x="164" y="146" width="188" height="32" {...boxProps("decoder")} />
          <rect x="170" y="150" width="176" height="24" fill="#fcfcfa" />
          <text
            x="258"
            y="166"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="11.5"
            fontWeight="500"
            fill={isTarget("decoder") ? "#133870" : "#161616"}
          >
            Decodificador de Instrução
          </text>

          {/* Fio IR -> Decodificador */}
          <line
            x1="307"
            y1="130"
            x2="307"
            y2="146"
            stroke={isTarget("decoder") ? "#1b4f9c" : "#161616"}
            strokeWidth={isTarget("decoder") ? "1.6" : "1.1"}
          />
          {!isTarget("decoder") && (
            <MidArrow x={307} y={138} dir="down" color="#161616" />
          )}

          {/* ================= PROCESSAMENTO & ULA ================= */}
          <rect
            x="394"
            y="68"
            width="216"
            height="122"
            fill="#fcfcfa"
            stroke="#161616"
            strokeWidth="1.2"
          />
          <text
            x="502"
            y="84"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fontWeight="600"
            fill="#161616"
          >
            Processamento &amp; ULA
          </text>

          {/* R0 */}
          <rect x="414" y="96" width="74" height="30" {...boxProps("r0")} />
          <rect x="419" y="100" width="64" height="22" fill="#fcfcfa" />
          <text
            x="451"
            y="115"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10.5"
            fontWeight="500"
            fill={isTarget("r0") ? "#133870" : "#161616"}
          >
            R0 = {step.regs.R0}
          </text>

          {/* R1 */}
          <rect x="414" y="138" width="74" height="30" {...boxProps("r1")} />
          <rect x="419" y="142" width="64" height="22" fill="#fcfcfa" />
          <text
            x="451"
            y="157"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10.5"
            fontWeight="500"
            fill={isTarget("r1") ? "#133870" : "#161616"}
          >
            R1 = {step.regs.R1}
          </text>

          {/* Símbolo clássico chanfrado da ULA */}
          <polygon
            points="516,92 588,110 588,154 516,172 516,142 530,132 516,122"
            {...boxProps("alu")}
          />
          <rect x="536" y="117" width="44" height="30" fill="#fcfcfa" />
          <text
            x="558"
            y="130"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12.5"
            fontWeight="600"
            fill={isTarget("alu") ? "#133870" : "#161616"}
          >
            ULA
          </text>
          <text
            x="558"
            y="143"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.2"
            fill={isTarget("alu") ? "#1b4f9c" : "#5c5c58"}
          >
            {step.instruction.startsWith("ADD") && step.phase === "EXECUTE"
              ? "5+3=8"
              : "ALU"}
          </text>

          {/* Fios R0 -> ULA e R1 -> ULA */}
          <line
            x1="488"
            y1="111"
            x2="516"
            y2="111"
            stroke={isTarget("alu") && isTarget("r0") ? "#1b4f9c" : "#161616"}
            strokeWidth={isTarget("alu") && isTarget("r0") ? "1.6" : "1.1"}
          />
          {!(isTarget("alu") && isTarget("r0")) && (
            <MidArrow x={502} y={111} dir="right" color="#161616" />
          )}
          <line
            x1="488"
            y1="153"
            x2="516"
            y2="153"
            stroke={isTarget("alu") && isTarget("r1") ? "#1b4f9c" : "#161616"}
            strokeWidth={isTarget("alu") && isTarget("r1") ? "1.6" : "1.1"}
          />
          {!(isTarget("alu") && isTarget("r1")) && (
            <MidArrow x={502} y={153} dir="right" color="#161616" />
          )}

          {/* ================= BARRAMENTOS ORTOGONAIS ================= */}
          {/* 2. BARRAMENTO DE DADOS (caminho contínuo animado por fase) */}
          <line
            x1="106"
            y1="236"
            x2="654"
            y2="236"
            stroke="#161616"
            strokeWidth="1.6"
          />
          {step.dataSpan && (
            <line
              x1={step.dataSpan[0]}
              y1="236"
              x2={step.dataSpan[1]}
              y2="236"
              stroke="#1b4f9c"
              strokeWidth="2.4"
            />
          )}
          <rect x="148" y="218" width="40" height="12" fill="#fcfcfa" />
          <text
            x="168"
            y="227"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.3"
            fontWeight={dataActive ? "500" : "400"}
            fill={dataActive ? "#1b4f9c" : "#5c5c58"}
          >
            DADOS
          </text>

          {/* Tap vertical: IR <-> Barramento de Dados */}
          <polyline
            points="352,112 372,112 372,236"
            fill="none"
            stroke={isTarget("ir") && dataActive ? "#1b4f9c" : "#161616"}
            strokeWidth={isTarget("ir") && dataActive ? "1.9" : "1.2"}
          />
          <circle
            cx="372"
            cy="236"
            r={isTarget("ir") && dataActive ? "3.8" : "2.8"}
            fill={isTarget("ir") && dataActive ? "#1b4f9c" : "#161616"}
          />

          {/* 1. LINHA DE CONTROLE (tracejada com arco de pulo sobre IR x=372 e sobre DADOS y=236) */}
          <path
            d="M 352 162 L 366 162 A 6 6 0 0 1 378 162 L 382 162 L 382 182 L 556 182 L 556 164"
            fill="none"
            stroke={step.ctrlToAluActive ? "#1b4f9c" : "#888882"}
            strokeWidth={step.ctrlToAluActive ? "1.4" : "1"}
            strokeDasharray="4 3"
          />
          <path
            d="M 382 182 L 382 230 A 6 6 0 0 1 382 242 L 382 274"
            fill="none"
            stroke={step.rwMode !== "IDLE" ? "#1b4f9c" : "#888882"}
            strokeWidth={step.rwMode !== "IDLE" ? "1.4" : "1"}
            strokeDasharray="4 3"
          />
          <circle
            cx="382"
            cy="182"
            r="2.6"
            fill={anyCtrlActive ? "#1b4f9c" : "#888882"}
          />
          <rect x="412" y="185" width="76" height="12" fill="#fcfcfa" />
          <text
            x="450"
            y="194"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8"
            fill={anyCtrlActive ? "#1b4f9c" : "#5c5c58"}
          >
            {step.rwMode === "IDLE" ? "CONTROLE" : `CTRL: ${step.rwMode}`}
          </text>

          {/* Tap vertical: Barramento de Dados -> R0 (x=402) com derivação para R1 */}
          <polyline
            points="402,236 402,111 414,111"
            fill="none"
            stroke={r0OnData ? "#1b4f9c" : "#161616"}
            strokeWidth={r0OnData ? "1.9" : "1.2"}
          />
          <line
            x1="402"
            y1="153"
            x2="414"
            y2="153"
            stroke="#161616"
            strokeWidth="1.2"
          />
          <circle
            cx="402"
            cy="153"
            r="2.4"
            fill={r0OnData ? "#1b4f9c" : "#161616"}
          />
          <circle
            cx="402"
            cy="236"
            r={r0OnData ? "3.8" : "2.8"}
            fill={r0OnData ? "#1b4f9c" : "#161616"}
          />

          {/* Tap vertical: Saída da ULA -> Barramento de Dados */}
          <polyline
            points="588,132 602,132 602,236"
            fill="none"
            stroke={aluToBus ? "#1b4f9c" : "#161616"}
            strokeWidth={aluToBus ? "1.9" : "1.2"}
          />
          <circle
            cx="602"
            cy="236"
            r={aluToBus ? "3.8" : "2.8"}
            fill={aluToBus ? "#1b4f9c" : "#161616"}
          />

          {/* Tap vertical direto: Barramento de Dados <-> topo direito do MDR (x=256) */}
          <line
            x1="256"
            y1="236"
            x2="256"
            y2="296"
            stroke={isTarget("mdr") && dataActive ? "#1b4f9c" : "#161616"}
            strokeWidth={isTarget("mdr") && dataActive ? "1.9" : "1.2"}
          />
          <circle
            cx="256"
            cy="236"
            r={isTarget("mdr") && dataActive ? "3.8" : "2.8"}
            fill={isTarget("mdr") && dataActive ? "#1b4f9c" : "#161616"}
          />

          {/* 3. BARRAMENTO DE ENDEREÇOS (PC -> MAR) */}
          <path
            d="M 164 112 L 122 112 L 122 230 A 6 6 0 0 1 122 242 L 122 355 L 156 355"
            fill="none"
            stroke={step.pcToMarActive ? "#1b4f9c" : "#161616"}
            strokeWidth={step.pcToMarActive ? "1.9" : "1.2"}
          />
          {!step.pcToMarActive && (
            <MidArrow x={122} y={304} dir="down" color="#161616" />
          )}
          <text
            x="114"
            y="186"
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.3"
            fontWeight={step.pcToMarActive ? "500" : "400"}
            fill={step.pcToMarActive ? "#1b4f9c" : "#5c5c58"}
          >
            ENDER.
          </text>

          {/* ================= ENTRADA / SAÍDA ================= */}
          <rect
            x="16"
            y="212"
            width="90"
            height="48"
            fill="#fcfcfa"
            stroke="#161616"
            strokeWidth="1.15"
          />
          <text
            x="61"
            y="233"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12.5"
            fontWeight="600"
            fill="#161616"
          >
            Entrada
          </text>
          <text
            x="61"
            y="249"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="9.8"
            fill="#5c5c58"
          >
            teclado / rede
          </text>

          <rect
            x="654"
            y="212"
            width="90"
            height="48"
            fill="#fcfcfa"
            stroke="#161616"
            strokeWidth="1.15"
          />
          <text
            x="699"
            y="233"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12.5"
            fontWeight="600"
            fill="#161616"
          >
            Saída
          </text>
          <text
            x="699"
            y="249"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="9.8"
            fill="#5c5c58"
          >
            tela / disco
          </text>

          {/* ================= MEMÓRIA PRINCIPAL (RAM) ================= */}
          <rect
            x="132"
            y="274"
            width="496"
            height="112"
            fill="#fcfcfa"
            stroke="#161616"
            strokeWidth="1.25"
          />
          {/* Rótulo alinhado à esquerda, completamente livre do fio vertical em x=256 */}
          <text
            x="148"
            y="290"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="11.5"
            fontWeight="600"
            fill="#161616"
          >
            Interface da RAM
          </text>
          <text
            x="472"
            y="290"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontSize="12"
            fontWeight="600"
            fill="#161616"
          >
            Memória Principal (Instruções + Dados)
          </text>

          {/* MDR (topo, conectado direto ao Barramento de Dados em x=256) */}
          <rect x="156" y="296" width="120" height="34" {...boxProps("mdr")} />
          <rect x="162" y="300" width="108" height="26" fill="#fcfcfa" />
          <text
            x="216"
            y="317"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.8"
            fontWeight="500"
            fill={isTarget("mdr") ? "#133870" : "#161616"}
          >
            MDR: {step.regs.MDR}
          </text>

          {/* MAR (base, conectado direto ao Barramento de Endereços em y=355) */}
          <rect x="156" y="338" width="120" height="34" {...boxProps("mar")} />
          <rect x="162" y="342" width="108" height="26" fill="#fcfcfa" />
          <text
            x="216"
            y="359"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10.2"
            fontWeight="500"
            fill={isTarget("mar") ? "#133870" : "#161616"}
          >
            MAR: {step.regs.MAR}
          </text>

          {/* Barramento interno Interface <-> Bloco de Células RAM */}
          <line
            x1="276"
            y1="313"
            x2="312"
            y2="313"
            stroke={isTarget("mdr") ? "#1b4f9c" : "#161616"}
            strokeWidth={isTarget("mdr") ? "1.6" : "1.1"}
          />
          <line
            x1="276"
            y1="355"
            x2="312"
            y2="355"
            stroke={isTarget("mar") ? "#1b4f9c" : "#161616"}
            strokeWidth={isTarget("mar") ? "1.6" : "1.1"}
          />
          {!isTarget("mar") && (
            <MidArrow x={294} y={355} dir="right" color="#161616" />
          )}

          {/* Borda da matriz de células da RAM */}
          <rect
            x="312"
            y="294"
            width="306"
            height="84"
            fill="none"
            stroke="#c8c8c2"
            strokeWidth="1"
            strokeDasharray="3 2"
          />

          {ramInstrRows.map((row, idx) => {
            const ry = 300 + idx * 25;
            const active = step.activeRamAddr === row.addr;
            return (
              <g key={row.addr}>
                <rect
                  x="320"
                  y={ry}
                  width="156"
                  height="21"
                  fill={active ? `url(#${idPrefix}-red-hatch)` : "#fcfcfa"}
                  stroke={active ? "#1b4f9c" : "#b8b8b2"}
                  strokeWidth={active ? "1.4" : "0.9"}
                />
                {active && (
                  <rect x="323" y={ry + 3} width="150" height="15" fill="#fcfcfa" />
                )}
                <text
                  x="328"
                  y={ry + 14}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.3"
                  fontWeight={active ? "500" : "400"}
                  fill={active ? "#1b4f9c" : "#5c5c58"}
                >
                  {row.addr}
                </text>
                <text
                  x="366"
                  y={ry + 14}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.5"
                  fontWeight={active ? "500" : "400"}
                  fill={active ? "#133870" : "#161616"}
                >
                  {row.val}
                </text>
              </g>
            );
          })}

          {ramDataRows.map((row, idx) => {
            const ry = 300 + idx * 25;
            const active = step.activeRamAddr === row.addr;
            return (
              <g key={row.addr}>
                <rect
                  x="488"
                  y={ry}
                  width="122"
                  height="21"
                  fill={active ? `url(#${idPrefix}-red-hatch)` : "#fcfcfa"}
                  stroke={active ? "#1b4f9c" : "#b8b8b2"}
                  strokeWidth={active ? "1.4" : "0.9"}
                />
                {active && (
                  <rect x="491" y={ry + 3} width="116" height="15" fill="#fcfcfa" />
                )}
                <text
                  x="498"
                  y={ry + 14}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="9.3"
                  fontWeight={active ? "500" : "400"}
                  fill={active ? "#1b4f9c" : "#5c5c58"}
                >
                  {row.addr}
                </text>
                <text
                  x="592"
                  y={ry + 14}
                  textAnchor="end"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="10"
                  fontWeight="500"
                  fill={active ? "#133870" : "#161616"}
                >
                  {row.val}
                </text>
              </g>
            );
          })}
          <text
            x="549"
            y="366"
            textAnchor="middle"
            fontFamily="Newsreader, Georgia, serif"
            fontStyle="italic"
            fontSize="9.8"
            fill="#5c5c58"
          >
            seção de dados
          </text>

          {/* Única seta sequencial do passo atual */}
          <SequentialPathFlow key={`flow-${stepIdx}`} segments={stepSegments} />
        </svg>

        {/* Faixa de registradores */}
        <div className="vn-registers">
          {(["PC", "MAR", "MDR", "IR", "R0", "R1"] as RegId[]).map((r) => {
            const changed = step.changedRegs.includes(r);
            return (
              <div
                key={r}
                className={changed ? "vn-reg vn-reg--active" : "vn-reg"}
              >
                <span className="vn-reg-name">{r}</span>
                <span className="vn-reg-val">{step.regs[r]}</span>
              </div>
            );
          })}
        </div>

        {/* Controles */}
        <div className="interactive-controls">
          <button
            type="button"
            className="editorial-btn"
            onClick={handlePrev}
            disabled={stepIdx === 0}
          >
            ← Anterior
          </button>
          <button
            type="button"
            className="editorial-btn editorial-btn--active"
            onClick={handleNext}
            disabled={stepIdx >= STEPS.length - 1}
          >
            Próximo passo →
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
          <span className="lab-readout-tag">{step.instruction}</span>
          <strong>{step.title}.</strong> {step.explanation}
        </div>
      </div>
    </div>
  );
}

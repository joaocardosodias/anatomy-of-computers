import { MDXProvider } from "@mdx-js/react";
import {
  AcademicTable,
  BroadsheetCol,
  BroadsheetColumns,
  BroadsheetSpan,
  DropCapParagraph,
  EditorialPlate,
  ExerciseBox,
  FramedBox,
  MilestoneTimeline,
  ProcessFlow,
  ProofPlate,
  RuleBand,
  SectionHeading,
  SourcesFooter,
  WorkedCalculation,
} from "../components/EditorialPrimitives";
import {
  MorsePartitionsDiagram,
  NoiseMarginDiagram,
  ParityGrid2DDiagram,
} from "../components/diagrams/Ch01Diagrams";
import {
  AbacusBoardDiagram,
  HexColorAnatomyDiagram,
  OverflowOdometerDiagram,
} from "../components/diagrams/Ch02Diagrams";
import {
  FloatingPointSpacingDiagram,
  Ieee754AnatomyDiagram,
  SignExtensionDiagram,
  SignedOverflowDiagram,
  TwosComplementNegationDiagram,
  TwosComplementWeightsDiagram,
  TwosComplementWheelDiagram,
  Utf8BitLayoutDiagram,
} from "../components/diagrams/Ch03Diagrams";
import {
  BooleanOperatorsDiagram,
  DeMorganDualityDiagram,
  MintermsSopDiagram,
  NandUniversalityDiagram,
  NorUniversalityDiagram,
} from "../components/diagrams/Ch04Diagrams";
import {
  CmosCompoundXorDiagram,
  CmosGatesDiagram,
  MosfetSwitchDiagram,
  OhmsLawCircuitDiagram,
} from "../components/diagrams/Ch05Diagrams";
import {
  BatteryBulbCircuitDiagram,
  JouleHeatingDiagram,
  ParallelSwitchDiagram,
  RelayCutawayActionDiagram,
  RelayNandDiagram,
  RelayNorDiagram,
  RelayNotDiagram,
  RelayParallelOrDiagram,
  RelaySeriesAndDiagram,
  RelayCascadeDiagram,
  RelayXorDiagram,
  SeriesSwitchDiagram,
  ShortCircuitDiagram,
} from "../components/interactive/Ch05AnimatedCircuits";
import { AbstractionLayersDemo } from "../components/interactive/AbstractionLayersDemo";
import { BooleanTruthTableDemo } from "../components/interactive/BooleanTruthTableDemo";
import { BrailleCellDemo } from "../components/interactive/BrailleCellDemo";
import { CircuitOhmDemo } from "../components/interactive/CircuitOhmDemo";
import { CmosGateDemo } from "../components/interactive/CmosGateDemo";
import { DeMorganDemo } from "../components/interactive/DeMorganDemo";
import { Float32ExplorerDemo } from "../components/interactive/Float32ExplorerDemo";
import { MorseTreeDemo } from "../components/interactive/MorseTreeDemo";
import { NandBuilderDemo } from "../components/interactive/NandBuilderDemo";
import { PositionalBaseDemo } from "../components/interactive/PositionalBaseDemo";
import { PositionalCounterDemo } from "../components/interactive/PositionalCounterDemo";
import { RelaySwitchDemo } from "../components/interactive/RelaySwitchDemo";
import {
  DopingLatticeDemo,
  MosfetChannelDemo,
  PassStrengthDiagram,
  RelayToMosfetDiagram,
} from "../components/interactive/Ch05TransistorFigures";
import { SopSynthesizerDemo } from "../components/interactive/SopSynthesizerDemo";
import { TextEncodingDemo } from "../components/interactive/TextEncodingDemo";
import { TriStateBusDemo } from "../components/interactive/TriStateBusDemo";
import { TwosComplementDemo } from "../components/interactive/TwosComplementDemo";
import { VonNeumannCycleDemo } from "../components/interactive/VonNeumannCycleDemo";
import type { SubchapterMeta } from "../content/chapters";
import { ALL_SUBCHAPTERS } from "../content/chapters";

const MDX_COMPONENTS = {
  BroadsheetColumns,
  BroadsheetCol,
  BroadsheetSpan,
  SectionHeading,
  DropCapParagraph,
  RuleBand,
  ExerciseBox,
  FramedBox,
  AcademicTable,
  MilestoneTimeline,
  ProcessFlow,
  SourcesFooter,
  EditorialPlate,
  ProofPlate,
  WorkedCalculation,
  MorsePartitionsDiagram,
  NoiseMarginDiagram,
  ParityGrid2DDiagram,
  AbacusBoardDiagram,
  HexColorAnatomyDiagram,
  OverflowOdometerDiagram,
  TwosComplementWheelDiagram,
  TwosComplementWeightsDiagram,
  TwosComplementNegationDiagram,
  SignExtensionDiagram,
  SignedOverflowDiagram,
  FloatingPointSpacingDiagram,
  Ieee754AnatomyDiagram,
  Utf8BitLayoutDiagram,
  BooleanOperatorsDiagram,
  DeMorganDualityDiagram,
  MintermsSopDiagram,
  NandUniversalityDiagram,
  NorUniversalityDiagram,
  BatteryBulbCircuitDiagram,
  SeriesSwitchDiagram,
  ParallelSwitchDiagram,
  JouleHeatingDiagram,
  ShortCircuitDiagram,
  OhmsLawCircuitDiagram,
  RelayCutawayActionDiagram,
  RelayNotDiagram,
  RelaySeriesAndDiagram,
  RelayParallelOrDiagram,
  RelayNandDiagram,
  RelayNorDiagram,
  RelayXorDiagram,
  RelayCascadeDiagram,
  RelayToMosfetDiagram,
  DopingLatticeDemo,
  MosfetChannelDemo,
  PassStrengthDiagram,
  MosfetSwitchDiagram,
  CmosGatesDiagram,
  CmosCompoundXorDiagram,
  CircuitOhmDemo,
  RelaySwitchDemo,
  CmosGateDemo,
  BooleanTruthTableDemo,
  DeMorganDemo,
  SopSynthesizerDemo,
  NandBuilderDemo,
  MorseTreeDemo,
  BrailleCellDemo,
  PositionalCounterDemo,
  PositionalBaseDemo,
  TwosComplementDemo,
  Float32ExplorerDemo,
  TextEncodingDemo,
  AbstractionLayersDemo,
  TriStateBusDemo,
  VonNeumannCycleDemo,
};

export function ChapterPage({ chapter }: { chapter: SubchapterMeta }) {
  const ChapterContent = chapter.component;
  const currentIdx = ALL_SUBCHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const nextPublished = ALL_SUBCHAPTERS.slice(currentIdx + 1).find(
    (c) => c.status === "published"
  );
  const prevPublished = [...ALL_SUBCHAPTERS.slice(0, currentIdx)]
    .reverse()
    .find((c) => c.status === "published");

  return (
    <article>
      {ChapterContent ? (
        <MDXProvider components={MDX_COMPONENTS}>
          <ChapterContent components={MDX_COMPONENTS} />
        </MDXProvider>
      ) : (
        <header className="masthead">
          <p className="masthead-eyebrow">Em breve</p>
          <h1 className="masthead-title masthead-title--chapter">
            {chapter.title}
          </h1>
          <p className="masthead-subtitle">Conteúdo planejado.</p>
        </header>
      )}

      <nav className="chapter-nav" aria-label="Navegação entre seções">
        {prevPublished ? (
          <a
            href={`#/cap/${prevPublished.slug}`}
            className="chapter-nav-link"
          >
            ← {prevPublished.number} · {prevPublished.title}
          </a>
        ) : (
          <a href="#/" className="chapter-nav-link">
            ← Voltar à capa
          </a>
        )}

        {nextPublished ? (
          <a
            href={`#/cap/${nextPublished.slug}`}
            className="chapter-nav-link"
          >
            {nextPublished.number} · {nextPublished.title} →
          </a>
        ) : (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--ink-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Próxima seção em breve
          </span>
        )}
      </nav>
    </article>
  );
}

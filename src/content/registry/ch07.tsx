import type { ComponentType } from "react";
import {
  AcademicTable,
  BroadsheetCol,
  BroadsheetColumns,
  BroadsheetSpan,
  DropCapParagraph,
  FramedBox,
  RuleBand,
  SectionHeading,
  SourcesFooter,
} from "../../components/EditorialPrimitives";
import {
  AsyncRippleCounterDiagram,
  BistableLoopDiagram,
  ClockWaveformDiagram,
  DLatchDiagram,
  DLatchWaveformDiagram,
  DramCellDiagram,
  DramRefreshDiagram,
  FlipFlopWaveformDiagram,
  FloatingGateDiagram,
  FrequencyComparisonDiagram,
  FsmCircuitDiagram,
  FsmStateGraphDiagram,
  HoldTimingDiagram,
  MaskRomDiagram,
  MasterSlaveFlipFlopDiagram,
  MealyFsmDiagram,
  MetastableStateDiagram,
  MooreFsmDiagram,
  Synchronizer2FFDiagram,
  RamMatrixOrganizationDiagram,
  Register4BitDiagram,
  RingOscillatorDiagram,
  RingOscillatorWaveformDiagram,
  SetupTimingDiagram,
  SramCellDiagram,
  SrLatchDiagram,
  SyncCounter4BitDiagram,
} from "../../components/diagrams/Ch07Diagrams";
import { EndiannessMemoryLab } from "../../components/interactive/Ch07SequentialLabs";

import Sec7_1 from "../ch07/7-1-realimentacao-estado-e-clock.mdx";
import Sec7_2 from "../ch07/7-2-latches-sr-e-d.mdx";
import Sec7_3 from "../ch07/7-3-flip-flops-registradores-contadores.mdx";
import Sec7_4 from "../ch07/7-4-propagacao-setup-hold-metaestabilidade.mdx";
import Sec7_5 from "../ch07/7-5-maquinas-de-estados-finitos.mdx";
import Sec7_6 from "../ch07/7-6-sram-dram-refresh.mdx";
import Sec7_7 from "../ch07/7-7-organizacao-da-ram-e-endianness.mdx";
import Sec7_8 from "../ch07/7-8-rom-memoria-nao-volatil-boot.mdx";

export const components: Record<string, ComponentType<any>> = {
  BroadsheetColumns,
  BroadsheetCol,
  BroadsheetSpan,
  SectionHeading,
  DropCapParagraph,
  RuleBand,
  FramedBox,
  AcademicTable,
  SourcesFooter,
  AsyncRippleCounterDiagram,
  BistableLoopDiagram,
  ClockWaveformDiagram,
  DLatchDiagram,
  DLatchWaveformDiagram,
  DramCellDiagram,
  DramRefreshDiagram,
  FlipFlopWaveformDiagram,
  FloatingGateDiagram,
  FrequencyComparisonDiagram,
  FsmCircuitDiagram,
  FsmStateGraphDiagram,
  HoldTimingDiagram,
  MaskRomDiagram,
  MasterSlaveFlipFlopDiagram,
  MealyFsmDiagram,
  MetastableStateDiagram,
  MooreFsmDiagram,
  Synchronizer2FFDiagram,
  RamMatrixOrganizationDiagram,
  Register4BitDiagram,
  RingOscillatorDiagram,
  RingOscillatorWaveformDiagram,
  SetupTimingDiagram,
  SramCellDiagram,
  SrLatchDiagram,
  SyncCounter4BitDiagram,
  EndiannessMemoryLab,
};

export const sections: Record<string, ComponentType<any>> = {
  "7-1-realimentacao-estado-e-clock": Sec7_1,
  "7-2-latches-sr-e-d": Sec7_2,
  "7-3-flip-flops-registradores-contadores": Sec7_3,
  "7-4-propagacao-setup-hold-metaestabilidade": Sec7_4,
  "7-5-maquinas-de-estados-finitos": Sec7_5,
  "7-6-sram-dram-refresh": Sec7_6,
  "7-7-organizacao-da-ram-e-endianness": Sec7_7,
  "7-8-rom-memoria-nao-volatil-boot": Sec7_8,
};

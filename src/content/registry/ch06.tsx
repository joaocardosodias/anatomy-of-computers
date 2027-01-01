import type { ComponentType } from "react";
import {
  AcademicTable,
  BroadsheetCol,
  BroadsheetColumns,
  BroadsheetSpan,
  DropCapParagraph,
  EditorialPlate,
  FramedBox,
  ProcessFlow,
  ProofPlate,
  RuleBand,
  SectionHeading,
  SourcesFooter,
  WorkedCalculation,
} from "../../components/EditorialPrimitives";
import {
  AluArchitectureDiagram,
  ArrayMultiplierDiagram,
  BarrelShifterDiagram,
  BinaryAdditionPaperDiagram,
  CarryLookaheadDiagram,
  Decoder2To4Diagram,
  DecoderExpansionDiagram,
  FullAdderBlockDiagram,
  FullAdderDiagram,
  HalfAdderBlockDiagram,
  HalfAdderDiagram,
  Mux2To1Diagram,
  Mux4To1TreeDiagram,
  OnesComplementBlockDiagram,
  OnesComplementDiagram,
  RippleAdderSubtractorDiagram,
  RippleCarry4BitBlockDiagram,
  RippleCarry4BitDiagram,
} from "../../components/diagrams/Ch06Diagrams";
import {
  FullAdderCircuitLab,
} from "../../components/interactive/Ch06CombinationalLabs";

import Sec6_1 from "../ch06/6-1-half-adder-e-full-adder.mdx";
import Sec6_2 from "../ch06/6-2-ripple-carry-adder-e-subtrator.mdx";
import Sec6_3 from "../ch06/6-3-decodificadores.mdx";
import Sec6_4 from "../ch06/6-4-multiplexadores.mdx";
import Sec6_5 from "../ch06/6-5-carry-lookahead-multiplicador-shifter.mdx";
import Sec6_6 from "../ch06/6-6-alu-operacoes-bit-a-bit-flags.mdx";

export const components: Record<string, ComponentType<any>> = {
  BroadsheetColumns,
  BroadsheetCol,
  BroadsheetSpan,
  SectionHeading,
  DropCapParagraph,
  RuleBand,
  FramedBox,
  AcademicTable,
  ProcessFlow,
  SourcesFooter,
  EditorialPlate,
  ProofPlate,
  WorkedCalculation,
  AluArchitectureDiagram,
  ArrayMultiplierDiagram,
  BarrelShifterDiagram,
  BinaryAdditionPaperDiagram,
  CarryLookaheadDiagram,
  Decoder2To4Diagram,
  DecoderExpansionDiagram,
  FullAdderBlockDiagram,
  FullAdderDiagram,
  HalfAdderBlockDiagram,
  HalfAdderDiagram,
  Mux2To1Diagram,
  Mux4To1TreeDiagram,
  OnesComplementBlockDiagram,
  OnesComplementDiagram,
  RippleAdderSubtractorDiagram,
  RippleCarry4BitBlockDiagram,
  RippleCarry4BitDiagram,
  FullAdderCircuitLab,
};

export const sections: Record<string, ComponentType<any>> = {
  "6-1-half-adder-e-full-adder": Sec6_1,
  "6-2-ripple-carry-adder-e-subtrator": Sec6_2,
  "6-3-decodificadores": Sec6_3,
  "6-4-multiplexadores": Sec6_4,
  "6-5-carry-lookahead-multiplicador-shifter": Sec6_5,
  "6-6-alu-operacoes-bit-a-bit-flags": Sec6_6,
};

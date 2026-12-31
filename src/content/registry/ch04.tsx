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
  AndGateDiagram,
  BooleanOperatorsDiagram,
  DeMorganDualityDiagram,
  DeMorganFirstLawDiagram,
  DeMorganSecondLawDiagram,
  MintermsSopDiagram,
  NandAndDiagram,
  NandNotDiagram,
  NandOrDiagram,
  NandUniversalityDiagram,
  NandXorDiagram,
  NorAndDiagram,
  NorNotDiagram,
  NorOrDiagram,
  NorUniversalityDiagram,
  NorXorDiagram,
  NotGateDiagram,
  OrGateDiagram,
  XorGateDiagram,
} from "../../components/diagrams/Ch04Diagrams";
import { SopSynthesizerDemo } from "../../components/interactive/SopSynthesizerDemo";

import Sec4_1 from "../ch04/4-1-algebra-booleana-e-tabelas-verdade.mdx";
import Sec4_2 from "../ch04/4-2-identidades-e-leis-de-de-morgan.mdx";
import Sec4_3 from "../ch04/4-3-da-tabela-verdade-a-expressao.mdx";
import Sec4_4 from "../ch04/4-4-universalidade-nand-e-nor.mdx";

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
  AndGateDiagram,
  BooleanOperatorsDiagram,
  DeMorganDualityDiagram,
  DeMorganFirstLawDiagram,
  DeMorganSecondLawDiagram,
  MintermsSopDiagram,
  NandAndDiagram,
  NandNotDiagram,
  NandOrDiagram,
  NandUniversalityDiagram,
  NandXorDiagram,
  NorAndDiagram,
  NorNotDiagram,
  NorOrDiagram,
  NorUniversalityDiagram,
  NorXorDiagram,
  NotGateDiagram,
  OrGateDiagram,
  XorGateDiagram,
  SopSynthesizerDemo,
};

export const sections: Record<string, ComponentType<any>> = {
  "4-1-algebra-booleana-e-tabelas-verdade": Sec4_1,
  "4-2-identidades-e-leis-de-de-morgan": Sec4_2,
  "4-3-da-tabela-verdade-a-expressao": Sec4_3,
  "4-4-universalidade-nand-e-nor": Sec4_4,
};

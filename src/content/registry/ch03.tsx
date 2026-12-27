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
  FloatingPointSpacingDiagram,
  Ieee754AnatomyDiagram,
  SignExtensionDiagram,
  SignedOverflowDiagram,
  TwosComplementNegationDiagram,
  TwosComplementWeightsDiagram,
  TwosComplementWheelDiagram,
  Utf8BitLayoutDiagram,
} from "../../components/diagrams/Ch03Diagrams";
import { Float32ExplorerDemo } from "../../components/interactive/Float32ExplorerDemo";
import { TextEncodingDemo } from "../../components/interactive/TextEncodingDemo";
import { TwosComplementDemo } from "../../components/interactive/TwosComplementDemo";

import Sec3_1 from "../ch03/3-1-negativos-e-complemento-de-2.mdx";
import Sec3_2 from "../ch03/3-2-aritmetica-extensao-e-overflow.mdx";
import Sec3_3 from "../ch03/3-3-fracoes-ponto-fixo-e-flutuante.mdx";
import Sec3_4 from "../ch03/3-4-ieee-754-precisao-nan-subnormais.mdx";
import Sec3_5 from "../ch03/3-5-texto-ascii-unicode-utf8.mdx";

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
  FloatingPointSpacingDiagram,
  Ieee754AnatomyDiagram,
  SignExtensionDiagram,
  SignedOverflowDiagram,
  TwosComplementNegationDiagram,
  TwosComplementWeightsDiagram,
  TwosComplementWheelDiagram,
  Utf8BitLayoutDiagram,
  Float32ExplorerDemo,
  TextEncodingDemo,
  TwosComplementDemo,
};

export const sections: Record<string, ComponentType<any>> = {
  "3-1-negativos-e-complemento-de-2": Sec3_1,
  "3-2-aritmetica-extensao-e-overflow": Sec3_2,
  "3-3-fracoes-ponto-fixo-e-flutuante": Sec3_3,
  "3-4-ieee-754-precisao-nan-subnormais": Sec3_4,
  "3-5-texto-ascii-unicode-utf8": Sec3_5,
};

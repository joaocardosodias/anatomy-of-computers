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
  MorsePartitionsDiagram,
  NoiseMarginDiagram,
} from "../../components/diagrams/Ch01Diagrams";
import { BrailleCellDemo } from "../../components/interactive/BrailleCellDemo";
import { MorseTreeDemo } from "../../components/interactive/MorseTreeDemo";

import Sec1_1 from "../ch01/1-1-comunicar-a-distancia.mdx";
import Sec1_2 from "../ch01/1-2-telegrafo-e-morse.mdx";
import Sec1_3 from "../ch01/1-3-arvore-prefixos-e-pausa.mdx";
import Sec1_4 from "../ch01/1-4-braille-e-modos.mdx";
import Sec1_5 from "../ch01/1-5-sinal-codigo-bit-e-byte.mdx";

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
  MorsePartitionsDiagram,
  NoiseMarginDiagram,
  BrailleCellDemo,
  MorseTreeDemo,
};

export const sections: Record<string, ComponentType<any>> = {
  "1-1-comunicar-a-distancia": Sec1_1,
  "1-2-telegrafo-e-morse": Sec1_2,
  "1-3-arvore-prefixos-e-pausa": Sec1_3,
  "1-4-braille-e-modos": Sec1_4,
  "1-5-sinal-codigo-bit-e-byte": Sec1_5,
};

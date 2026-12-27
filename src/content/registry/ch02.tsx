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
import { ParityGrid2DDiagram } from "../../components/diagrams/Ch01Diagrams";
import {
  AbacusBoardDiagram,
  HexColorAnatomyDiagram,
  OverflowOdometerDiagram,
} from "../../components/diagrams/Ch02Diagrams";
import { PositionalBaseDemo } from "../../components/interactive/PositionalBaseDemo";
import { PositionalCounterDemo } from "../../components/interactive/PositionalCounterDemo";

import Sec2_1 from "../ch02/2-1-romanos-e-abacos.mdx";
import Sec2_2 from "../ch02/2-2-sistema-posicional-e-zero.mdx";
import Sec2_3 from "../ch02/2-3-contagem-bases-e-vai-um.mdx";
import Sec2_4 from "../ch02/2-4-binario-nibbles-e-hex.mdx";
import Sec2_5 from "../ch02/2-5-conversoes-e-limites.mdx";
import Sec2_6 from "../ch02/2-6-deteccao-de-erros-paridade-checksums.mdx";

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
  ParityGrid2DDiagram,
  AbacusBoardDiagram,
  HexColorAnatomyDiagram,
  OverflowOdometerDiagram,
  PositionalBaseDemo,
  PositionalCounterDemo,
};

export const sections: Record<string, ComponentType<any>> = {
  "2-1-romanos-e-abacos": Sec2_1,
  "2-2-sistema-posicional-e-zero": Sec2_2,
  "2-3-contagem-bases-e-vai-um": Sec2_3,
  "2-4-binario-nibbles-e-hex": Sec2_4,
  "2-5-conversoes-e-limites": Sec2_5,
  "2-6-deteccao-de-erros-paridade-checksums": Sec2_6,
};

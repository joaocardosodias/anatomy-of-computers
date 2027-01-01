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
  CmosAndDiagram,
  CmosAoiDiagram,
  CmosNandDiagram,
  CmosNorDiagram,
  CmosNotDiagram,
  CmosXorVariantsDiagram,
  OhmsLawCircuitDiagram,
} from "../../components/diagrams/Ch05Diagrams";
import {
  BatteryBulbCircuitDiagram,
  JouleCollisionDiagram,
  JoulePowerDiagram,
  ParallelSwitchDiagram,
  RelayCascadeDiagram,
  RelayCutawayActionDiagram,
  RelayNandDiagram,
  RelayNorDiagram,
  RelayNotDiagram,
  RelayParallelOrDiagram,
  RelaySeriesAndDiagram,
  RelayXorDiagram,
  SeriesSwitchDiagram,
  ShortCircuitDiagram,
} from "../../components/interactive/Ch05AnimatedCircuits";
import { PullUpVsCmosDemo, StrongWeakComparisonDiagram } from "../../components/interactive/Ch05MosfetLab";
import {
  NmosCutawayDiagram,
  PmosCutawayDiagram,
  SiliconPureDiagram,
  SiliconTypeNDiagram,
  SiliconTypePDiagram,
} from "../../components/interactive/Ch05TransistorFigures";

import Sec5_1 from "../ch05/5-1-anatomia-de-um-circuito.mdx";
import Sec5_2 from "../ch05/5-2-telegrafo-longa-distancia-e-rele.mdx";
import Sec5_3 from "../ch05/5-3-transistores-nmos-e-pmos.mdx";
import Sec5_4 from "../ch05/5-4-portas-not-nand-nor-cmos.mdx";
import Sec5_5 from "../ch05/5-5-portas-compostas-e-xor-em-circuitos.mdx";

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
  CmosAndDiagram,
  CmosAoiDiagram,
  CmosNandDiagram,
  CmosNorDiagram,
  CmosNotDiagram,
  CmosXorVariantsDiagram,
  OhmsLawCircuitDiagram,
  BatteryBulbCircuitDiagram,
  JouleCollisionDiagram,
  JoulePowerDiagram,
  ParallelSwitchDiagram,
  RelayCascadeDiagram,
  RelayCutawayActionDiagram,
  RelayNandDiagram,
  RelayNorDiagram,
  RelayNotDiagram,
  RelayParallelOrDiagram,
  RelaySeriesAndDiagram,
  RelayXorDiagram,
  SeriesSwitchDiagram,
  ShortCircuitDiagram,
  PullUpVsCmosDemo,
  StrongWeakComparisonDiagram,
  NmosCutawayDiagram,
  PmosCutawayDiagram,
  SiliconPureDiagram,
  SiliconTypeNDiagram,
  SiliconTypePDiagram,
};

export const sections: Record<string, ComponentType<any>> = {
  "5-1-anatomia-de-um-circuito": Sec5_1,
  "5-2-telegrafo-longa-distancia-e-rele": Sec5_2,
  "5-3-transistores-nmos-e-pmos": Sec5_3,
  "5-4-portas-not-nand-nor-cmos": Sec5_4,
  "5-5-portas-compostas-e-xor-em-circuitos": Sec5_5,
};

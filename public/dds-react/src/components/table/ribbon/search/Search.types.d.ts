import { DDSTableProps, SearchParams } from '../../Table.types';

import * as tableTypes from "@core/components/table/table.types";
export interface DDSTableRibbonSearchProps {
    localization: DDSTableProps["localization"];
    density?: tableTypes.Density;
    ribbonWidth: number;
    searchParams?: SearchParams;
}

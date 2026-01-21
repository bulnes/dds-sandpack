import { Localization, ColumnsSchema, DDSTableProps } from '../../Table.types';

export interface DDSTableHeadRowProps {
    columns: ColumnsSchema;
    componentKey: number;
    expandableRows: DDSTableProps["expandableRows"];
    localization: Localization;
}

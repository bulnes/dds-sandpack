import { ColumnsSchema, DDSTableProps, Localization } from '../Table.types';

export interface DDSTableHeadProps {
    columnFilter: DDSTableProps["columnFilter"];
    columns: ColumnsSchema;
    componentKey: number;
    expandableRows: DDSTableProps["expandableRows"];
    localization: Localization;
}

import { ColumnsSchema, DDSTableProps } from '../Table.types';

export interface DDSTableBodyProps {
    columns: ColumnsSchema;
    componentKey: number;
    data: DDSTableProps["data"];
    expandableRows: DDSTableProps["expandableRows"];
    localization: DDSTableProps["localization"];
}

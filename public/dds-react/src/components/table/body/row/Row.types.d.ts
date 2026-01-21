import { ColumnsSchema, DDSTableProps, DataRow } from '../../Table.types';

export interface DDSTableBodyRowProps {
    columns: ColumnsSchema;
    componentKey: number;
    expandableRows: DDSTableProps["expandableRows"];
    index: number;
    localization: DDSTableProps["localization"];
    row: DataRow;
}

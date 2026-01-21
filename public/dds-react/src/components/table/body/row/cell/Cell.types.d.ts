import { ColumnSchema, DataCell, DataRow } from '../../../Table.types';

export interface DDSTableBodyCellProps {
    cell: DataCell;
    column: ColumnSchema;
    columnIndex: number;
    row: DataRow;
    rowIndex: number;
}

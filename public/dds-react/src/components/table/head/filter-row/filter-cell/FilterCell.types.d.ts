import { ColumnSchema, Localization } from '../../../Table.types';

export interface DDSTableHeadFilterCellProps {
    column: ColumnSchema;
    columnIndex: number;
    localization: Localization;
}

import { ColumnsSchema, DDSTableProps, Localization } from '../../Table.types';

export interface DDSTableHeadFilterRowProps {
    expandableRows: DDSTableProps["expandableRows"];
    columns: ColumnsSchema;
    componentKey: number;
    localization: Localization;
}

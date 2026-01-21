import { DDSTableProps, SearchParams } from '../Table.types';
import { Density } from '../../../../core/components/table/table.types';

export interface DDSTableRibbonProps {
    bulkActions: DDSTableProps["bulkActions"];
    localization: DDSTableProps["localization"];
    density?: Density;
    onBulkActionsWidthChange: DDSTableProps["onBulkActionsWidthChange"];
    search: DDSTableProps["search"];
    searchParams?: SearchParams;
}

import { FitColumnsState } from './useTableColumnsWidth';
import { PinStatePosition } from './useTablePin';
import { ColumnSchema } from '../Table.types';
import { PinState } from '../../../../core/components/table/table.types';
import { CSSProperties } from 'react';

interface UseTableCellProps {
    columnIndex: number;
}
export declare const useTableCell: (props: UseTableCellProps) => {
    getCellPinStyles: (pinState: PinState, pinStatePosition: PinStatePosition) => CSSProperties;
    getCellWidthStyles: (columnSchema: ColumnSchema, fitColumnsState: FitColumnsState, shouldUpdateFit: boolean) => CSSProperties;
};
export {};

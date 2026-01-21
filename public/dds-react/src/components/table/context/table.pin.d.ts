import { PinStatePosition } from '../hooks/useTablePin';
import { DDSTableProps } from '../Table.types';
import { PinState } from '../../../../core/components/table/table.types';

export interface DDSTablePinContextProps {
    isColumnPinnable: (index: number) => boolean;
    isColumnPinnedAnchor: (index: number) => boolean;
    isColumnPinnedEnd: (index: number) => boolean;
    isColumnPinnedStart: (index: number) => boolean;
    pinnable: Required<DDSTableProps["pinnable"]>;
    pinState: PinState;
    pinStatePosition: PinStatePosition;
    togglePin: (index: number) => void;
}
export declare const DDSTablePinContext: import('react').Context<DDSTablePinContextProps | null>;
export declare const useTablePinContext: () => DDSTablePinContextProps;

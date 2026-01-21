import { FitColumnsState } from '../hooks/useTableColumnsWidth';

export interface DDSTableColumnsWidthContextProps {
    fitColumnsState: FitColumnsState;
    shouldUpdateFit: boolean;
    hasFitColumns: boolean;
    isFitColumnsApplied: boolean;
}
export declare const DDSTableColumnsWidthContext: import('react').Context<DDSTableColumnsWidthContextProps | null>;
export declare const useTableColumnsWidthContext: () => DDSTableColumnsWidthContextProps;

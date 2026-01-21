import { DDSDefaultAPI } from '../../types/api.ts';
import { DDSLabelProps } from '../label/Label.types.ts';
import { Localization, Size } from '../../../core/components/search/search.types.ts';

export interface DDSSearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "defaultValue" | "size" | "value"> {
    defaultValue?: string;
    inactive?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    localization?: Localization;
    onSearchChange?: (value: string) => void;
    onSearchButtonClick?: (value: string) => void;
    onClearButtonClick?: (value: string) => void;
    size?: Size;
    value?: string;
}
export type DDSSearchAPI = DDSDefaultAPI<HTMLInputElement>;

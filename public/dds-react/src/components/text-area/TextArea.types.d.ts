import { DDSDefaultAPI } from '../../types/api.ts';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types.ts';
import { DDSHelperTextProps } from '../helper-text/HelperText.types.ts';
import { DDSLabelProps } from '../label/Label.types.ts';
import { Localization, Size } from '../../../core/components/text-area/text-area.types.ts';

export interface DDSTextAreaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
    counter?: boolean;
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    inactive?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    localization?: Localization;
    counterMax?: number;
    separator?: string;
    size?: Size;
}
export interface DDSTextAreaAPI extends DDSDefaultAPI<HTMLTextAreaElement> {
    counter: HTMLSpanElement | null;
}

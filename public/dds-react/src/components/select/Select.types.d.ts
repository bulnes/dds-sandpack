import { DDSDefaultAPI } from '../../types/api.ts';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types.ts';
import { DDSHelperTextProps } from '../helper-text/HelperText.types.ts';
import { DDSLabelProps } from '../label/Label.types.ts';
import { Size } from '../../../core/components/select/select.types.ts';

export interface DDSSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    inactive?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    size?: Size;
    required?: boolean;
    placeholder?: string;
}
export interface DDSSelectAPI extends DDSDefaultAPI<HTMLSelectElement> {
    select: HTMLSelectElement | null;
}

import { DDSDefaultAPI } from '../../types/api';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types';
import { DDSLabelProps } from '../label/Label.types';
import { Size } from '../../../core/components/checkbox/checkbox.types';

export interface DDSCheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    size?: Size;
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    inactive?: boolean;
    indeterminate?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
}
export interface DDSCheckboxAPI extends DDSDefaultAPI<HTMLInputElement> {
    checkbox: HTMLInputElement | null;
}

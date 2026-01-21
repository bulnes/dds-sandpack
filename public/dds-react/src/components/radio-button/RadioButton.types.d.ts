import { DDSDefaultAPI } from '../../types/api';
import { DDSLabelProps } from '../label/Label.types';
import { Size } from '../../../core/components/radio-button/radio-button.types';

export interface DDSRadioButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    inactive?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    size?: Size;
}
export interface DDSRadioButtonAPI extends DDSDefaultAPI<HTMLInputElement> {
    radio: HTMLInputElement | null;
}

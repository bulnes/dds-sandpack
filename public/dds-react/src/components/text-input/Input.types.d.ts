import { DDSDefaultAPI } from '../../types/api.ts';
import { DDSButtonProps } from '../button/Button.types.ts';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types.ts';
import { DDSHelperTextProps } from '../helper-text/HelperText.types.ts';
import { DDSIconProps } from '../icon/Icon.types.ts';
import { DDSLabelProps } from '../label/Label.types.ts';
import { Name } from '../../../core/components/icon/icon.types.ts';
import { InputType, Size } from '../../../core/components/text-input/text-input.types.ts';

export interface DDSInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    icon?: Name | DDSIconProps;
    inactive?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    size?: Size;
    type?: InputType;
    button?: DDSButtonProps;
}
export interface DDSInputAPI extends DDSDefaultAPI<HTMLInputElement> {
    input: HTMLInputElement | null;
}

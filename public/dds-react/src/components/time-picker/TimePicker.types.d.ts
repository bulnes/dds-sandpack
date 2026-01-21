import { DDSTimePickerOptionProps } from './option/Option.types';
import { DDSDefaultAPI } from '../../types/api.ts';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types.ts';
import { DDSHelperTextProps } from '../helper-text/HelperText.types.ts';
import { DDSLabelProps } from '../label/Label.types.ts';
import { TimeslotDef } from '../../../core/js/time/time';
import { Size, Format, Interval } from '../../../core/components/time-picker/time-picker.types.ts';

export type AvailableTimes = Array<TimeslotDef>;
export interface DDSTimePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "defaultValue" | "size" | "value"> {
    allowFreeTimeChoice?: boolean;
    availableTimes?: AvailableTimes;
    closeOnScroll?: boolean;
    defaultValue?: DDSTimePickerOptionProps["value"];
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    inactive?: boolean;
    interval?: Interval;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    leadingZero?: boolean;
    localization?: Localization;
    onTimeChange?: (value: DDSTimePickerOptionProps["value"]) => void;
    onErrorChange?: (errorMessage: string) => void;
    size?: Size;
    timeFormat?: Format;
    value?: DDSTimePickerOptionProps["value"];
}
export interface DDSTimePickerAPI extends DDSDefaultAPI<HTMLInputElement> {
    clear: () => void;
    close: (focusInput?: boolean) => void;
    isValid: boolean;
    open: () => void;
    value: string | null;
}
export interface Localization {
    invalidTimeErrorMessage?: string;
    srUpdatedTimeText?: string;
    am?: string;
    pm?: string;
}

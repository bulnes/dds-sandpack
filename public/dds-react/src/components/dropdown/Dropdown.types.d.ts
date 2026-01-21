import { KeyboardFocusItemProps } from '../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSDefaultAPI } from '../../types/api';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types';
import { DDSHelperTextProps } from '../helper-text/HelperText.types';
import { DDSLabelProps } from '../label/Label.types';
import { Selection, Size } from '../../../core/components/dropdown/dropdown.types';

export interface DDSDropdownProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "defaultValue" | "size" | "value"> {
    closeOnScroll?: boolean;
    defaultValue?: Value;
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    inactive?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    localization?: Localization;
    onSelectionChange?: (value: Value) => void;
    options: Options;
    selectAll?: boolean;
    selection?: Selection;
    size?: Size;
    value?: Value;
}
export interface DDSDropdownAPI extends DDSDefaultAPI<HTMLInputElement> {
    clear: () => void;
    close: (focusInput?: boolean) => void;
    dropdown: HTMLInputElement | null;
    open: () => void;
    value: Value;
}
export type Options = (Option | Group)[];
export interface Option extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    inactive?: boolean;
    label: string;
    value: string;
}
export interface Group extends React.LiHTMLAttributes<HTMLLIElement> {
    label: string;
    options: Option[];
}
export type Value = string | string[] | null;
export interface Localization {
    noOptionsLabel?: string;
    selectedLabel?: string;
    selectAllLabel?: string;
    srClearLabel?: string;
}
export type OptionsSchema = (OptionSchema | GroupSchema)[];
export type OptionSchema = Option & KeyboardFocusItemProps;
export type GroupSchema = Omit<Group, "options"> & {
    options: OptionSchema[];
};

import { KeyboardFocus } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSTimePickerOptionProps } from '../option/Option.types';
import { Time } from '../../../../core/js/time/time';
import { RefObject } from 'react';

export interface DDSTimePickerContextValue {
    close: (focusInput?: boolean) => void;
    handleSelect: (option: DDSTimePickerOptionProps) => void;
    inputRef: RefObject<HTMLInputElement>;
    isInputFocused: boolean;
    isOpen: boolean;
    isPositioned: boolean;
    isTyping: boolean;
    keyboardFocus: KeyboardFocus<DDSTimePickerOptionProps>;
    preventKeyboardFocus: boolean;
    suggestedOption: Time | null;
    value: DDSTimePickerOptionProps["value"] | null;
}
export declare const DDSTimePickerContext: import('react').Context<DDSTimePickerContextValue | null>;
export declare const useTimePickerContext: () => DDSTimePickerContextValue;

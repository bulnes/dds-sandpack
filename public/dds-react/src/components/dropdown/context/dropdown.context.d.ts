import { KeyboardFocus } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSDropdownProps } from '../Dropdown.types';
import { DDSDropdownOptionProps } from '../option/Option.types';
import { Dispatch, RefObject, SetStateAction } from 'react';

export interface DDSDropdownContextValue {
    close: (focusInput?: boolean) => void;
    inputRef: RefObject<HTMLInputElement>;
    isAllSelected: boolean;
    isIndeterminate: boolean;
    isMultiple: boolean;
    isOpen: boolean;
    isPositioned: boolean;
    keyboardFocus: KeyboardFocus<DDSDropdownOptionProps>;
    value: DDSDropdownProps["value"];
    handleSelect: (option: DDSDropdownOptionProps) => void;
    handleSelectAll: () => void;
    setIsFiltering: Dispatch<SetStateAction<boolean>>;
}
export declare const DDSDropdownContext: import('react').Context<DDSDropdownContextValue | null>;
export declare const useDropdownContext: () => DDSDropdownContextValue;

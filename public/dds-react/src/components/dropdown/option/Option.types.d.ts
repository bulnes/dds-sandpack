import { KeyboardFocusItemProps } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';

export interface DDSDropdownOptionProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, KeyboardFocusItemProps {
    inactive?: boolean;
    label: string;
    value: string;
}

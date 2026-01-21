import { KeyboardFocusItemProps } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSDropdownProps } from '../Dropdown.types';

export interface DDSDropdownSelectAllProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, KeyboardFocusItemProps {
    localization: DDSDropdownProps["localization"];
}

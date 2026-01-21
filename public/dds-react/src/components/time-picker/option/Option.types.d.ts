import { Time } from '../../../../core/js/time/time';
import { KeyboardFocusItemProps } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';

export interface DDSTimePickerOptionProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, KeyboardFocusItemProps {
    value: string;
    time: Time;
}

import { KeyboardFocusItemProps } from '../../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSIconProps } from '../../../icon/Icon.types';

export interface DDSActionMenuOptionProps extends React.HTMLAttributes<HTMLButtonElement>, KeyboardFocusItemProps {
    inactive?: boolean;
    icon?: DDSIconProps["name"] | DDSIconProps;
    value: string;
}

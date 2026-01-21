import { KeyboardFocusItemProps } from '../../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSIconProps } from '../../../icon/Icon.types';

export interface DDSActionMenuActionProps extends React.HTMLAttributes<HTMLButtonElement>, KeyboardFocusItemProps {
    destructive?: boolean;
    inactive?: boolean;
    icon?: DDSIconProps["name"] | DDSIconProps;
}

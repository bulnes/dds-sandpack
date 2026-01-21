import { KeyboardFocusItemProps } from '../../../../hooks/useKeyboardFocus/useKeyboardFocus.types.ts';
import { DDSIconProps } from '../../../icon/Icon.types.ts';
import { AnchorHTMLAttributes } from 'react';

export interface DDSActionMenuLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement>, KeyboardFocusItemProps {
    destructive?: boolean;
    icon?: DDSIconProps["name"] | DDSIconProps;
    inactive?: boolean;
}

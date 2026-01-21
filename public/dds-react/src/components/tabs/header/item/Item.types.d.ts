import { KeyboardFocusItemProps } from '../../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSBadgeProps } from '../../../badge/Badge.types';
import { DDSIconProps } from '../../../icon/Icon.types';
import { IconPlacement } from '../../../../../core/components/tabs/tabs.types';
import { ReactNode } from 'react';

export interface DDSTabsItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, KeyboardFocusItemProps {
    badge?: DDSBadgeProps["children"] | DDSBadgeProps;
    icon?: DDSIconProps["name"] | DDSIconProps;
    iconPlacement?: IconPlacement;
    id: string;
    image?: ReactNode;
}

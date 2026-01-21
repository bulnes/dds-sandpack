import { KeyboardFocusItemProps } from '../../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { PropsWithChildren } from 'react';

export interface DDSTabsPaneProps extends PropsWithChildren, React.HTMLAttributes<HTMLDivElement>, KeyboardFocusItemProps {
    itemId: string;
}
export interface DDSTabsPaneAPI {
    default: HTMLDivElement | null;
}

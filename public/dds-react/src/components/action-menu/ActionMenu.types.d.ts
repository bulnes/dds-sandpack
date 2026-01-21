import { DDSDefaultAPI } from '../../types/api';
import { Placement, Size } from '../../../core/components/action-menu/action-menu.types';
import { PropsWithChildren, ReactElement } from 'react';

export interface DDSActionMenuProps extends PropsWithChildren, React.HTMLAttributes<HTMLElement> {
    closeOnItemClick?: boolean;
    closeOnScroll?: boolean;
    defaultSelectedOptions?: string[];
    onSelectionChange?: (selectedOptions: string[]) => void;
    openOnArrowDown?: boolean;
    placement?: Placement;
    selectedOptions?: string[];
    size?: Size;
    trigger: ReactElement;
}
export interface DDSActionMenuAPI extends DDSDefaultAPI<HTMLDivElement> {
    actionMenu: HTMLDivElement | null;
    selectedOptions: string[];
    close: (focusTrigger?: boolean) => void;
}

import { DDSDefaultAPI } from '../../types/api';
import { Localization } from 'core/components/side-nav/side-nav.types';
import { PropsWithChildren } from 'react';

export interface DDSSideNavProps extends PropsWithChildren {
    defaultExpanded?: boolean;
    defaultSelectedItem?: string;
    defaultExpandedGroups?: string | string[];
    expanded?: boolean;
    fixed?: boolean;
    localization?: Localization;
    onExpandedChange?: (expanded: boolean) => void;
    onSelectedItemChange?: (id: string | null) => void;
    selectedItem?: string | null;
}
export interface DDSSideNavAPI extends DDSDefaultAPI<HTMLElement> {
    expanded: boolean;
    selectedItem: string | null;
}

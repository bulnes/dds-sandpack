import { DDSTabsProps } from '../Tabs.types';
import { Kind, Localization, Orientation } from '../../../../core/components/tabs/tabs.types';
import { Dispatch, SetStateAction } from 'react';

export interface DDSTabsContextValue {
    activeTab: DDSTabsProps["activeTab"];
    closeOnMoreItemClick: boolean;
    isFirstRender: boolean;
    isMobile: boolean;
    items: any[];
    kind: Kind;
    isMobileStacked: boolean;
    mergedLocalization: Localization;
    onTabChange: DDSTabsProps["onTabChange"];
    orientation: Orientation;
    selectedItemRef: HTMLButtonElement | null;
    setSelectedItemRef: Dispatch<SetStateAction<HTMLButtonElement | null>>;
}
export declare const DDSTabsContext: import('react').Context<DDSTabsContextValue | null>;
export declare const useTabsContext: () => DDSTabsContextValue;

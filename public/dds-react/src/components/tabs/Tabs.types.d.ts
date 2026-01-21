import { DDSDefaultAPI } from '../../types/api';
import { PropsWithChildren } from 'react';
import { Kind, Localization, Orientation } from '../../../core/components/tabs/tabs.types';

export interface DDSTabsProps extends PropsWithChildren, React.HTMLAttributes<HTMLDivElement> {
    activeTab?: string | null;
    closeOnMoreItemClick?: boolean;
    defaultActiveTab?: string;
    kind?: Kind;
    localization?: Localization;
    mobileStacked?: boolean;
    mobileJustified?: boolean;
    orientation?: Orientation;
    onTabChange?: (value: string | null) => void;
}
export interface DDSTabsAPI extends DDSDefaultAPI<HTMLDivElement> {
    default: HTMLDivElement | null;
    activeTab: string | null;
}
